import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  sValidator('param', v.object({ etag: v.string() })),
  sValidator(
    'header',
    v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
