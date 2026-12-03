import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  SerializedTaskEventSchema,
  SerializedTaskSchema,
  TaskStatusSchema,
  TemplateParameterSchemaSchema,
  ValidationErrorSchema,
  ErrorResponseResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    describeRoute({
      operationId: 'GetTemplateParameterSchema',
      tags: ['Templates'],
      description: 'Get template parameter schema.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(TemplateParameterSchemaSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ namespace: 'string', kind: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actions',
    describeRoute({
      operationId: 'ListActions',
      tags: ['Actions'],
      description: 'Returns a list of all installed actions.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(ListActionsResponseSchema) } },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks',
    describeRoute({
      operationId: 'ListTasks',
      tags: ['Tasks'],
      description: 'Returns a list of tasks, filtering by ownership and/or status if given.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(ListTasksResponseSchema) } },
        },
        '400': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      type({
        'createdBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks',
    describeRoute({
      operationId: 'Scaffold',
      tags: ['Tasks'],
      description:
        'Executes the scaffolding of a component, given a template and its\nparameter values.',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(type({ id: 'string' })) } },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(ValidationErrorSchema).array() })),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', ScaffolderScaffoldOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId',
    describeRoute({
      operationId: 'GetTask',
      tags: ['Tasks'],
      description: 'Get a task by ID.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(SerializedTaskSchema) } },
        },
        '403': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ taskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'CancelTask',
      tags: ['Tasks'],
      description: 'Sends a signal to a task broker to cancel the running task by taskId.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(type({ 'status?': TaskStatusSchema })) },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ taskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/retry',
    describeRoute({
      operationId: 'Retry',
      tags: ['Tasks'],
      description: 'Starts the task again from the point where it failed.',
      responses: {
        '201': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(type({ id: 'string' })) } },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(ValidationErrorSchema).array() })),
            },
          },
        },
        '409': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ taskId: 'string' })),
    validator('json', type({ 'secrets?': type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    describeRoute({
      operationId: 'StreamLogsPolling',
      tags: ['Tasks'],
      description: 'Get events for a task by ID.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(type(SerializedTaskEventSchema).array()) },
          },
        },
        '403': ErrorResponseResponse,
      },
    }),
    validator('param', type({ taskId: 'string' })),
    validator(
      'query',
      type({
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dry-run',
    describeRoute({
      operationId: 'DryRun',
      tags: ['Templates'],
      description: 'Perform a dry-run of a template',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(
                type(DryRunResultSchema).and(
                  type({
                    steps: type(
                      type({ id: 'string', name: 'string', action: 'string' }).narrow((data) =>
                        Object.entries(data).every(
                          ([key, value]) =>
                            ['id', 'name', 'action'].includes(key) || type('unknown').allows(value),
                        ),
                      ),
                    ).array(),
                    'directoryContents?': type(
                      type({ path: 'string', 'executable?': 'boolean', base64Content: 'string' }),
                    ).array(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(ValidationErrorSchema).array() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        template: type({}),
        values: JsonObjectSchema,
        'secrets?': type({ '[string]': 'string' }),
        directoryContents: type(type({ 'path?': 'string', 'base64Content?': 'string' })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    describeRoute({
      operationId: 'Autocomplete',
      tags: ['Autocomplete providers'],
      description: 'Perform an autocomplete for the given provider and resource.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(
                type({ results: type(type({ 'title?': 'string', id: 'string' })).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'Unsupported provider.',
          content: {
            'application/json': {
              schema: resolver(type({ 'message?': 'string', 'name?': 'string' })),
            },
          },
        },
      },
    }),
    validator('param', type({ provider: 'string', resource: 'string' })),
    validator('json', type({ context: type({ '[string]': 'string' }), token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templating-extensions',
    describeRoute({
      operationId: 'ListTemplatingExtensions',
      tags: ['Templating extensions'],
      description: 'Returns a structure describing the available templating extensions.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(ListTemplatingExtensionsResponseSchema) },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
