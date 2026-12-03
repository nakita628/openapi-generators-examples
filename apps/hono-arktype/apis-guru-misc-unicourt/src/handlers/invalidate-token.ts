import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InvalidateAccessTokenRequestSchema } from '../components'

export const invalidateTokenHandler = new Hono().put(
  '/invalidateToken',
  sValidator('json', InvalidateAccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
