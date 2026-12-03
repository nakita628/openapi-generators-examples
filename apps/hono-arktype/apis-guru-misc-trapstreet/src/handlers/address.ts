import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const addressHandler = new Hono().get(
  '/:address',
  sValidator('param', type({ address: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
