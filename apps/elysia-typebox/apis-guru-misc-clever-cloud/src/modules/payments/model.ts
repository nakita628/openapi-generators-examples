import { t, type UnwrapSchema } from 'elysia'
import { PaymentProviderSchema } from '../../components/schemas'

export const PaymentsModel = {
  getPaymentsAssetsPayButtonByTokenButtonPngParams: t.Object({ token: t.String() }),
  getPaymentsCouponsNameParams: t.Object({ name: t.String() }),
  getPaymentsProvidersResponse200: t.Array(PaymentProviderSchema),
  postPaymentsByBidEndStripeParams: t.Object({ bid: t.String() }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}
