import * as z from 'zod'

export const BatchSchema = z
  .object({
    completed: z.boolean().exactOptional(),
    count: z.int().exactOptional(),
    created_at: z.string().exactOptional(),
    id: z.string().exactOptional(),
    operation: z.string().exactOptional(),
    results: z.array(z.any()).exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ ref: 'Batch' })

export type Batch = z.infer<typeof BatchSchema>

export const ArrayOfBatchSchema = z
  .object({ batches: z.array(BatchSchema).exactOptional() })
  .meta({ ref: 'ArrayOfBatch' })

export type ArrayOfBatch = z.infer<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
