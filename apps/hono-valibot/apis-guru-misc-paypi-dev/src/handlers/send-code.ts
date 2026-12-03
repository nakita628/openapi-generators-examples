import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  sValidator('json', v.partial(v.object({ email: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
