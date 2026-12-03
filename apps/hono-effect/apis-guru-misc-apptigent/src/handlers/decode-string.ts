import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
      }).annotate({ jsonSchemaExamples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
