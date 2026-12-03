import { t, type UnwrapSchema } from 'elysia'

export const PaymentmethodsModel = {
  postPaymentMethodsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  postPaymentMethodsBalanceHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type PaymentmethodsModel = {
  [k in keyof typeof PaymentmethodsModel]: UnwrapSchema<(typeof PaymentmethodsModel)[k]>
}
