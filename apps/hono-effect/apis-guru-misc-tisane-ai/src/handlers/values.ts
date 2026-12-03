import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const valuesHandler = new Hono().get(
  '/values',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        language: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{Grammar/Style/Semantics}'] }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{feature_list_name}'] }),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocp-apim-subscription-key': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
