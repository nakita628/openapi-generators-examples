import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    tbValidator(
      'query',
      Type.Object({
        periodStart: Type.Optional(Type.String()),
        periodEnd: Type.Optional(Type.String()),
        domain: Type.Optional(Type.String()),
        productGroupId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        paymentProfileId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        parentOrderId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('createdAt'),
              Type.Literal('-createdAt'),
              Type.Literal('orderId'),
              Type.Literal('-orderId'),
              Type.Literal('pricing.total'),
              Type.Literal('-pricing.total'),
            ],
            { default: '-createdAt' },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-shopper-id': Type.Optional(Type.String()),
        'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-shopper-id': Type.Optional(Type.String()),
        'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
