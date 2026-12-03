import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiKeysHandler = new Hono().delete(
  '/api-keys/:id',
  sValidator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
