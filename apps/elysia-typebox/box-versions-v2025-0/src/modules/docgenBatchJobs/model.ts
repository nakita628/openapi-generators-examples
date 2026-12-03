import { t, type UnwrapSchema } from 'elysia'

export const DocgenBatchJobsModel = {
  getDocgenBatchJobsIdV20250Params: t.Object({ batch_id: t.String() }),
  getDocgenBatchJobsIdV20250Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getDocgenBatchJobsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type DocgenBatchJobsModel = {
  [k in keyof typeof DocgenBatchJobsModel]: UnwrapSchema<(typeof DocgenBatchJobsModel)[k]>
}
