import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockType: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        clientId: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
