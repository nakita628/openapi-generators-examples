import { t, type UnwrapSchema } from 'elysia'

export const BatchesModel = {
  get_batchesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991, default: 20 }),
    ),
    from: t.Optional(t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 })),
    reverse: t.Optional(t.Boolean()),
    batchUids: t.Optional(t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 })),
    uids: t.Optional(
      t.Array(t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 })),
    ),
    canceledBy: t.Optional(
      t.Array(t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 })),
    ),
    types: t.Optional(t.Array(t.String())),
    statuses: t.Optional(
      t.Array(
        t.UnionEnum(['enqueued', 'processing', 'succeeded', 'failed', 'canceled'], {
          example: 'processing',
          description: 'The status of a task.',
          default: undefined,
        }),
      ),
    ),
    indexUids: t.Optional(t.Array(t.String())),
    afterEnqueuedAt: t.Optional(t.String()),
    beforeEnqueuedAt: t.Optional(t.String()),
    afterStartedAt: t.Optional(t.String()),
    beforeStartedAt: t.Optional(t.String()),
    afterFinishedAt: t.Optional(t.String()),
    beforeFinishedAt: t.Optional(t.String()),
  }),
  get_batchParams: t.Object({ batchUid: t.String() }),
} as const

export type BatchesModel = {
  [k in keyof typeof BatchesModel]: UnwrapSchema<(typeof BatchesModel)[k]>
}
