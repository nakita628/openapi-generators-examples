import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resendPhoneNumberAuthHandler = new Hono().post(
  '/resend_phone_number_auth',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
