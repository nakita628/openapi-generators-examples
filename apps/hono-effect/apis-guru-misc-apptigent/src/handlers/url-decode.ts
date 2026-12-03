import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
      }).annotate({ jsonSchemaExamples: [{ source: 'The%20brown%20cow' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
