import { Elysia } from 'elysia'
import { ResendModel } from './model'

export const resend = new Elysia().post('/resend/webhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: ResendModel.emailResendWebhookHeaders,
  body: ResendModel.emailResendWebhookBody,
  response: {
    200: ResendModel.emailResendWebhookResponse200,
    400: ResendModel.emailResendWebhookResponse400,
    401: ResendModel.emailResendWebhookResponse401,
    403: ResendModel.emailResendWebhookResponse403,
    404: ResendModel.emailResendWebhookResponse404,
    500: ResendModel.emailResendWebhookResponse500,
  },
  detail: { tags: ['Email'], summary: 'Handle Resend webhook', operationId: 'email.resendWebhook' },
})
