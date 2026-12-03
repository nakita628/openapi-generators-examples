import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getRegionMarketShareHandler = new Hono().get(
  '/getRegionMarketShare',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
