import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resendPhoneNumberAuthHandler = new Hono().post(
  '/resend_phone_number_auth',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
