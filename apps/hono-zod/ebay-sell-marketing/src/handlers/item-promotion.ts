import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ItemPromotionSchema } from '../components'

export const itemPromotionHandler = new Hono()
  .post(
    '/item_promotion',
    sValidator(
      'json',
      ItemPromotionSchema.meta({
        description: 'This type defines the fields that describe an item promotion.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_promotion/:promotion_id',
    sValidator('param', z.object({ promotion_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_promotion/:promotion_id',
    sValidator('param', z.object({ promotion_id: z.string() })),
    sValidator(
      'json',
      ItemPromotionSchema.meta({
        description: 'This type defines the fields that describe an item promotion.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_promotion/:promotion_id',
    sValidator('param', z.object({ promotion_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
