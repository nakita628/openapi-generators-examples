import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EnvVarSchema,
  EnvVarValueSchema,
  AccountTypeSchema,
  AccountSetupSchema,
  AccountUpdateSetupSchema,
  AccountMembershipSchema,
  AuditLogSchema,
  AiGatewayTokenSchema,
  ErrorResponse,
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

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'getEnvVars',
      summary: 'List environment variables for a team or site',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EnvVarSchema))) },
          },
        },
        default: ErrorResponse,
      },
      description:
        'Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context_name: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('dev'),
              Type.Literal('dev-server'),
              Type.Literal('branch-deploy'),
              Type.Literal('deploy-preview'),
              Type.Literal('production'),
            ]),
          ),
          scope: Type.Optional(
            Type.Union([
              Type.Literal('builds'),
              Type.Literal('functions'),
              Type.Literal('runtime'),
              Type.Literal('post-processing'),
            ]),
          ),
          site_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'createEnvVars',
      summary: 'Create environment variables',
      description:
        'Creates new environment variables. Granular scopes are available on Pro plans and above.',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EnvVarSchema))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            key: Type.Optional(
              Type.String({
                description:
                  'The existing or new name of the key, if you wish to rename it (case-sensitive)',
              }),
            ),
            scopes: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('builds'),
                  Type.Literal('functions'),
                  Type.Literal('runtime'),
                  Type.Literal('post-processing'),
                ]),
                {
                  description:
                    'The scopes that this environment variable is set to (Pro plans and above)',
                },
              ),
            ),
            values: Type.Optional(Type.Array(EnvVarValueSchema)),
            is_secret: Type.Optional(
              Type.Boolean({
                description:
                  "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'getEnvVar',
      summary: 'Get an environment variable',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvVarSchema)) } },
        },
        default: ErrorResponse,
      },
      description: 'Returns an individual environment variable.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String(), key: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'updateEnvVar',
      summary: 'Update an environment variable',
      description:
        'Updates an existing environment variable and all of its values. Existing values will be replaced by values provided.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvVarSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String(), key: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key: Type.Optional(
            Type.String({
              description:
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('builds'),
                Type.Literal('functions'),
                Type.Literal('runtime'),
                Type.Literal('post-processing'),
              ]),
              {
                description:
                  'The scopes that this environment variable is set to (Pro plans and above)',
              },
            ),
          ),
          values: Type.Optional(Type.Array(EnvVarValueSchema)),
          is_secret: Type.Optional(
            Type.Boolean({
              description:
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'deleteEnvVar',
      summary: 'Delete an environment variable',
      responses: { '204': { description: 'No Content (success)' }, default: ErrorResponse },
      description: 'Deletes an environment variable',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String(), key: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'setEnvVarValue',
      summary: 'Set a value on an environment variable',
      description: 'Updates or creates a new value for an existing environment variable.',
      responses: {
        '201': {
          description: 'Created (success)',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvVarSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_id: Type.String(), key: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('dev'),
                Type.Literal('dev-server'),
                Type.Literal('branch-deploy'),
                Type.Literal('deploy-preview'),
                Type.Literal('production'),
                Type.Literal('branch'),
              ],
              {
                description:
                  'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
              },
            ),
          ),
          context_parameter: Type.Optional(
            Type.String({
              description:
                'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            }),
          ),
          value: Type.Optional(
            Type.String({ description: "The environment variable's unencrypted value" }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'deleteEnvVarValue',
      summary: 'Delete an environment variable value',
      responses: { '204': { description: 'No Content (success)' }, default: ErrorResponse },
      description: 'Deletes a specific environment variable value.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ account_id: Type.String(), id: Type.String(), key: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/types',
    describeRoute({
      operationId: 'listAccountTypesForUser',
      summary: 'List plans available for new teams',
      tags: ['accountType'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AccountTypeSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts',
    describeRoute({
      operationId: 'listAccountsForUser',
      summary: "List the current user's teams",
      tags: ['accountMembership'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AccountMembershipSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      operationId: 'createAccount',
      summary: 'Create a team',
      tags: ['accountMembership'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountMembershipSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(AccountSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'getAccount',
      summary: 'Get a team',
      tags: ['accountMembership'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountMembershipSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'updateAccount',
      summary: 'Update a team',
      tags: ['accountMembership'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountMembershipSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator('json', toStandardSchemaV1(AccountUpdateSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'cancelAccount',
      summary: 'Cancel a team',
      tags: ['accountMembership'],
      responses: { '204': { description: 'Not Content' }, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/audit',
    describeRoute({
      operationId: 'listAccountAuditEvents',
      summary: "List a team's audit log events",
      tags: ['auditLog'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AuditLogSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          log_type: Type.Optional(Type.String()),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    describeRoute({
      operationId: 'getAccountAIGatewayToken',
      summary: "Get a team's AI Gateway token",
      tags: ['aiGateway'],
      responses: {
        '200': {
          description: 'AI Gateway token for the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayTokenSchema)) },
          },
        },
        '404': { description: 'AI Gateway not available for this account' },
        default: ErrorResponse,
      },
      description: 'Returns an AI Gateway token scoped to an account',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
