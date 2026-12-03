import { t, type UnwrapSchema } from 'elysia'

export const SuppressionsModel = {
  suppressionsListQuery: t.Object({
    origin: t.Optional(t.UnionEnum(['bounce', 'complaint', 'manual'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  suppressionsGetParams: t.Object({ suppression: t.String() }),
  suppressionsRemoveParams: t.Object({ suppression: t.String() }),
} as const

export type SuppressionsModel = {
  [k in keyof typeof SuppressionsModel]: UnwrapSchema<(typeof SuppressionsModel)[k]>
}
