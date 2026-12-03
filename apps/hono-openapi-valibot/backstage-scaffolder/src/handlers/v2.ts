import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ namespace: v.string(), kind: v.string(), name: v.string() })),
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
      v.partial(
        v.object({
          createdBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          order: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.object({ id: v.string() })) } },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(v.object({ errors: v.array(ValidationErrorSchema) })),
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
    validator('param', v.object({ taskId: v.string() })),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ status: TaskStatusSchema }))),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', v.object({ taskId: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ id: v.string() })) } },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(v.object({ errors: v.array(ValidationErrorSchema) })),
            },
          },
        },
        '409': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', v.partial(v.object({ secrets: v.record(v.string(), v.string()) }))),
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
          content: { 'application/json': { schema: resolver(v.array(SerializedTaskEventSchema)) } },
        },
        '403': ErrorResponseResponse,
      },
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.intersect([
                  DryRunResultSchema,
                  v.object({
                    steps: v.array(
                      v.pipe(
                        v.looseObject({ id: v.string(), name: v.string(), action: v.string() }),
                        v.check((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['id', 'name', 'action'].includes(key) ||
                              v.safeParse(v.any(), value).success,
                          ),
                        ),
                      ),
                    ),
                    directoryContents: v.optional(
                      v.array(
                        v.object({
                          path: v.string(),
                          executable: v.optional(v.boolean()),
                          base64Content: v.string(),
                        }),
                      ),
                    ),
                  }),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(v.object({ errors: v.array(ValidationErrorSchema) })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        template: v.object({}),
        values: JsonObjectSchema,
        secrets: v.optional(v.record(v.string(), v.string())),
        directoryContents: v.array(
          v.partial(v.object({ path: v.string(), base64Content: v.string() })),
        ),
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
                v.object({
                  results: v.array(v.object({ title: v.optional(v.string()), id: v.string() })),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Unsupported provider.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ message: v.string(), name: v.string() }))),
            },
          },
        },
      },
    }),
    validator('param', v.object({ provider: v.string(), resource: v.string() })),
    validator('json', v.object({ context: v.record(v.string(), v.string()), token: v.string() })),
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
