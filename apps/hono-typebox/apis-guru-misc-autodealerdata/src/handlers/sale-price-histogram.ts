import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const salePriceHistogramHandler = new Hono().get(
  '/salePriceHistogram',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      modelName: Type.String(),
      brandName: Type.String(),
      regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
