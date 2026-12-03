import { Elysia } from 'elysia'
import { APIErrorSchema, PhoneVerifyResponseSchema } from '../../components/schemas'
import { PhoneVerifyModel } from './model'

export const phoneVerify = new Elysia()
  .model({ APIError: APIErrorSchema, PhoneVerifyResponse: PhoneVerifyResponseSchema })
  .post('/phone-verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneVerifyModel.PhoneVerifyBody,
    response: {
      200: 'PhoneVerifyResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Telephony'],
      summary: 'Phone Verify',
      description:
        'Make an automated call to any valid phone number and playback a unique security code',
      operationId: 'PhoneVerify',
    },
  })
