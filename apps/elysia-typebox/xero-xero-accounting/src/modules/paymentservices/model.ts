import { t, type UnwrapSchema } from 'elysia'

export const PaymentservicesModel = {
  getPaymentServicesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPaymentServiceHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type PaymentservicesModel = {
  [k in keyof typeof PaymentservicesModel]: UnwrapSchema<(typeof PaymentservicesModel)[k]>
}
