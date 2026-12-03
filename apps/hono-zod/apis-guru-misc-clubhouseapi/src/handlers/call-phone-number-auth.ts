import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callPhoneNumberAuthHandler = new Hono().post(
  '/call_phone_number_auth',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
