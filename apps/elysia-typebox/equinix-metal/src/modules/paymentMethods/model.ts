import { t, type UnwrapSchema } from 'elysia'

export const PaymentMethodsModel = {
  findPaymentMethodByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findPaymentMethodByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  updatePaymentMethodParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updatePaymentMethodQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  deletePaymentMethodParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type PaymentMethodsModel = {
  [k in keyof typeof PaymentMethodsModel]: UnwrapSchema<(typeof PaymentMethodsModel)[k]>
}
