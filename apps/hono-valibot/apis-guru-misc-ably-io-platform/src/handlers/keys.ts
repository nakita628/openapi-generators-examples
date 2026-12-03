import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SignedTokenRequestSchema, TokenRequestSchema } from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  sValidator('param', v.object({ keyName: v.string() })),
  sValidator(
    'query',
    v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
  ),
  sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  sValidator('json', v.union([TokenRequestSchema, SignedTokenRequestSchema])),
  (c) => { throw new Error('Not implemented') },
)
