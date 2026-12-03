import { Elysia, t } from 'elysia'
import { ResendPhoneNumberAuthModel } from './model'

export const resendPhoneNumberAuth = new Elysia().post(
  '/resend_phone_number_auth',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: ResendPhoneNumberAuthModel.postResend_phone_number_authBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Resend phone number auth.',
      operationId: 'postResend_phone_number_auth',
    },
  },
)
