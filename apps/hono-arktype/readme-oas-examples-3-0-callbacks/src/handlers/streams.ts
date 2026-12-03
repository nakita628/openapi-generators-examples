import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const streamsHandler = new Hono().post(
  '/streams',
  sValidator('query', type({ callbackUrl: 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
