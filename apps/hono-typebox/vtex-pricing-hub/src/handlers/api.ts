import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetPricesRequestObjectSchema } from '../components'

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  tbValidator(
    'query',
    Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
  ),
  tbValidator(
    'header',
    Type.Object({
      accept: Type.Optional(Type.String({ default: 'application/json' })),
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      'x-vtex-api-appkey': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppKey}}' })),
      'x-vtex-api-apptoken': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppToken}}' })),
    }),
  ),
  tbValidator('json', GetPricesRequestObjectSchema),
  (c) => { throw new Error('Not implemented') },
)
