import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const callPhoneNumberAuthHandler = new Hono().post(
  '/call_phone_number_auth',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
