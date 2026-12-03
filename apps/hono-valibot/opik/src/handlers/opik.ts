import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  sValidator('header', v.partial(v.object({ authorization: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
