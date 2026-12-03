import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConceptSchema } from '../components'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(ConceptSchema).array(),
                'status?': 'string',
              }),
            ),
          },
        },
        description: 'An array of Concepts',
      },
    },
  }),
  validator(
    'param',
    type({
      'concept-type': "'nytd_geo' | 'nytd_per' | 'nytd_org' | 'nytd_des'",
      'specific-concept': 'string',
    }),
  ),
  validator(
    'query',
    type({
      'fields?':
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
      query: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
