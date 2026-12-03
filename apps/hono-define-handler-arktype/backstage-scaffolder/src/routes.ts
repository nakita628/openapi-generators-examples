import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ActionExampleSchema = type({ description: 'string', example: 'string' }).describe(
  'A single action example',
)

export type ActionExample = typeof ActionExampleSchema.infer

export const JsonObjectSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .describe('A type representing all allowed JSON object values.')

export type JsonObject = typeof JsonObjectSchema.infer

export const ActionSchema = type({
  id: 'string',
  'description?': 'string',
  'examples?': type(ActionExampleSchema).array(),
  'schema?': type({ 'input?': JsonObjectSchema, 'output?': JsonObjectSchema }),
}).describe(
  'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
)

export type Action = typeof ActionSchema.infer

export const TaskStatusSchema = type(
  "'cancelled' | 'completed' | 'failed' | 'open' | 'processing' | 'skipped'",
).describe('The status of each step of the Task')

export type TaskStatus = typeof TaskStatusSchema.infer

export const SerializedFileSchema = type({
  path: 'string',
  content: 'string',
  'executable?': 'boolean',
  'symlink?': 'boolean',
})

export type SerializedFile = typeof SerializedFileSchema.infer

export const DryRunResultSchema = type({
  log: type(
    type({
      body: type(JsonObjectSchema).and(
        type({ message: 'string', 'status?': TaskStatusSchema, 'stepId?': 'string' }),
      ),
    }),
  ).array(),
  directoryContents: type(SerializedFileSchema).array(),
  output: JsonObjectSchema,
})

export type DryRunResult = typeof DryRunResultSchema.infer

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string', 'stack?': 'string', 'code?': 'string' }),
  'request?': type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['error', 'request', 'response'].includes(key) || type('unknown').allows(value),
  ),
)

export type Error = typeof ErrorSchema.infer

export const JsonPrimitiveSchema = type('boolean | number | string | null').describe(
  'A type representing all allowed JSON primitive values.',
)

export type JsonPrimitive = typeof JsonPrimitiveSchema.infer

export const JsonArraySchema = scope({
  JsonObjectSchema: JsonObjectSchema,
  JsonPrimitiveSchema: JsonPrimitiveSchema,
  JsonValueSchema: [
    'JsonObjectSchema | JsonArraySchema | JsonPrimitiveSchema',
    '@',
    'A type representing all allowed JSON values.',
  ],
  JsonArraySchema: ['JsonValueSchema[]', '@', 'A type representing all allowed JSON array values.'],
}).export().JsonArraySchema

export type JsonArray = typeof JsonArraySchema.infer

export const JsonValueSchema = scope({
  JsonObjectSchema: JsonObjectSchema,
  JsonPrimitiveSchema: JsonPrimitiveSchema,
  JsonValueSchema: [
    'JsonObjectSchema | JsonArraySchema | JsonPrimitiveSchema',
    '@',
    'A type representing all allowed JSON values.',
  ],
  JsonArraySchema: ['JsonValueSchema[]', '@', 'A type representing all allowed JSON array values.'],
}).export().JsonValueSchema

export type JsonValue = typeof JsonValueSchema.infer

export const ListActionsResponseSchema = type(ActionSchema)
  .array()
  .describe('The response shape for the `listActions` call to the `scaffolder-backend`')

export type ListActionsResponse = typeof ListActionsResponseSchema.infer

export const SerializedTaskSchema = type({
  id: 'string',
  spec: type({}),
  status: TaskStatusSchema,
  createdAt: 'string',
  'lastHeartbeatAt?': 'string',
  'createdBy?': 'string',
}).describe('SerializedTask')

export type SerializedTask = typeof SerializedTaskSchema.infer

export const ListTasksResponseSchema = type({
  tasks: type(SerializedTaskSchema).array(),
  'totalTasks?': 'number',
}).describe('The response shape for the `listTasks` call to the `scaffolder-backend`')

export type ListTasksResponse = typeof ListTasksResponseSchema.infer

export const ScaffolderUsageExampleSchema = type({
  'description?': 'string',
  example: 'string',
  'notes?': 'string',
}).describe('A single scaffolder usage example')

export type ScaffolderUsageExample = typeof ScaffolderUsageExampleSchema.infer

export const TemplateFilterSchema = type({
  'description?': 'string',
  'schema?': type({
    'input?': JsonObjectSchema,
    'arguments?': type(JsonObjectSchema).array(),
    'output?': JsonObjectSchema,
  }),
  'examples?': type(ScaffolderUsageExampleSchema).array(),
}).describe(
  'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
)

export type TemplateFilter = typeof TemplateFilterSchema.infer

export const TemplateGlobalFunctionSchema = type({
  'description?': 'string',
  'schema?': type({ 'arguments?': type(JsonObjectSchema).array(), 'output?': JsonObjectSchema }),
  'examples?': type(ScaffolderUsageExampleSchema).array(),
}).describe(
  'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
)

export type TemplateGlobalFunction = typeof TemplateGlobalFunctionSchema.infer

export const TemplateGlobalValueSchema = type({
  'description?': 'string',
  value: type(type({})).or('null'),
}).describe(
  'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
)

export type TemplateGlobalValue = typeof TemplateGlobalValueSchema.infer

export const ListTemplatingExtensionsResponseSchema = type({
  filters: type({ '[string]': TemplateFilterSchema }),
  globals: type({
    functions: type({ '[string]': TemplateGlobalFunctionSchema }),
    values: type({ '[string]': TemplateGlobalValueSchema }),
  }),
}).describe(
  'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
)

export type ListTemplatingExtensionsResponse = typeof ListTemplatingExtensionsResponseSchema.infer

export const ScaffolderScaffoldOptionsSchema = type({
  templateRef: 'string',
  values: type({ '[string]': 'unknown' }),
  'secrets?': type({ '[string]': 'string' }),
}).describe('The input options to the `scaffold` method of the `ScaffolderClient`.')

export type ScaffolderScaffoldOptions = typeof ScaffolderScaffoldOptionsSchema.infer

export const TaskEventTypeSchema = type(
  "'cancelled' | 'completion' | 'log' | 'recovered'",
).describe('TaskEventType')

export type TaskEventType = typeof TaskEventTypeSchema.infer

export const SerializedTaskEventSchema = type({
  id: 'number.integer',
  'isTaskRecoverable?': 'boolean',
  taskId: 'string',
  body: type(JsonObjectSchema).and(
    type({ message: 'string', 'status?': TaskStatusSchema, 'stepId?': 'string' }),
  ),
  type: TaskEventTypeSchema,
  createdAt: 'string',
}).describe('SerializedTaskEvent')

export type SerializedTaskEvent = typeof SerializedTaskEventSchema.infer

export const TaskSecretsSchema = type(type({ '[string]': 'string' }))
  .and(type({ 'backstageToken?': 'string' }))
  .describe('TaskSecrets')

export type TaskSecrets = typeof TaskSecretsSchema.infer

export const TemplateParameterSchemaSchema = type({
  title: 'string',
  'description?': 'string',
  steps: type(
    type({
      title: 'string',
      'description?': 'string',
      'when?': 'string | boolean',
      schema: type({}),
    }),
  ).array(),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['title', 'description', 'steps'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe(
    'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
  )

export type TemplateParameterSchema = typeof TemplateParameterSchemaSchema.infer

export const ValidationErrorSchema = type({
  path: type('string | number.integer').array(),
  property: 'string',
  message: 'string',
  instance: type({}),
  name: 'string',
  argument: type(type(type('boolean').or('number')).or(type({}))).or('string'),
  stack: 'string',
  schema: 'unknown',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['path', 'property', 'message', 'instance', 'name', 'argument', 'stack'].includes(key) ||
      type('unknown').allows(value),
  ),
)

export type ValidationError = typeof ValidationErrorSchema.infer

export const CreatedByParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const EventsAfterParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const KindParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const NamespaceParamsSchema = type('string')
export const NameParamsSchema = type('string')
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const OrderParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const StatusParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const TaskIdParamsSchema = type('string')

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getV2TemplatesNamespaceKindNameParameterSchemaHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', kind: 'string', name: 'string' })['~standard'],
  },
  response: { '~standard': TemplateParameterSchemaSchema['~standard'] },
})

export const getV2ActionsHandler = defineHandler({
  response: { '~standard': ListActionsResponseSchema['~standard'] },
})

export const getV2TasksHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': ListTasksResponseSchema['~standard'] },
})

export const postV2TasksHandler = defineHandler({
  json: { '~standard': ScaffolderScaffoldOptionsSchema['~standard'] },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV2TasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  response: { '~standard': SerializedTaskSchema['~standard'] },
})

export const postV2TasksTaskIdCancelHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': TaskStatusSchema })['~standard'] },
})

export const postV2TasksTaskIdRetryHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  json: { '~standard': type({ 'secrets?': type({ '[string]': 'string' }) })['~standard'] },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV2TasksTaskIdEventsHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SerializedTaskEventSchema).array()['~standard'] },
})

export const postV2DryRunHandler = defineHandler({
  json: {
    '~standard': type({
      template: type({}),
      values: JsonObjectSchema,
      'secrets?': type({ '[string]': 'string' }),
      directoryContents: type(type({ 'path?': 'string', 'base64Content?': 'string' })).array(),
    })['~standard'],
  },
  response: {
    '~standard': type(DryRunResultSchema).and(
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
    )['~standard'],
  },
})

export const postV2AutocompleteProviderResourceHandler = defineHandler({
  param: { '~standard': type({ provider: 'string', resource: 'string' })['~standard'] },
  json: {
    '~standard': type({ context: type({ '[string]': 'string' }), token: 'string' })['~standard'],
  },
  response: {
    '~standard': type({ results: type(type({ 'title?': 'string', id: 'string' })).array() })[
      '~standard'
    ],
  },
})

export const getV2TemplatingExtensionsHandler = defineHandler({
  response: { '~standard': ListTemplatingExtensionsResponseSchema['~standard'] },
})
