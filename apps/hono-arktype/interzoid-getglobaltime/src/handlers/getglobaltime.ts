import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  sValidator('query', type({ license: 'string', locale: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
