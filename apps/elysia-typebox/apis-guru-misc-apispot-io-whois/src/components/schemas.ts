import { t } from 'elysia'

export const BatchSchema = t.Object({
  completed: t.Optional(t.Boolean()),
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  id: t.Optional(t.String()),
  operation: t.Optional(t.String()),
  results: t.Optional(t.Array(t.Unknown())),
  status: t.Optional(t.String()),
})

export const ArrayOfBatchSchema = t.Object({ batches: t.Optional(t.Array(BatchSchema)) })
