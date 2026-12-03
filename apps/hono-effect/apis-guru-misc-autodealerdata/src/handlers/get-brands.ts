import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getBrandsHandler = new Hono().get(
  '/getBrands',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
