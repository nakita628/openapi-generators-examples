import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const timeHandler = new Hono().get(
  '/time',
  sValidator(
    'query',
    v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
  ),
  sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
