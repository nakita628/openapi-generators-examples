import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const countryHandler = new Hono().get(
  '/Country',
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
        CountryCode: Schema.String.annotate({ jsonSchemaExamples: ['PS'] }),
        params: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['language'],
            jsonSchemaExternalDocs: {
              description: 'Greip API - Country - Possible Param',
              url: 'https://docs.greip.io/methods/country-data-api#possible-param',
            },
          }),
        ),
        lang: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['AR'],
            jsonSchemaExternalDocs: {
              description: 'Greip API - Localization',
              url: 'https://docs.greip.io/options/localization',
            },
          }),
        ),
        format: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['XML'],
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
