import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
  describeRoute({
    deprecated: false,
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'calls_per_month?': 'string',
                'count_remaining?': 'string',
                'data?': type(
                  type({
                    'article?': ArticleSchema,
                    'company?': ContentProCompanySchema,
                    'snippets?': ContentProSnippetsSchema,
                  }),
                ).array(),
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
    summary: 'Send search terms to receive the most relevant articles and companies.',
    tags: ['contentpro-search'],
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
