import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productHandler = new Hono().get(
  '/product/:epid',
  sValidator('param', v.object({ epid: v.string() })),
  sValidator('header', v.partial(v.object({ 'x-ebay-c-marketplace-id': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
