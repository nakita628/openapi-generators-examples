import { t, type UnwrapSchema } from 'elysia'

export const PaymentModel = {
  getCreditCardParams: t.Object({
    cardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteCreditCardParams: t.Object({
    cardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  resetCardPaymentCodeParams: t.Object({
    cardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getUserPaymentInfoParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateUserPaymentInfoParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type PaymentModel = {
  [k in keyof typeof PaymentModel]: UnwrapSchema<(typeof PaymentModel)[k]>
}
