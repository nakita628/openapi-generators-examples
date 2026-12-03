import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

export const configHandler = new Hono().put(
  '/config',
  tbValidator(
    'query',
    Type.Object({ an: Type.Optional(Type.String({ examples: ['apiexamples'] })) }),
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
  tbValidator('json', ConfigExternalPriceSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
