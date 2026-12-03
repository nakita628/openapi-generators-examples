import { type } from 'arktype'

export const BatchSchema = type({
  'completed?': 'boolean',
  'count?': 'number.integer',
  'created_at?': 'string',
  'id?': 'string',
  'operation?': 'string',
  'results?': 'unknown[]',
  'status?': 'string',
})

export type BatchSchema = typeof BatchSchema.infer

export const ArrayOfBatchSchema = type({ 'batches?': type(BatchSchema).array() })

export type ArrayOfBatchSchema = typeof ArrayOfBatchSchema.infer
