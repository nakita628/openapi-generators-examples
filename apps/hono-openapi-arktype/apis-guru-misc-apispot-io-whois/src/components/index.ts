import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BatchSchema = type({
  'completed?': 'boolean',
  'count?': 'number.integer',
  'created_at?': 'string',
  'id?': 'string',
  'operation?': 'string',
  'results?': 'unknown[]',
  'status?': 'string',
}).configure({ ref: 'Batch' })

export type Batch = typeof BatchSchema.infer

export const ArrayOfBatchSchema = type({ 'batches?': type(BatchSchema).array() }).configure({
  ref: 'ArrayOfBatch',
})

export type ArrayOfBatch = typeof ArrayOfBatchSchema.infer

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
