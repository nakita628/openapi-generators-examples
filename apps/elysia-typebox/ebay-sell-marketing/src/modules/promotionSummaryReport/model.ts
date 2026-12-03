import { t, type UnwrapSchema } from 'elysia'

export const PromotionSummaryReportModel = {
  getPromotionSummaryReportQuery: t.Object({ marketplace_id: t.String() }),
} as const

export type PromotionSummaryReportModel = {
  [k in keyof typeof PromotionSummaryReportModel]: UnwrapSchema<
    (typeof PromotionSummaryReportModel)[k]
  >
}
