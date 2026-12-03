import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AppliedCouponInputSchema } from '../components'

export const appliedCouponsHandler = new Hono()
  .get(
    '/applied_coupons',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
            examples: ['active'],
          }),
        ),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        'coupon_code[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/applied_coupons', tbValidator('json', AppliedCouponInputSchema), (c) => { throw new Error('Not implemented') })
