import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SignedTokenRequestSchema, TokenRequestSchema } from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  sValidator('param', z.object({ keyName: z.string() })),
  sValidator(
    'query',
    z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  ),
  sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
  sValidator('json', z.xor([TokenRequestSchema, SignedTokenRequestSchema])),
  (c) => { throw new Error('Not implemented') },
)
