import { t, type UnwrapSchema } from 'elysia'

export const BatchesModel = {
  findBatchByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findBatchByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  deleteBatchParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteBatchQuery: t.Object({
    remove_associated_instances: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type BatchesModel = {
  [k in keyof typeof BatchesModel]: UnwrapSchema<(typeof BatchesModel)[k]>
}
