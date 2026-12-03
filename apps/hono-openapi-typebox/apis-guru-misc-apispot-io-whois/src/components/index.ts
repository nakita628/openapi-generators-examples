import { Type, type Static } from 'typebox'

export const BatchSchema = Type.Object(
  {
    completed: Type.Optional(Type.Boolean()),
    count: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    operation: Type.Optional(Type.String()),
    results: Type.Optional(Type.Array(Type.Any())),
    status: Type.Optional(Type.String()),
  },
  { ref: 'Batch' },
)

export type Batch = Static<typeof BatchSchema>

export const ArrayOfBatchSchema = Type.Object(
  { batches: Type.Optional(Type.Array(BatchSchema)) },
  { ref: 'ArrayOfBatch' },
)

export type ArrayOfBatch = Static<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
