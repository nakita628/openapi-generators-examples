import { t, type UnwrapSchema } from 'elysia'

export const PaymentModel = { getPaymentStateParams: t.Object({ requestId: t.String() }) } as const

export type PaymentModel = {
  [k in keyof typeof PaymentModel]: UnwrapSchema<(typeof PaymentModel)[k]>
}
