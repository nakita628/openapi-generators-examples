import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificatorHandler = new Hono()
  .post(
    '/notificator/:sellerId/changenotification/:skuId/inventory',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        skuId: Type.Optional(Type.String({ default: '1234' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificator/:sellerId/changenotification/:skuId/price',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        skuId: Type.Optional(Type.String({ default: '1234' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
