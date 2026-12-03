import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InputCompanySchema, SimilarCompanySchema } from '../components'

export const similarHandler = new Hono().get(
  '/similar',
  describeRoute({
    deprecated: false,
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'calls_per_month?': 'string',
                'companies?': type(SimilarCompanySchema).array(),
                'count_remaining?': 'string',
                'input_company?': InputCompanySchema,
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
    summary: 'Send a company website to receive a list of companies related to them.',
    tags: ['similar'],
  }),
  validator(
    'query',
    type({
      link: type({ link: type('string').describe('Any company website. Ex. apple.com') }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
