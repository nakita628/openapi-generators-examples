import { t, type UnwrapSchema } from 'elysia'

export const PromotionModel = {
  getPromotionsQuery: t.Object({
    limit: t.Optional(t.String()),
    marketplace_id: t.String(),
    offset: t.Optional(t.String()),
    promotion_status: t.Optional(t.String()),
    promotion_type: t.Optional(t.String()),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getListingSetParams: t.Object({ promotion_id: t.String() }),
  getListingSetQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
  pausePromotionParams: t.Object({ promotion_id: t.String() }),
  resumePromotionParams: t.Object({ promotion_id: t.String() }),
} as const

export type PromotionModel = {
  [k in keyof typeof PromotionModel]: UnwrapSchema<(typeof PromotionModel)[k]>
}
