import { Elysia, t } from 'elysia'
import { CompletePhoneNumberAuthModel } from './model'

export const completePhoneNumberAuth = new Elysia().post(
  '/complete_phone_number_auth',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: CompletePhoneNumberAuthModel.postComplete_phone_number_authBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Call phone number auth.',
      operationId: 'postComplete_phone_number_auth',
    },
  },
)
