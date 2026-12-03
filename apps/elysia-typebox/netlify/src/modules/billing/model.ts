import { t, type UnwrapSchema } from 'elysia'
import { PaymentMethodSchema } from '../../components/schemas'

export const BillingModel = {
  listPaymentMethodsForUserResponse200: t.Array(PaymentMethodSchema),
} as const

export type BillingModel = {
  [k in keyof typeof BillingModel]: UnwrapSchema<(typeof BillingModel)[k]>
}
