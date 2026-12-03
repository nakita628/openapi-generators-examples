import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ActionExampleSchema = v.pipe(
  v.pipe(
    v.object({ description: v.string(), example: v.string() }),
    v.description('A single action example'),
  ),
  v.metadata({ ref: 'ActionExample' }),
)

export type ActionExample = v.InferOutput<typeof ActionExampleSchema>

export const JsonObjectSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(v.looseObject({})),
      v.check((input) =>
        Object.values(input).every((value) => v.safeParse(v.any(), value).success),
      ),
    ),
    v.description('A type representing all allowed JSON object values.'),
  ),
  v.metadata({ ref: 'JsonObject' }),
)

export type JsonObject = v.InferOutput<typeof JsonObjectSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      description: v.optional(v.string()),
      examples: v.optional(v.array(ActionExampleSchema)),
      schema: v.optional(
        v.partial(v.object({ input: JsonObjectSchema, output: JsonObjectSchema })),
      ),
    }),
    v.description(
      'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
    ),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const TaskStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['cancelled', 'completed', 'failed', 'open', 'processing', 'skipped']),
    v.description('The status of each step of the Task'),
  ),
  v.metadata({ ref: 'TaskStatus' }),
)

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const SerializedFileSchema = v.pipe(
  v.object({
    path: v.string(),
    content: v.string(),
    executable: v.optional(v.boolean()),
    symlink: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'SerializedFile' }),
)

export type SerializedFile = v.InferOutput<typeof SerializedFileSchema>

export const DryRunResultSchema = v.pipe(
  v.object({
    log: v.array(
      v.object({
        body: v.intersect([
          JsonObjectSchema,
          v.object({
            message: v.string(),
            status: v.optional(TaskStatusSchema),
            stepId: v.optional(v.string()),
          }),
        ]),
      }),
    ),
    directoryContents: v.array(SerializedFileSchema),
    output: JsonObjectSchema,
  }),
  v.metadata({ ref: 'DryRunResult' }),
)

export type DryRunResult = v.InferOutput<typeof DryRunResultSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      error: v.object({
        name: v.string(),
        message: v.string(),
        stack: v.optional(v.string()),
        code: v.optional(v.string()),
      }),
      request: v.optional(v.object({ method: v.string(), url: v.string() })),
      response: v.object({ statusCode: v.number() }),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['error', 'request', 'response'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const JsonPrimitiveSchema = v.pipe(
  v.pipe(
    v.union([v.boolean(), v.number(), v.string(), v.null()]),
    v.description('A type representing all allowed JSON primitive values.'),
  ),
  v.metadata({ ref: 'JsonPrimitive' }),
)

export type JsonPrimitive = v.InferOutput<typeof JsonPrimitiveSchema>

type JsonArrayType = v.InferOutput<typeof JsonValueSchema>[]

export const JsonArraySchema: v.GenericSchema<JsonArrayType> = v.pipe(
  v.pipe(
    v.array(v.lazy(() => JsonValueSchema)),
    v.description('A type representing all allowed JSON array values.'),
  ),
  v.metadata({ ref: 'JsonArray' }),
)

export type JsonArray = v.InferOutput<typeof JsonArraySchema>

type JsonValueType =
  | v.InferOutput<typeof JsonObjectSchema>
  | v.InferOutput<typeof JsonArraySchema>
  | v.InferOutput<typeof JsonPrimitiveSchema>

export const JsonValueSchema: v.GenericSchema<JsonValueType> = v.pipe(
  v.pipe(
    v.union([JsonObjectSchema, v.lazy(() => JsonArraySchema), JsonPrimitiveSchema]),
    v.description('A type representing all allowed JSON values.'),
  ),
  v.metadata({ ref: 'JsonValue' }),
)

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const ListActionsResponseSchema = v.pipe(
  v.pipe(
    v.array(ActionSchema),
    v.description('The response shape for the `listActions` call to the `scaffolder-backend`'),
  ),
  v.metadata({ ref: 'ListActionsResponse' }),
)

export type ListActionsResponse = v.InferOutput<typeof ListActionsResponseSchema>

export const SerializedTaskSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      spec: v.object({}),
      status: TaskStatusSchema,
      createdAt: v.string(),
      lastHeartbeatAt: v.optional(v.string()),
      createdBy: v.optional(v.string()),
    }),
    v.description('SerializedTask'),
  ),
  v.metadata({ ref: 'SerializedTask' }),
)

export type SerializedTask = v.InferOutput<typeof SerializedTaskSchema>

export const ListTasksResponseSchema = v.pipe(
  v.pipe(
    v.object({ tasks: v.array(SerializedTaskSchema), totalTasks: v.optional(v.number()) }),
    v.description('The response shape for the `listTasks` call to the `scaffolder-backend`'),
  ),
  v.metadata({ ref: 'ListTasksResponse' }),
)

export type ListTasksResponse = v.InferOutput<typeof ListTasksResponseSchema>

export const ScaffolderUsageExampleSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(v.string()),
      example: v.string(),
      notes: v.optional(v.string()),
    }),
    v.description('A single scaffolder usage example'),
  ),
  v.metadata({ ref: 'ScaffolderUsageExample' }),
)

export type ScaffolderUsageExample = v.InferOutput<typeof ScaffolderUsageExampleSchema>

export const TemplateFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.string(),
        schema: v.partial(
          v.object({
            input: JsonObjectSchema,
            arguments: v.array(JsonObjectSchema),
            output: JsonObjectSchema,
          }),
        ),
        examples: v.array(ScaffolderUsageExampleSchema),
      }),
    ),
    v.description(
      'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
    ),
  ),
  v.metadata({ ref: 'TemplateFilter' }),
)

export type TemplateFilter = v.InferOutput<typeof TemplateFilterSchema>

export const TemplateGlobalFunctionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.string(),
        schema: v.partial(
          v.object({ arguments: v.array(JsonObjectSchema), output: JsonObjectSchema }),
        ),
        examples: v.array(ScaffolderUsageExampleSchema),
      }),
    ),
    v.description(
      'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
    ),
  ),
  v.metadata({ ref: 'TemplateGlobalFunction' }),
)

export type TemplateGlobalFunction = v.InferOutput<typeof TemplateGlobalFunctionSchema>

export const TemplateGlobalValueSchema = v.pipe(
  v.pipe(
    v.object({ description: v.optional(v.string()), value: v.union([v.object({}), v.null()]) }),
    v.description(
      'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
    ),
  ),
  v.metadata({ ref: 'TemplateGlobalValue' }),
)

export type TemplateGlobalValue = v.InferOutput<typeof TemplateGlobalValueSchema>

export const ListTemplatingExtensionsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      filters: v.record(v.string(), TemplateFilterSchema),
      globals: v.object({
        functions: v.record(v.string(), TemplateGlobalFunctionSchema),
        values: v.record(v.string(), TemplateGlobalValueSchema),
      }),
    }),
    v.description(
      'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
    ),
  ),
  v.metadata({ ref: 'ListTemplatingExtensionsResponse' }),
)

export type ListTemplatingExtensionsResponse = v.InferOutput<
  typeof ListTemplatingExtensionsResponseSchema
>

export const ScaffolderScaffoldOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      templateRef: v.string(),
      values: v.record(v.string(), v.any()),
      secrets: v.optional(v.record(v.string(), v.string())),
    }),
    v.description('The input options to the `scaffold` method of the `ScaffolderClient`.'),
  ),
  v.metadata({ ref: 'ScaffolderScaffoldOptions' }),
)

export type ScaffolderScaffoldOptions = v.InferOutput<typeof ScaffolderScaffoldOptionsSchema>

export const TaskEventTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['cancelled', 'completion', 'log', 'recovered']),
    v.description('TaskEventType'),
  ),
  v.metadata({ ref: 'TaskEventType' }),
)

export type TaskEventType = v.InferOutput<typeof TaskEventTypeSchema>

export const SerializedTaskEventSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      isTaskRecoverable: v.optional(v.boolean()),
      taskId: v.string(),
      body: v.intersect([
        JsonObjectSchema,
        v.object({
          message: v.string(),
          status: v.optional(TaskStatusSchema),
          stepId: v.optional(v.string()),
        }),
      ]),
      type: TaskEventTypeSchema,
      createdAt: v.string(),
    }),
    v.description('SerializedTaskEvent'),
  ),
  v.metadata({ ref: 'SerializedTaskEvent' }),
)

export type SerializedTaskEvent = v.InferOutput<typeof SerializedTaskEventSchema>

export const TaskSecretsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.record(v.string(), v.string()),
      v.partial(v.object({ backstageToken: v.string() })),
    ]),
    v.description('TaskSecrets'),
  ),
  v.metadata({ ref: 'TaskSecrets' }),
)

export type TaskSecrets = v.InferOutput<typeof TaskSecretsSchema>

export const TemplateParameterSchemaSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        title: v.string(),
        description: v.optional(v.string()),
        steps: v.array(
          v.object({
            title: v.string(),
            description: v.optional(v.string()),
            when: v.optional(v.union([v.string(), v.boolean()])),
            schema: v.object({}),
          }),
        ),
      }),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['title', 'description', 'steps'].includes(key) || v.safeParse(v.any(), value).success,
        ),
      ),
    ),
    v.description(
      'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
    ),
  ),
  v.metadata({ ref: 'TemplateParameterSchema' }),
)

export type TemplateParameterSchema = v.InferOutput<typeof TemplateParameterSchemaSchema>

export const ValidationErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      path: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
      property: v.string(),
      message: v.string(),
      instance: v.object({}),
      name: v.string(),
      argument: v.union([v.boolean(), v.number(), v.object({}), v.string()]),
      stack: v.string(),
    }),
    v.check((input) => ['schema'].every((key) => key in input)),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['path', 'property', 'message', 'instance', 'name', 'argument', 'stack'].includes(key) ||
          v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const CreatedByParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const EventsAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const KindParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const NamespaceParamsSchema = resolver(v.string())
export const NameParamsSchema = resolver(v.string())
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const OrderParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const StatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const TaskIdParamsSchema = resolver(v.string())

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
