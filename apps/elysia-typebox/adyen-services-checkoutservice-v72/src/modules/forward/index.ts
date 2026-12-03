import { Elysia } from 'elysia'
import {
  AmountSchema,
  CheckoutForwardAccountUpdateResultSchema,
  CheckoutForwardNetworkTokenResultSchema,
  CheckoutForwardRequestSchema,
  CheckoutForwardRequestCardSchema,
  CheckoutForwardRequestOptionsSchema,
  CheckoutForwardResponseSchema,
  CheckoutForwardResponseFromUrlSchema,
  CheckoutNetworkTokenOptionSchema,
  CheckoutOutgoingForwardRequestSchema,
} from '../../components/schemas'
import { ForwardModel } from './model'

export const forward = new Elysia()
  .model({
    Amount: AmountSchema,
    CheckoutForwardAccountUpdateResult: CheckoutForwardAccountUpdateResultSchema,
    CheckoutForwardNetworkTokenResult: CheckoutForwardNetworkTokenResultSchema,
    CheckoutForwardRequest: CheckoutForwardRequestSchema,
    CheckoutForwardRequestCard: CheckoutForwardRequestCardSchema,
    CheckoutForwardRequestOptions: CheckoutForwardRequestOptionsSchema,
    CheckoutForwardResponse: CheckoutForwardResponseSchema,
    CheckoutForwardResponseFromUrl: CheckoutForwardResponseFromUrlSchema,
    CheckoutNetworkTokenOption: CheckoutNetworkTokenOptionSchema,
    CheckoutOutgoingForwardRequest: CheckoutOutgoingForwardRequestSchema,
  })
  .post('/forward', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ForwardModel.postForwardHeaders,
    body: 'CheckoutForwardRequest',
    response: { 200: 'CheckoutForwardResponse' },
    detail: {
      tags: ['Recurring'],
      summary: 'Forward stored payment details',
      description:
        'Forwards the payment details you stored with Adyen to a third-party that you specify and returns the response from the third-party. Supports forwarding stored card details or [network tokens](https://docs.adyen.com/online-payments/network-tokenization). For more information, see [Forward stored payment details](https://docs.adyen.com/online-payments/tokenization/forward-payment-details).',
      operationId: 'post-forward',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
