import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  sValidator('param', type({ account_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
