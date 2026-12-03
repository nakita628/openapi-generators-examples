import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hyponymsHandler = new Hono().get(
  '/hyponyms',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        family: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
        maxLevel: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{max_number_of_levels}'] }),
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
