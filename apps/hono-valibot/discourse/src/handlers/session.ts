import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  sValidator('json', v.strictObject({ login: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
