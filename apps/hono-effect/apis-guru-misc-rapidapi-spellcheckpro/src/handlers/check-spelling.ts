import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-rapidapi-key': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lang_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ru'] })),
        text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Добрый вее!'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
