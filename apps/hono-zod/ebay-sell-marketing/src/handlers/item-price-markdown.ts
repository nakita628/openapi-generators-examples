import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ItemPriceMarkdownSchema } from '../components'

export const itemPriceMarkdownHandler = new Hono()
  .post(
    '/item_price_markdown',
    sValidator(
      'json',
      ItemPriceMarkdownSchema.meta({
        description: 'This type defines the fields that describe an item price markdown promotion.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_price_markdown/:promotion_id',
    sValidator('param', z.object({ promotion_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_price_markdown/:promotion_id',
    sValidator('param', z.object({ promotion_id: z.string() })),
    sValidator(
      'json',
      ItemPriceMarkdownSchema.meta({
        description: 'This type defines the fields that describe an item price markdown promotion.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_price_markdown/:promotion_id',
    sValidator('param', z.object({ promotion_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
