import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        sortBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('createdAt'),
              Type.Literal('remainingCoupons'),
              Type.Literal('expirationDate'),
            ],
            { default: 'createdAt' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/couponCollections',
    tbValidator(
      'json',
      Type.Object({
        defaultCoupon: Type.String({
          description: 'Default coupons collection name',
          examples: ['Winter'],
        }),
        expirationDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            examples: ['2022-01-02T00:00:00Z'],
          }),
        ),
        name: Type.String({ description: 'Name of the coupons collection', examples: ['10%OFF'] }),
        remainingCouponsAlert: Type.Optional(
          Type.Integer({
            description:
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          }),
        ),
        remainingDaysAlert: Type.Optional(
          Type.Integer({
            description:
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/couponCollections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/couponCollections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        defaultCoupon: Type.Optional(
          Type.String({
            description: 'A default coupon to be used in case there are no coupons left',
            examples: ['10 OFF'],
          }),
        ),
        expirationDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            examples: ['2024-01-01T00:00:00Z'],
          }),
        ),
        remainingCouponsAlert: Type.Optional(
          Type.Integer({
            description:
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          }),
        ),
        remainingDaysAlert: Type.Optional(
          Type.Integer({
            description:
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
