import { Elysia } from 'elysia'
import { StripeModel } from './model'

export const stripe = new Elysia().post('/stripe/webhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: StripeModel.billingWebhookHeaders,
  body: StripeModel.billingWebhookBody,
  response: {
    200: StripeModel.billingWebhookResponse200,
    400: StripeModel.billingWebhookResponse400,
    401: StripeModel.billingWebhookResponse401,
    403: StripeModel.billingWebhookResponse403,
    404: StripeModel.billingWebhookResponse404,
    500: StripeModel.billingWebhookResponse500,
  },
  detail: { tags: ['Billing'], summary: 'Handle webhook', operationId: 'billing.webhook' },
})
