import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SimilarCompanySearchSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    deprecated: false,
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'calls_per_month?': 'string',
                'companies?': type(SimilarCompanySearchSchema).array(),
                'count_remaining?': 'string',
                'renewal_date?': 'string',
              }),
            ),
          },
        },
        description: 'A successful operation',
      },
      '400': {
        description:
          'Your request was not valid. Please refer to the API documentation https://api-specs.byautomata.io.',
      },
      '403': {
        description:
          'Invalid API Key. Please refer to the API documentation https://api-specs.byautomata.io.',
      },
      '501': {
        description:
          'There was a server error. Please try again later or contact support@byautomata.io',
      },
    },
    summary: 'Send search terms to receive the most relevant companies along with text snippets.',
    tags: ['search'],
  }),
  validator(
    'query',
    type({
      terms: type({
        'link?': type('string').describe(
          'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
        ),
        terms: 'unknown',
      }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
