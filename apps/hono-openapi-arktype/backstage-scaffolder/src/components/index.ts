import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionExampleSchema = type({ description: 'string', example: 'string' })
  .describe('A single action example')
  .configure({ ref: 'ActionExample' })

export type ActionExample = typeof ActionExampleSchema.infer

export const JsonObjectSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .describe('A type representing all allowed JSON object values.')
  .configure({ ref: 'JsonObject' })

export type JsonObject = typeof JsonObjectSchema.infer

export const ActionSchema = type({
  id: 'string',
  'description?': 'string',
  'examples?': type(ActionExampleSchema).array(),
  'schema?': type({ 'input?': JsonObjectSchema, 'output?': JsonObjectSchema }),
})
  .describe(
    'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
  )
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const TaskStatusSchema = type(
  "'cancelled' | 'completed' | 'failed' | 'open' | 'processing' | 'skipped'",
)
  .describe('The status of each step of the Task')
  .configure({ ref: 'TaskStatus' })

export type TaskStatus = typeof TaskStatusSchema.infer

export const SerializedFileSchema = type({
  path: 'string',
  content: 'string',
  'executable?': 'boolean',
  'symlink?': 'boolean',
}).configure({ ref: 'SerializedFile' })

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
}).configure({ ref: 'DryRunResult' })

export type DryRunResult = typeof DryRunResultSchema.infer

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string', 'stack?': 'string', 'code?': 'string' }),
  'request?': type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['error', 'request', 'response'].includes(key) || type('unknown').allows(value),
    ),
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const JsonPrimitiveSchema = type('boolean | number | string | null')
  .describe('A type representing all allowed JSON primitive values.')
  .configure({ ref: 'JsonPrimitive' })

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
})
  .export()
  .JsonArraySchema.configure({ ref: 'JsonArray' })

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
})
  .export()
  .JsonValueSchema.configure({ ref: 'JsonValue' })

export type JsonValue = typeof JsonValueSchema.infer

export const ListActionsResponseSchema = type(ActionSchema)
  .array()
  .describe('The response shape for the `listActions` call to the `scaffolder-backend`')
  .configure({ ref: 'ListActionsResponse' })

export type ListActionsResponse = typeof ListActionsResponseSchema.infer

export const SerializedTaskSchema = type({
  id: 'string',
  spec: type({}),
  status: TaskStatusSchema,
  createdAt: 'string',
  'lastHeartbeatAt?': 'string',
  'createdBy?': 'string',
})
  .describe('SerializedTask')
  .configure({ ref: 'SerializedTask' })

export type SerializedTask = typeof SerializedTaskSchema.infer

export const ListTasksResponseSchema = type({
  tasks: type(SerializedTaskSchema).array(),
  'totalTasks?': 'number',
})
  .describe('The response shape for the `listTasks` call to the `scaffolder-backend`')
  .configure({ ref: 'ListTasksResponse' })

export type ListTasksResponse = typeof ListTasksResponseSchema.infer

export const ScaffolderUsageExampleSchema = type({
  'description?': 'string',
  example: 'string',
  'notes?': 'string',
})
  .describe('A single scaffolder usage example')
  .configure({ ref: 'ScaffolderUsageExample' })

export type ScaffolderUsageExample = typeof ScaffolderUsageExampleSchema.infer

export const TemplateFilterSchema = type({
  'description?': 'string',
  'schema?': type({
    'input?': JsonObjectSchema,
    'arguments?': type(JsonObjectSchema).array(),
    'output?': JsonObjectSchema,
  }),
  'examples?': type(ScaffolderUsageExampleSchema).array(),
})
  .describe(
    'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  )
  .configure({ ref: 'TemplateFilter' })

export type TemplateFilter = typeof TemplateFilterSchema.infer

export const TemplateGlobalFunctionSchema = type({
  'description?': 'string',
  'schema?': type({ 'arguments?': type(JsonObjectSchema).array(), 'output?': JsonObjectSchema }),
  'examples?': type(ScaffolderUsageExampleSchema).array(),
})
  .describe(
    'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  )
  .configure({ ref: 'TemplateGlobalFunction' })

export type TemplateGlobalFunction = typeof TemplateGlobalFunctionSchema.infer

export const TemplateGlobalValueSchema = type({
  'description?': 'string',
  value: type(type({})).or('null'),
})
  .describe(
    'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  )
  .configure({ ref: 'TemplateGlobalValue' })

export type TemplateGlobalValue = typeof TemplateGlobalValueSchema.infer

export const ListTemplatingExtensionsResponseSchema = type({
  filters: type({ '[string]': TemplateFilterSchema }),
  globals: type({
    functions: type({ '[string]': TemplateGlobalFunctionSchema }),
    values: type({ '[string]': TemplateGlobalValueSchema }),
  }),
})
  .describe(
    'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
  )
  .configure({ ref: 'ListTemplatingExtensionsResponse' })

export type ListTemplatingExtensionsResponse = typeof ListTemplatingExtensionsResponseSchema.infer

export const ScaffolderScaffoldOptionsSchema = type({
  templateRef: 'string',
  values: type({ '[string]': 'unknown' }),
  'secrets?': type({ '[string]': 'string' }),
})
  .describe('The input options to the `scaffold` method of the `ScaffolderClient`.')
  .configure({ ref: 'ScaffolderScaffoldOptions' })

export type ScaffolderScaffoldOptions = typeof ScaffolderScaffoldOptionsSchema.infer

export const TaskEventTypeSchema = type("'cancelled' | 'completion' | 'log' | 'recovered'")
  .describe('TaskEventType')
  .configure({ ref: 'TaskEventType' })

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
})
  .describe('SerializedTaskEvent')
  .configure({ ref: 'SerializedTaskEvent' })

export type SerializedTaskEvent = typeof SerializedTaskEventSchema.infer

export const TaskSecretsSchema = type(type({ '[string]': 'string' }))
  .and(type({ 'backstageToken?': 'string' }))
  .describe('TaskSecrets')
  .configure({ ref: 'TaskSecrets' })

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
  .configure({ ref: 'TemplateParameterSchema' })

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
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['path', 'property', 'message', 'instance', 'name', 'argument', 'stack'].includes(key) ||
        type('unknown').allows(value),
    ),
  )
  .configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const CreatedByParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const EventsAfterParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const KindParamsSchema = resolver(type('string'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const NamespaceParamsSchema = resolver(type('string'))
export const NameParamsSchema = resolver(type('string'))
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const OrderParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const StatusParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const TaskIdParamsSchema = resolver(type('string'))

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
