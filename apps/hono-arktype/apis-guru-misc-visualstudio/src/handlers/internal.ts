import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  sValidator('query', type({ 'macAddress?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
