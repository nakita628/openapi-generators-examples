import { Elysia } from 'elysia'
import { APIErrorSchema, SMSVerifyResponseSchema } from '../../components/schemas'
import { SmsVerifyModel } from './model'

export const smsVerify = new Elysia()
  .model({ APIError: APIErrorSchema, SMSVerifyResponse: SMSVerifyResponseSchema })
  .post('/sms-verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsVerifyModel.SMSVerifyBody,
    response: {
      200: 'SMSVerifyResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Telephony'],
      summary: 'SMS Verify',
      description: 'Send a unique security code to any mobile device via SMS',
      operationId: 'SMSVerify',
    },
  })
