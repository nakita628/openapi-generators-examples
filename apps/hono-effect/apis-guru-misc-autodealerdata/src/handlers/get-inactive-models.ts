import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getInactiveModelsHandler = new Hono().get(
  '/getInactiveModels',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, brandName: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
