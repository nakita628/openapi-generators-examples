import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const trackHandler = new Hono().get(
  '/track',
  sValidator('query', v.partial(v.object({ trackingNumber: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
