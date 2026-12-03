import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getFullPricingHandler = new Hono().get(
  '/get-full-pricing/outbound/:type',
  tbValidator('param', Type.Object({ type: Type.String() })),
  tbValidator('query', Type.Object({ api_key: Type.String(), api_secret: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
