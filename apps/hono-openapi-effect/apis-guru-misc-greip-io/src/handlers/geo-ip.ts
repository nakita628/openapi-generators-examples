import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const geoIpHandler = new Hono().get(
  '/GeoIP',
  describeRoute({
    description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
    externalDocs: {
      description: 'Greip API - Retrieve Visitor Info',
      url: 'https://docs.greip.io/methods/retrieve-visitor-info',
    },
    responses: {
      '200': { description: 'OK' },
      '400': { description: 'Bad Request' },
      '500': { description: 'Internal Server Error' },
    },
  }),
  validator(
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
        params: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['currency'],
            jsonSchemaExternalDocs: {
              description: 'Greip API - Custom Modules Response',
              url: 'https://docs.greip.io/options/custom-modules-response',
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
