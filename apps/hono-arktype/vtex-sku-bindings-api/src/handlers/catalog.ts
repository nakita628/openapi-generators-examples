import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  sValidator('param', type({ skuId: 'string' })),
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
