import { t, type UnwrapSchema } from 'elysia'

export const PaymentDisputeSummaryModel = {
  getPaymentDisputeSummariesQuery: t.Object({
    order_id: t.Optional(t.String()),
    buyer_username: t.Optional(t.String()),
    open_date_from: t.Optional(t.String()),
    open_date_to: t.Optional(t.String()),
    payment_dispute_status: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
} as const

export type PaymentDisputeSummaryModel = {
  [k in keyof typeof PaymentDisputeSummaryModel]: UnwrapSchema<
    (typeof PaymentDisputeSummaryModel)[k]
  >
}
