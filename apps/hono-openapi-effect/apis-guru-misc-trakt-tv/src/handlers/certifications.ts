import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const certificationsHandler = new Hono().get(
  '/certifications/:type',
  describeRoute({
    description: 'Get a list of all certifications, including names, slugs, and descriptions.',
    operationId: 'Get certifications',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  us: [
                    { description: 'All Ages', name: 'G', slug: 'g' },
                    { description: 'Parental Guidance Suggested', name: 'PG', slug: 'pg' },
                    {
                      description: 'Parents Strongly Cautioned - Ages 13+ Recommended',
                      name: 'PG-13',
                      slug: 'pg-13',
                    },
                    {
                      description: 'Mature Audiences - Ages 17+ Recommended',
                      name: 'R',
                      slug: 'r',
                    },
                    { description: 'Not Rated', name: 'Not Rated', slug: 'nr' },
                  ],
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get certifications',
    tags: ['Certifications'],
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
