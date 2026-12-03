import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const countriesHandler = new Hono().get(
  '/countries/:type',
  describeRoute({
    description: 'Get a list of all countries, including names and codes.',
    operationId: 'Get countries',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  { code: 'au', name: 'Australia' },
                  { code: 'ja', name: 'Japan' },
                  { code: 'us', name: 'United States' },
                ],
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get countries',
    tags: ['Countries'],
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
