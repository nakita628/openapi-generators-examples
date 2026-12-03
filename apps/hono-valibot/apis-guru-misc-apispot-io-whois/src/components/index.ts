import * as v from 'valibot'

export const BatchSchema = v.partial(
  v.object({
    completed: v.boolean(),
    count: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    id: v.string(),
    operation: v.string(),
    results: v.array(v.any()),
    status: v.string(),
  }),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const ArrayOfBatchSchema = v.partial(v.object({ batches: v.array(BatchSchema) }))

export type ArrayOfBatch = v.InferOutput<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
