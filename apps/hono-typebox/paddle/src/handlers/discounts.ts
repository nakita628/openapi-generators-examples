import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DiscountCreateSchema,
  DiscountIncludeEnumSchema,
  DiscountStatusQueryEnumSchema,
  DiscountModeQueryEnumSchema,
  DiscountUpdateSchema,
} from '../components'

export const discountsHandler = new Hono()
  .get(
    '/discounts',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(DiscountIncludeEnumSchema)),
        code: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(DiscountStatusQueryEnumSchema, { default: ['active'] })),
        mode: Type.Optional(DiscountModeQueryEnumSchema),
        discount_group_id: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discounts', tbValidator('json', DiscountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discounts/:discount_id',
    tbValidator(
      'param',
      Type.Object({ discount_id: Type.String({ pattern: '^dsc_[a-z\\d]{26}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(DiscountIncludeEnumSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discounts/:discount_id',
    tbValidator(
      'param',
      Type.Object({ discount_id: Type.String({ pattern: '^dsc_[a-z\\d]{26}$' }) }),
    ),
    tbValidator('json', DiscountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
