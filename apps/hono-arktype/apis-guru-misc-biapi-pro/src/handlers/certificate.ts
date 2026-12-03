import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  sValidator('param', type({ type: 'string' })),
  sValidator('query', type({ 'expand?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
