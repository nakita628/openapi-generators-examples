import { Elysia, t } from 'elysia'
import { CallPhoneNumberAuthModel } from './model'

export const callPhoneNumberAuth = new Elysia().post('/call_phone_number_auth', ({ body }) => { throw new Error('Not implemented') }, {
  body: CallPhoneNumberAuthModel.postCall_phone_number_authBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Call phone number auth.',
    operationId: 'postCall_phone_number_auth',
  },
})
