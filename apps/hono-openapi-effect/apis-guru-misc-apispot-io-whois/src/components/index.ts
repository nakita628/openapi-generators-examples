import { Schema } from 'effect'

export const BatchSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  operation: Schema.optionalKey(Schema.String),
  results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Batch' })

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const ArrayOfBatchSchema = Schema.Struct({
  batches: Schema.optionalKey(Schema.Array(BatchSchema)),
}).annotate({ identifier: 'ArrayOfBatch' })

export type ArrayOfBatch = Schema.Schema.Type<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
