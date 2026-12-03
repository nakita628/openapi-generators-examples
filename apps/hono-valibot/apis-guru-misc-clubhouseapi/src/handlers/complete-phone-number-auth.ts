import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const completePhoneNumberAuthHandler = new Hono().post(
  '/complete_phone_number_auth',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
