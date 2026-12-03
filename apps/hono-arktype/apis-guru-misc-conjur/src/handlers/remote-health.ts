import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  sValidator('param', type({ remote: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
