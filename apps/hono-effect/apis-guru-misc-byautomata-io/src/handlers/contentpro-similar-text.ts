import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ text: Schema.String.annotate({ description: 'Any piece of text' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
