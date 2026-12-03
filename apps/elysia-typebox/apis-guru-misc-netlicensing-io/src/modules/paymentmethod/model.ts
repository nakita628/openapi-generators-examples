import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const PaymentmethodModel = {
  listPaymentMethodsResponse200: t.Array(NetlicensingSchema),
  getPaymentMethodParams: t.Object({ paymentMethodNumber: t.String() }),
  updatePaymentMethodParams: t.Object({ paymentMethodNumber: t.String() }),
  updatePaymentMethodBody: t.Object({
    active: t.Optional(
      t.BooleanString({ description: "If set to 'false', the Payment Method is disabled." }),
    ),
    'paypal.subject': t.Optional(
      t.String({
        description:
          'The e-mail address of the PayPal account for which you are making the API calls.',
      }),
    ),
  }),
} as const

export type PaymentmethodModel = {
  [k in keyof typeof PaymentmethodModel]: UnwrapSchema<(typeof PaymentmethodModel)[k]>
}
