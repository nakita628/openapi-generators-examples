import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const languagesHandler = new Hono().get(
  '/languages/:type',
  describeRoute({
    description: 'Get a list of all langauges, including names and codes.',
    operationId: 'Get languages',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  { code: 'en', name: 'English' },
                  { code: 'it', name: 'Italian' },
                  { code: 'pl', name: 'Polish' },
                ],
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get languages',
    tags: ['Languages'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'trakt-api-version': Schema.optionalKey(Schema.String),
        'trakt-api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
