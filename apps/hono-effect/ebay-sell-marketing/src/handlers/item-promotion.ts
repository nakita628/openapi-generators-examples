import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ItemPromotionSchema } from '../components'

export const itemPromotionHandler = new Hono()
  .post(
    '/item_promotion',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ItemPromotionSchema.annotate({
          description: 'This type defines the fields that describe an item promotion.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_promotion/:promotion_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_promotion/:promotion_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ItemPromotionSchema.annotate({
          description: 'This type defines the fields that describe an item promotion.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_promotion/:promotion_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
