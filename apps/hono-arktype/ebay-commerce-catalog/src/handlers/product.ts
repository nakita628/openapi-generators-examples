import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productHandler = new Hono().get(
  '/product/:epid',
  sValidator('param', type({ epid: 'string' })),
  sValidator('header', type({ 'x-ebay-c-marketplace-id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
