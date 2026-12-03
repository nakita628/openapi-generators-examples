import { t, type UnwrapSchema } from 'elysia'

export const EntitlementsModel = {
  getDropsEntitlementsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    user_id: t.Optional(t.String()),
    game_id: t.Optional(t.String()),
    fulfillment_status: t.Optional(t.UnionEnum(['CLAIMED', 'FULFILLED'], { default: undefined })),
    after: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type EntitlementsModel = {
  [k in keyof typeof EntitlementsModel]: UnwrapSchema<(typeof EntitlementsModel)[k]>
}
