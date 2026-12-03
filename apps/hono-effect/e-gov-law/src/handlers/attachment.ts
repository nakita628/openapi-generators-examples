import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ law_revision_id: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ src: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
