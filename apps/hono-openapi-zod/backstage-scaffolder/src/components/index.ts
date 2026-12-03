import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActionExampleSchema = z
  .object({ description: z.string(), example: z.string() })
  .meta({ description: 'A single action example' })
  .meta({ ref: 'ActionExample' })

export type ActionExample = z.infer<typeof ActionExampleSchema>

export const JsonObjectSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.any().safeParse(value).success))
  .meta({ description: 'A type representing all allowed JSON object values.' })
  .meta({ ref: 'JsonObject' })

export type JsonObject = z.infer<typeof JsonObjectSchema>

export const ActionSchema = z
  .object({
    id: z.string(),
    description: z.string().exactOptional(),
    examples: z.array(ActionExampleSchema).exactOptional(),
    schema: z
      .object({ input: JsonObjectSchema.exactOptional(), output: JsonObjectSchema.exactOptional() })
      .exactOptional(),
  })
  .meta({
    description:
      'The response shape for a single action in the `listActions` call to the `scaffolder-backend`',
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const TaskStatusSchema = z
  .enum(['cancelled', 'completed', 'failed', 'open', 'processing', 'skipped'])
  .meta({ description: 'The status of each step of the Task' })
  .meta({ ref: 'TaskStatus' })

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const SerializedFileSchema = z
  .object({
    path: z.string(),
    content: z.string(),
    executable: z.boolean().exactOptional(),
    symlink: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SerializedFile' })

export type SerializedFile = z.infer<typeof SerializedFileSchema>

export const DryRunResultSchema = z
  .object({
    log: z.array(
      z.object({
        body: z.intersection(
          JsonObjectSchema,
          z.object({
            message: z.string(),
            status: TaskStatusSchema.exactOptional(),
            stepId: z.string().exactOptional(),
          }),
        ),
      }),
    ),
    directoryContents: z.array(SerializedFileSchema),
    output: JsonObjectSchema,
  })
  .meta({ ref: 'DryRunResult' })

export type DryRunResult = z.infer<typeof DryRunResultSchema>

export const ErrorSchema = z
  .looseObject({
    error: z.object({
      name: z.string(),
      message: z.string(),
      stack: z.string().exactOptional(),
      code: z.string().exactOptional(),
    }),
    request: z.object({ method: z.string(), url: z.string() }).exactOptional(),
    response: z.object({ statusCode: z.number() }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['error', 'request', 'response'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const JsonPrimitiveSchema = z
  .xor([z.boolean(), z.number(), z.string(), z.null()])
  .meta({ description: 'A type representing all allowed JSON primitive values.' })
  .meta({ ref: 'JsonPrimitive' })

export type JsonPrimitive = z.infer<typeof JsonPrimitiveSchema>

type JsonArrayType = z.infer<typeof JsonValueSchema>[]

export const JsonArraySchema: z.ZodType<JsonArrayType> = z
  .array(z.lazy(() => JsonValueSchema))
  .meta({ description: 'A type representing all allowed JSON array values.' })
  .meta({ ref: 'JsonArray' })

export type JsonArray = z.infer<typeof JsonArraySchema>

type JsonValueType =
  | z.infer<typeof JsonObjectSchema>
  | z.infer<typeof JsonArraySchema>
  | z.infer<typeof JsonPrimitiveSchema>

export const JsonValueSchema: z.ZodType<JsonValueType> = z
  .xor([JsonObjectSchema, z.lazy(() => JsonArraySchema), JsonPrimitiveSchema])
  .meta({ description: 'A type representing all allowed JSON values.' })
  .meta({ ref: 'JsonValue' })

export type JsonValue = z.infer<typeof JsonValueSchema>

export const ListActionsResponseSchema = z
  .array(ActionSchema)
  .meta({
    description: 'The response shape for the `listActions` call to the `scaffolder-backend`',
  })
  .meta({ ref: 'ListActionsResponse' })

export type ListActionsResponse = z.infer<typeof ListActionsResponseSchema>

export const SerializedTaskSchema = z
  .object({
    id: z.string(),
    spec: z.object({}),
    status: TaskStatusSchema,
    createdAt: z.string(),
    lastHeartbeatAt: z.string().exactOptional(),
    createdBy: z.string().exactOptional(),
  })
  .meta({ description: 'SerializedTask' })
  .meta({ ref: 'SerializedTask' })

export type SerializedTask = z.infer<typeof SerializedTaskSchema>

export const ListTasksResponseSchema = z
  .object({ tasks: z.array(SerializedTaskSchema), totalTasks: z.number().exactOptional() })
  .meta({ description: 'The response shape for the `listTasks` call to the `scaffolder-backend`' })
  .meta({ ref: 'ListTasksResponse' })

export type ListTasksResponse = z.infer<typeof ListTasksResponseSchema>

export const ScaffolderUsageExampleSchema = z
  .object({
    description: z.string().exactOptional(),
    example: z.string(),
    notes: z.string().exactOptional(),
  })
  .meta({ description: 'A single scaffolder usage example' })
  .meta({ ref: 'ScaffolderUsageExample' })

export type ScaffolderUsageExample = z.infer<typeof ScaffolderUsageExampleSchema>

export const TemplateFilterSchema = z
  .object({
    description: z.string().exactOptional(),
    schema: z
      .object({
        input: JsonObjectSchema.exactOptional(),
        arguments: z.array(JsonObjectSchema).exactOptional(),
        output: JsonObjectSchema.exactOptional(),
      })
      .exactOptional(),
    examples: z.array(ScaffolderUsageExampleSchema).exactOptional(),
  })
  .meta({
    description:
      'The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .meta({ ref: 'TemplateFilter' })

export type TemplateFilter = z.infer<typeof TemplateFilterSchema>

export const TemplateGlobalFunctionSchema = z
  .object({
    description: z.string().exactOptional(),
    schema: z
      .object({
        arguments: z.array(JsonObjectSchema).exactOptional(),
        output: JsonObjectSchema.exactOptional(),
      })
      .exactOptional(),
    examples: z.array(ScaffolderUsageExampleSchema).exactOptional(),
  })
  .meta({
    description:
      'The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .meta({ ref: 'TemplateGlobalFunction' })

export type TemplateGlobalFunction = z.infer<typeof TemplateGlobalFunctionSchema>

export const TemplateGlobalValueSchema = z
  .object({ description: z.string().exactOptional(), value: z.union([z.object({}), z.null()]) })
  .meta({
    description:
      'The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .meta({ ref: 'TemplateGlobalValue' })

export type TemplateGlobalValue = z.infer<typeof TemplateGlobalValueSchema>

export const ListTemplatingExtensionsResponseSchema = z
  .object({
    filters: z.record(z.string(), TemplateFilterSchema),
    globals: z.object({
      functions: z.record(z.string(), TemplateGlobalFunctionSchema),
      values: z.record(z.string(), TemplateGlobalValueSchema),
    }),
  })
  .meta({
    description:
      'The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`',
  })
  .meta({ ref: 'ListTemplatingExtensionsResponse' })

export type ListTemplatingExtensionsResponse = z.infer<
  typeof ListTemplatingExtensionsResponseSchema
>

export const ScaffolderScaffoldOptionsSchema = z
  .object({
    templateRef: z.string(),
    values: z.record(z.string(), z.any()),
    secrets: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ description: 'The input options to the `scaffold` method of the `ScaffolderClient`.' })
  .meta({ ref: 'ScaffolderScaffoldOptions' })

export type ScaffolderScaffoldOptions = z.infer<typeof ScaffolderScaffoldOptionsSchema>

export const TaskEventTypeSchema = z
  .enum(['cancelled', 'completion', 'log', 'recovered'])
  .meta({ description: 'TaskEventType' })
  .meta({ ref: 'TaskEventType' })

export type TaskEventType = z.infer<typeof TaskEventTypeSchema>

export const SerializedTaskEventSchema = z
  .object({
    id: z.int(),
    isTaskRecoverable: z.boolean().exactOptional(),
    taskId: z.string(),
    body: z.intersection(
      JsonObjectSchema,
      z.object({
        message: z.string(),
        status: TaskStatusSchema.exactOptional(),
        stepId: z.string().exactOptional(),
      }),
    ),
    type: TaskEventTypeSchema,
    createdAt: z.string(),
  })
  .meta({ description: 'SerializedTaskEvent' })
  .meta({ ref: 'SerializedTaskEvent' })

export type SerializedTaskEvent = z.infer<typeof SerializedTaskEventSchema>

export const TaskSecretsSchema = z
  .intersection(
    z.record(z.string(), z.string()),
    z.object({ backstageToken: z.string().exactOptional() }),
  )
  .meta({ description: 'TaskSecrets' })
  .meta({ ref: 'TaskSecrets' })

export type TaskSecrets = z.infer<typeof TaskSecretsSchema>

export const TemplateParameterSchemaSchema = z
  .looseObject({
    title: z.string(),
    description: z.string().exactOptional(),
    steps: z.array(
      z.object({
        title: z.string(),
        description: z.string().exactOptional(),
        when: z.xor([z.string(), z.boolean()]).exactOptional(),
        schema: z.object({}),
      }),
    ),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['title', 'description', 'steps'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    description:
      'The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input',
  })
  .meta({ ref: 'TemplateParameterSchema' })

export type TemplateParameterSchema = z.infer<typeof TemplateParameterSchemaSchema>

export const ValidationErrorSchema = z
  .looseObject({
    path: z.array(z.xor([z.string(), z.int()])),
    property: z.string(),
    message: z.string(),
    instance: z.object({}),
    name: z.string(),
    argument: z.xor([z.boolean(), z.number(), z.object({}), z.string()]),
    stack: z.string(),
  })
  .refine((val) => ['schema'].every((key) => key in val))
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['path', 'property', 'message', 'instance', 'name', 'argument', 'stack'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const CreatedByParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const EventsAfterParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const KindParamsSchema = resolver(z.string())
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const NamespaceParamsSchema = resolver(z.string())
export const NameParamsSchema = resolver(z.string())
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const OrderParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const StatusParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const TaskIdParamsSchema = resolver(z.string())

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
