import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const badWordsHandler = new Hono().get(
  '/badWords',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String.annotate({
          jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
        text: Schema.String.annotate({
          jsonSchemaExamples: ['This is a sample text without profanity!'],
        }),
        listBadWords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
        scoreOnly: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
        format: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['JSON'],
            jsonSchemaExternalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
