import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const startPhoneNumberAuthHandler = new Hono().post(
  '/start_phone_number_auth',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
