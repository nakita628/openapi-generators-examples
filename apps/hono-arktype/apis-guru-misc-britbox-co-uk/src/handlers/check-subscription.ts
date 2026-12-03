import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const checkSubscriptionHandler = new Hono().get(
  '/check-subscription/:id',
  sValidator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
