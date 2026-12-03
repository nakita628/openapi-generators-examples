import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statusHandler = new Hono().get(
  '/status',
  sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
