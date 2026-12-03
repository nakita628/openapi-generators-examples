import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ namespace: z.string(), kind: z.string(), name: z.string() })),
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
      z.object({
        createdBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.object({ id: z.string() })) } },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(z.object({ errors: z.array(ValidationErrorSchema) })),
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
    validator('param', z.object({ taskId: z.string() })),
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
              schema: resolver(z.object({ status: TaskStatusSchema.exactOptional() })),
            },
          },
        },
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', z.object({ taskId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({ id: z.string() })) } },
        },
        '400': {
          description: 'Validation errors.',
          content: {
            'application/json': {
              schema: resolver(z.object({ errors: z.array(ValidationErrorSchema) })),
            },
          },
        },
        '409': ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', z.object({ taskId: z.string() })),
    validator('json', z.object({ secrets: z.record(z.string(), z.string()).exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(SerializedTaskEventSchema)) } },
        },
        '403': ErrorResponseResponse,
      },
    }),
    validator('param', z.object({ taskId: z.string() })),
    validator(
      'query',
      z.object({
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
                z.intersection(
                  DryRunResultSchema,
                  z.object({
                    steps: z.array(
                      z
                        .looseObject({ id: z.string(), name: z.string(), action: z.string() })
                        .refine((val) =>
                          Object.entries(val).every(
                            ([key, value]) =>
                              ['id', 'name', 'action'].includes(key) ||
                              z.any().safeParse(value).success,
                          ),
                        ),
                    ),
                    directoryContents: z
                      .array(
                        z.object({
                          path: z.string(),
                          executable: z.boolean().exactOptional(),
                          base64Content: z.string(),
                        }),
                      )
                      .exactOptional(),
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
              schema: resolver(z.object({ errors: z.array(ValidationErrorSchema) })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        template: z.object({}),
        values: JsonObjectSchema,
        secrets: z.record(z.string(), z.string()).exactOptional(),
        directoryContents: z.array(
          z.object({ path: z.string().exactOptional(), base64Content: z.string().exactOptional() }),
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
                z.object({
                  results: z.array(z.object({ title: z.string().exactOptional(), id: z.string() })),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Unsupported provider.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ message: z.string().exactOptional(), name: z.string().exactOptional() }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ provider: z.string(), resource: z.string() })),
    validator('json', z.object({ context: z.record(z.string(), z.string()), token: z.string() })),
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
