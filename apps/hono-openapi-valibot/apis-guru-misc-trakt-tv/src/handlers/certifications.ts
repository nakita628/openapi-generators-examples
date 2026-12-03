import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('param', v.object({ type: v.picklist(['movies', 'shows']) })),
  validator(
    'header',
    v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
