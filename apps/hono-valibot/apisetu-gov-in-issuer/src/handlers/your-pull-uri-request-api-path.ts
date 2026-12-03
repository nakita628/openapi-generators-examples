import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const yourPullUriRequestApiPathHandler = new Hono().post(
  '/Your Pull URI Request API Path',
  sValidator(
    'header',
    v.partial(v.object({ 'content-type': v.string(), 'x-digilocker-hmac': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
