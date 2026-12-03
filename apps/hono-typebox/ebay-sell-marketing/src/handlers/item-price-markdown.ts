import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItemPriceMarkdownSchema } from '../components'

export const itemPriceMarkdownHandler = new Hono()
  .post('/item_price_markdown', tbValidator('json', ItemPriceMarkdownSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/item_price_markdown/:promotion_id',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_price_markdown/:promotion_id',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    tbValidator('json', ItemPriceMarkdownSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_price_markdown/:promotion_id',
    tbValidator('param', Type.Object({ promotion_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
