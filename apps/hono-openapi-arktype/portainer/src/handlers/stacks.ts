import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { '*/*': { schema: resolver(type(PortainerStackSchema).array()) } },
        },
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List stacks',
      tags: ['stacks'],
    }),
    validator('query', type({ 'filters?': 'string' })),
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
          content: { 'application/json': { schema: resolver(StacksStackResponseSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'endpointId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksUpdateSwarmStackPayloadSchema),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        swarmId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        orphanedRunning: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(StacksStackFileResponseSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(StacksStackResponseSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'endpointId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksStackGitUpdatePayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'endpointId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksStackGitRedeployPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksStackMigratePayloadSchema),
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
          content: { '*/*': { schema: resolver(PortainerStackSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { '*/*': { schema: resolver(PortainerStackSchema) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/json': { schema: resolver(StacksCreateKubernetesStackResponseSchema) },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksKubernetesGitDeploymentPayloadSchema),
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
            'application/json': { schema: resolver(StacksCreateKubernetesStackResponseSchema) },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksKubernetesStringDeploymentPayloadSchema),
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
            'application/json': { schema: resolver(StacksCreateKubernetesStackResponseSchema) },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksKubernetesManifestURLDeploymentPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        Name: type('string').describe('Name of the stack'),
        'Env?': type('string').describe(
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
        ),
        'file?': type('File').describe('Stack file'),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksComposeStackFromGitRepositoryPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksComposeStackFromFileContentPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'Name?': type('string').describe('Name of the stack'),
        'SwarmID?': type('string').describe('Swarm cluster identifier.'),
        'Env?': type('string').describe(
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
        ),
        'file?': type('File').describe('Stack file'),
      }),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksSwarmStackFromGitRepositoryPayloadSchema),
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
          content: { 'application/json': { schema: resolver(PortainerStackSchema) } },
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
      type({
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', StacksSwarmStackFromFileContentPayloadSchema),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        endpointId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
    validator('param', type({ webhookID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
