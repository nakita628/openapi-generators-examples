import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccessTokenRequestSchema } from '../components'

export const invalidateAllTokensHandler = new Hono().put(
  '/invalidateAllTokens',
  tbValidator('json', AccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
