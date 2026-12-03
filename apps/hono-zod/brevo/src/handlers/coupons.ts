import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const couponsHandler = new Hono().post(
  '/coupons',
  sValidator(
    'json',
    z.object({
      collectionId: z
        .uuidv4()
        .meta({
          description: 'The id of the coupon collection for which the coupons will be created',
          examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
        }),
      coupons: z
        .array(z.string().meta({ description: 'Name of the coupon', examples: ['Uf12AF'] }))
        .min(1)
        .max(10000)
        .refine((val) => new Set(val).size === val.length),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
