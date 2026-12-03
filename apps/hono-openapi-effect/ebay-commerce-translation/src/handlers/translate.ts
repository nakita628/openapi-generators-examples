import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, TranslateRequestSchema, TranslateResponseSchema } from '../components'

export const translateHandler = new Hono().post(
  '/translate',
  describeRoute({
    description: 'Translates input text inot a given language.',
    operationId: 'translate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TranslateResponseSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) }),
              ),
            ),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    tags: ['language'],
  }),
  validator('json', Schema.toStandardSchemaV1(TranslateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
