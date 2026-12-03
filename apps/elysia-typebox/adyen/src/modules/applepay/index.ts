import { Elysia } from 'elysia'
import {
  ApplePaySessionRequestSchema,
  ApplePaySessionResponseSchema,
} from '../../components/schemas'
import { ApplepayModel } from './model'

export const applepay = new Elysia()
  .model({
    ApplePaySessionRequest: ApplePaySessionRequestSchema,
    ApplePaySessionResponse: ApplePaySessionResponseSchema,
  })
  .post('/applePay/sessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApplepayModel.postApplePaySessionsHeaders,
    body: 'ApplePaySessionRequest',
    response: { 200: 'ApplePaySessionResponse' },
    detail: {
      tags: ['Utility'],
      summary: 'Get an Apple Pay session',
      description:
        "You need to use this endpoint if you have an API-only integration with Apple Pay which uses Adyen's Apple Pay certificate.\n\nThe endpoint returns the Apple Pay session data which you need to complete the [Apple Pay session validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).",
      operationId: 'post-applePay-sessions',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
