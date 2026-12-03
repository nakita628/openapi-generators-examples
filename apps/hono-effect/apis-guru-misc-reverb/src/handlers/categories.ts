import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/flat', (c) => { throw new Error('Not implemented') })
  .get('/categories/taxonomy', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:product_type/:category',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ product_type: Schema.String, category: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
