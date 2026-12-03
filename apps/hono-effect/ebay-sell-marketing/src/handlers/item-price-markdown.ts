import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ItemPriceMarkdownSchema } from '../components'

export const itemPriceMarkdownHandler = new Hono()
  .post(
    '/item_price_markdown',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ItemPriceMarkdownSchema.annotate({
          description:
            'This type defines the fields that describe an item price markdown promotion.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_price_markdown/:promotion_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_price_markdown/:promotion_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ItemPriceMarkdownSchema.annotate({
          description:
            'This type defines the fields that describe an item price markdown promotion.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_price_markdown/:promotion_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
