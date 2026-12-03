import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  sValidator('param', type({ test_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
