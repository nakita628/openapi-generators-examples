import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies/', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/:taxonomy_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonomy_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
