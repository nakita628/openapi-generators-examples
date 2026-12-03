import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccessTokenRequestSchema } from '../components'

export const invalidateAllTokensHandler = new Hono().put(
  '/invalidateAllTokens',
  sValidator('json', AccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
