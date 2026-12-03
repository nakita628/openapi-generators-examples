import { t, type UnwrapSchema } from 'elysia'

export const PromotionReportModel = {
  getPromotionReportsQuery: t.Object({
    limit: t.Optional(t.String()),
    marketplace_id: t.String(),
    offset: t.Optional(t.String()),
    promotion_status: t.Optional(t.String()),
    promotion_type: t.Optional(t.String()),
    q: t.Optional(t.String()),
  }),
} as const

export type PromotionReportModel = {
  [k in keyof typeof PromotionReportModel]: UnwrapSchema<(typeof PromotionReportModel)[k]>
}
