import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItemPriceMarkdownSchema } from '../components'

export const itemPriceMarkdownHandler = new Hono()
  .post(
    '/item_price_markdown',
    sValidator(
      'json',
      v.pipe(
        ItemPriceMarkdownSchema,
        v.description(
          'This type defines the fields that describe an item price markdown promotion.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_price_markdown/:promotion_id',
    sValidator('param', v.object({ promotion_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_price_markdown/:promotion_id',
    sValidator('param', v.object({ promotion_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        ItemPriceMarkdownSchema,
        v.description(
          'This type defines the fields that describe an item price markdown promotion.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_price_markdown/:promotion_id',
    sValidator('param', v.object({ promotion_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
