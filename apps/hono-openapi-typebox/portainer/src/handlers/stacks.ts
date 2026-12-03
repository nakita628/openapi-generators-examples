import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PortainerStackSchema,
  StacksComposeStackFromFileContentPayloadSchema,
  StacksComposeStackFromGitRepositoryPayloadSchema,
  StacksCreateKubernetesStackResponseSchema,
  StacksKubernetesGitDeploymentPayloadSchema,
  StacksKubernetesManifestURLDeploymentPayloadSchema,
  StacksKubernetesStringDeploymentPayloadSchema,
  StacksStackFileResponseSchema,
  StacksStackGitRedeployPayloadSchema,
  StacksStackGitUpdatePayloadSchema,
  StacksStackMigratePayloadSchema,
  StacksStackResponseSchema,
  StacksSwarmStackFromFileContentPayloadSchema,
  StacksSwarmStackFromGitRepositoryPayloadSchema,
  StacksUpdateSwarmStackPayloadSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    describeRoute({
      description:
        'List all stacks based on the current user authorizations.\nWill return all stacks if using an administrator account otherwise it\nwill only return the list of stacks the user have access to.\nLimited stacks will not be returned by this endpoint.\n**Access policy**: authenticated',
      operationId: 'StackList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(PortainerStackSchema))) },
          },
        },
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List stacks',
      tags: ['stacks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ filters: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:id',
    describeRoute({
      description: 'Retrieve details about a stack.\n**Access policy**: restricted',
      operationId: 'StackInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StacksStackResponseSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Stack not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id',
    describeRoute({
      description: 'Update a stack, only for file based stacks.\n**Access policy**: authenticated',
      operationId: 'StackUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksUpdateSwarmStackPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:id',
    describeRoute({
      description: 'Remove a stack.\n**Access policy**: restricted',
      operationId: 'StackDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          external: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id/associate',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'StackAssociate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Stack not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Associate an orphaned stack to a new environment(endpoint)',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          swarmId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          orphanedRunning: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:id/file',
    describeRoute({
      description: 'Get Stack file content.\n**Access policy**: restricted',
      operationId: 'StackFileInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StacksStackFileResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Stack not found' },
        '409': { description: 'Git settings changed, redeploy required' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Retrieve the content of the Stack file for the specified stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/git',
    describeRoute({
      description:
        'Update the Git settings in a stack, e.g., RepositoryReferenceName and AutoUpdate. When SourceID is set, URL/auth/TLS are taken from the referenced Source.\n**Access policy**: authenticated',
      operationId: 'StackUpdateGit',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StacksStackResponseSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: "Update a stack's Git configs",
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksStackGitUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id/git/redeploy',
    describeRoute({
      description: 'Pull and redeploy a stack via Git\n**Access policy**: authenticated',
      operationId: 'StackGitRedeploy',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Redeploy a stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksStackGitRedeployPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/migrate',
    describeRoute({
      description:
        'Migrate a stack from an environment(endpoint) to another environment(endpoint). It will re-create the stack inside the target environment(endpoint) before removing the original stack.\n**Access policy**: authenticated',
      operationId: 'StackMigrate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Stack not found' },
        '409': {
          description:
            'A stack with the same name is already running on the target environment(endpoint)',
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Migrate a stack to another environment(endpoint)',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksStackMigratePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/start',
    describeRoute({
      description: 'Starts a stopped Stack.\n**Access policy**: authenticated',
      operationId: 'StackStart',
      responses: {
        '200': {
          description: 'Success',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '409': { description: 'Stack is already active, deploying, or in error state' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Starts a stopped Stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/stop',
    describeRoute({
      description: 'Stop a running Stack.\n**Access policy**: authenticated',
      operationId: 'StackStop',
      responses: {
        '200': {
          description: 'Success',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Stop a running Stack',
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/kubernetes/repository',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateKubernetesGit',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'Stack name or webhook ID already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new kubernetes stack from a git repository',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksKubernetesGitDeploymentPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/kubernetes/string',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateKubernetesFile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new kubernetes stack from a file',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksKubernetesStringDeploymentPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/kubernetes/url',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateKubernetesUrl',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new kubernetes stack from a url',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksKubernetesManifestURLDeploymentPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/standalone/file',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerStandaloneFile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new compose stack from a file',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({ description: 'Name of the stack' }),
          Env: Type.Optional(
            Type.String({
              description:
                "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
            }),
          ),
          file: Type.Optional(Type.String({ description: 'Stack file' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/standalone/repository',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerStandaloneRepository',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'Stack name or webhook ID already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new compose stack from repository',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksComposeStackFromGitRepositoryPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/standalone/string',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerStandaloneString',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new compose stack from a text',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksComposeStackFromFileContentPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/swarm/file',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerSwarmFile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new swarm stack from a file',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ description: 'Name of the stack' })),
          SwarmID: Type.Optional(Type.String({ description: 'Swarm cluster identifier.' })),
          Env: Type.Optional(
            Type.String({
              description:
                "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
            }),
          ),
          file: Type.Optional(Type.String({ description: 'Stack file' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/swarm/repository',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerSwarmRepository',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'Stack name or webhook ID already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new swarm stack from a git repository',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksSwarmStackFromGitRepositoryPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/swarm/string',
    describeRoute({
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerSwarmString',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerStackSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deploy a new swarm stack from a text',
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StacksSwarmStackFromFileContentPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/name/:name',
    describeRoute({
      description: 'Remove a stack.\n**Access policy**: restricted',
      operationId: 'StackDeleteKubernetesByName',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove Kubernetes stacks by name',
      tags: ['stacks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          external: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/webhooks/:webhookID',
    describeRoute({
      description: '**Access policy**: public',
      operationId: 'WebhookInvoke',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '409': {
          description:
            'Autoupdate for the stack isn\'t available" or "Stack deployment is already in progress',
        },
        '500': { description: 'Server error' },
      },
      summary: 'Webhook for triggering stack updates from git',
      tags: ['stacks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhookID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
