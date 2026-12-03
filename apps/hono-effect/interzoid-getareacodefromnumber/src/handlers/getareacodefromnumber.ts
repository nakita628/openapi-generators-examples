import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, number: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
