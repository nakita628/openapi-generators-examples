import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItemPromotionSchema } from '../components'

export const itemPromotionHandler = new Hono()
  .post('/item_promotion', tbValidator('json', ItemPromotionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/item_promotion/:promotion_id',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_promotion/:promotion_id',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    tbValidator('json', ItemPromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_promotion/:promotion_id',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
