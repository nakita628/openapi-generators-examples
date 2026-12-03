import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const daysToSellHandler = new Hono().get(
  '/daysToSell',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      brandName: Type.String(),
      regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
