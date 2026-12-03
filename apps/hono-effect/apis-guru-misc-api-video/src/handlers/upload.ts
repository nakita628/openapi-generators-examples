import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TokenUploadPayloadSchema } from '../components'

export const uploadHandler = new Hono().post(
  '/upload',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-range': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)),
        ),
      }),
    ),
  ),
  sValidator('form', Schema.toStandardSchemaV1(TokenUploadPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
