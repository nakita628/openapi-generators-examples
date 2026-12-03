import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConceptRelationSchema } from '../components'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(ConceptRelationSchema).array(),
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
    'query',
    type({
      query: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fields?':
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
