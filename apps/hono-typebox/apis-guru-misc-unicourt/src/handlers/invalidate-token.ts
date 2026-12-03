import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InvalidateAccessTokenRequestSchema } from '../components'

export const invalidateTokenHandler = new Hono().put(
  '/invalidateToken',
  tbValidator('json', InvalidateAccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
