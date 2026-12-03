import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SignedTokenRequestSchema, TokenRequestSchema } from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  sValidator('param', type({ keyName: 'string' })),
  sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
  sValidator('header', type({ 'x-ably-version?': 'string' })),
  sValidator('json', type(TokenRequestSchema).or(SignedTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
