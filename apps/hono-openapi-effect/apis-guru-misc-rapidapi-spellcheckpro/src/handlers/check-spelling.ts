import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  describeRoute({
    description: 'Check Spelling (Russian)',
    operationId: 'checkSpellingRussian',
    responses: { '200': { description: '' } },
    summary: 'Check Spelling (Russian)',
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-rapidapi-key': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      }),
    ),
  ),
  validator(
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
