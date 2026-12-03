import { t, type UnwrapSchema } from 'elysia'

export const StoredpaymentmethodsModel = {
  getStoredPaymentMethodsQuery: t.Object({
    shopperReference: t.Optional(t.String()),
    merchantAccount: t.Optional(t.String()),
  }),
  postStoredPaymentMethodsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  deleteStoredPaymentMethodsStoredPaymentMethodIdParams: t.Object({
    storedPaymentMethodId: t.String(),
  }),
  deleteStoredPaymentMethodsStoredPaymentMethodIdQuery: t.Object({
    shopperReference: t.String(),
    merchantAccount: t.String(),
  }),
} as const

export type StoredpaymentmethodsModel = {
  [k in keyof typeof StoredpaymentmethodsModel]: UnwrapSchema<(typeof StoredpaymentmethodsModel)[k]>
}
