import { t, type UnwrapSchema } from 'elysia'

export const PaymentmethodsModel = {
  getPaymentMethodsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postPaymentMethodsHeaders: t.Object({ 'content-type': t.String() }),
  getPaymentMethodsByPaymentMethodIdParams: t.Object({ paymentMethodId: t.String() }),
  deletePaymentMethodsByPaymentMethodIdParams: t.Object({ paymentMethodId: t.String() }),
  optionsPaymentMethodsByPaymentMethodIdParams: t.Object({ paymentMethodId: t.String() }),
  patchPaymentMethodsByPaymentMethodIdParams: t.Object({ paymentMethodId: t.String() }),
  patchPaymentMethodsByPaymentMethodIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type PaymentmethodsModel = {
  [k in keyof typeof PaymentmethodsModel]: UnwrapSchema<(typeof PaymentmethodsModel)[k]>
}
