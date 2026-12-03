import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const couponsHandler = new Hono().post(
  '/coupons',
  sValidator(
    'json',
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The id of the coupon collection for which the coupons will be created'),
        v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
      ),
      coupons: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Name of the coupon'),
            v.metadata({ examples: ['Uf12AF'] }),
          ),
        ),
        v.minLength(1),
        v.maxLength(10000),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
