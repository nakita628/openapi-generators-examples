import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const offerManagerHandler = new Hono()
  .get(
    '/offer-manager/pvt/offers',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String({ examples: ['availability,desc'] })),
        rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '21' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fq: Type.Optional(Type.String({ examples: ['skuId:172'] })),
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
  .get(
    '/offer-manager/pvt/product/:productId',
    tbValidator(
      'param',
      Type.Object({ productId: Type.Optional(Type.String({ default: '123456' })) }),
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
  .get(
    '/offer-manager/pvt/product/:productId/sku/:skuId',
    tbValidator(
      'param',
      Type.Object({
        productId: Type.Optional(Type.String({ default: '123456' })),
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
