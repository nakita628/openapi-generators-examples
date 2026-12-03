import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:category',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
