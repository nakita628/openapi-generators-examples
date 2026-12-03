import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CouponSchema, CouponExpirationSchema, ResourceIdSchema } from '../components'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        filter: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupons',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', CouponSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/coupons/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/coupons/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', CouponSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupons/:id/expiration',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', CouponExpirationSchema),
    (c) => { throw new Error('Not implemented') },
  )
