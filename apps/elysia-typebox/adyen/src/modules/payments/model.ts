import { t, type UnwrapSchema } from 'elysia'

export const PaymentsModel = {
  postPaymentsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  postPaymentsDetailsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  postPaymentsPaymentPspReferenceAmountUpdatesParams: t.Object({ paymentPspReference: t.String() }),
  postPaymentsPaymentPspReferenceAmountUpdatesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
  }),
  postPaymentsPaymentPspReferenceCancelsParams: t.Object({ paymentPspReference: t.String() }),
  postPaymentsPaymentPspReferenceCancelsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
  }),
  postPaymentsPaymentPspReferenceCapturesParams: t.Object({ paymentPspReference: t.String() }),
  postPaymentsPaymentPspReferenceCapturesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
  }),
  postPaymentsPaymentPspReferenceRefundsParams: t.Object({ paymentPspReference: t.String() }),
  postPaymentsPaymentPspReferenceRefundsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
  }),
  postPaymentsPaymentPspReferenceReversalsParams: t.Object({ paymentPspReference: t.String() }),
  postPaymentsPaymentPspReferenceReversalsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}
