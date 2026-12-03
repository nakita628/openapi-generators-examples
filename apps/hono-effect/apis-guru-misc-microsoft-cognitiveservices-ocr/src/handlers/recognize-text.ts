import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ImageUrlSchema } from '../components'

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ mode: Schema.Literals(['Handwritten', 'Printed']) })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
