import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  sValidator('query', v.partial(v.object({ store_id: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
