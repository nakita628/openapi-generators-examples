import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resendPhoneNumberAuthHandler = new Hono().post(
  '/resend_phone_number_auth',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
