import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  sValidator('param', type({ productId: 'string' })),
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
