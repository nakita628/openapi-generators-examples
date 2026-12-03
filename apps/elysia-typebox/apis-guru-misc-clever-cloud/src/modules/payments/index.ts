import { Elysia, t } from 'elysia'
import { PaymentProviderSchema } from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({ PaymentProvider: PaymentProviderSchema })
  .get('/payments/assets/pay_button/:token/button.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.getPaymentsAssetsPayButtonByTokenButtonPngParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'payments'],
      operationId: 'getPaymentsAssetsPay_buttonByTokenButton.png',
    },
  })
  .get('/payments/coupons/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.getPaymentsCouponsNameParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments'], operationId: 'getPaymentsCouponsName' },
  })
  .get('/payments/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: PaymentsModel.getPaymentsProvidersResponse200 },
    detail: { tags: ['all', 'payments'], operationId: 'getPaymentsProviders' },
  })
  .get('/payments/tokens/stripe', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments'], operationId: 'getPaymentsTokensStripe' },
  })
  .post('/payments/:bid/end/stripe', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.postPaymentsByBidEndStripeParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments'], operationId: 'postPaymentsByBidEndStripe' },
  })
