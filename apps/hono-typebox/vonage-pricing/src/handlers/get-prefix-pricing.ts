import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  tbValidator('param', Type.Object({ type: Type.String() })),
  tbValidator(
    'query',
    Type.Object({ api_key: Type.String(), api_secret: Type.String(), prefix: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
