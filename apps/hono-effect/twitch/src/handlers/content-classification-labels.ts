import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
