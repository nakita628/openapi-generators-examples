import { Elysia, t } from 'elysia'
import { StartPhoneNumberAuthModel } from './model'

export const startPhoneNumberAuth = new Elysia().post(
  '/start_phone_number_auth',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: StartPhoneNumberAuthModel.postStart_phone_number_authBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Starts phone number auth.',
      operationId: 'postStart_phone_number_auth',
    },
  },
)
