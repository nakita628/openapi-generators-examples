import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'company_name?': 'string',
                'environment_score?': 'number',
                'governance_score?': 'number',
                'last_processing_date?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                'social_score?': 'number',
                'total?': 'number',
              }),
            ),
          },
        },
        description: 'An array of ESG Ratings',
        headers: { 'x-next': { description: 'ESG ratings', schema: { type: 'string' } } },
      },
    },
    security: [{ api_key: [] }],
    summary: 'List all company ESG Ratings',
    tags: ['rating'],
  }),
  validator('query', type({ q: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
