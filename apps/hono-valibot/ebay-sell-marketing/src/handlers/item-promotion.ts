import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItemPromotionSchema } from '../components'

export const itemPromotionHandler = new Hono()
  .post(
    '/item_promotion',
    sValidator(
      'json',
      v.pipe(
        ItemPromotionSchema,
        v.description('This type defines the fields that describe an item promotion.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_promotion/:promotion_id',
    sValidator('param', v.object({ promotion_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_promotion/:promotion_id',
    sValidator('param', v.object({ promotion_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        ItemPromotionSchema,
        v.description('This type defines the fields that describe an item promotion.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_promotion/:promotion_id',
    sValidator('param', v.object({ promotion_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
