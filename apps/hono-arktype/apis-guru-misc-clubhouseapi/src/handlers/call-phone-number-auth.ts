import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callPhoneNumberAuthHandler = new Hono().post(
  '/call_phone_number_auth',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
