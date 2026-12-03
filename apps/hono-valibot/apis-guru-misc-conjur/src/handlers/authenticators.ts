import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  sValidator(
    'header',
    v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
