import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const bearerHandler = new Hono().get(
  '/bearer',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
