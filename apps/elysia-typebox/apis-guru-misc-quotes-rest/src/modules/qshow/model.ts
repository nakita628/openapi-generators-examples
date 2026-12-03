import { t, type UnwrapSchema } from 'elysia'

export const QshowModel = {
  getQshowQuery: t.Object({ id: t.String() }),
  putQshowQuery: t.Object({
    title: t.String(),
    description: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
  }),
  deleteQshowQuery: t.Object({ id: t.String() }),
  patchQshowQuery: t.Object({
    id: t.String(),
    title: t.Optional(t.String()),
    description: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
  }),
  getQshowListQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    public: t.Optional(t.Boolean({ format: 'boolean', default: false })),
  }),
  getQshowQuotesQuery: t.Object({ id: t.String() }),
  postQshowQuotesAddQuery: t.Object({ id: t.String(), quoteid: t.String() }),
  postQshowQuotesRemoveQuery: t.Object({ id: t.String(), quoteid: t.String() }),
} as const

export type QshowModel = { [k in keyof typeof QshowModel]: UnwrapSchema<(typeof QshowModel)[k]> }
