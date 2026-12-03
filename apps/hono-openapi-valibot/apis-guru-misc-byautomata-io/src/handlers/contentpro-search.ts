import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  calls_per_month: v.string(),
                  count_remaining: v.string(),
                  data: v.array(
                    v.partial(
                      v.object({
                        article: ArticleSchema,
                        company: ContentProCompanySchema,
                        snippets: ContentProSnippetsSchema,
                      }),
                    ),
                  ),
                  renewal_date: v.string(),
                }),
              ),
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
    v.object({
      terms: v.pipe(
        v.looseObject({
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              ),
            ),
          ),
        }),
        v.check((input) => ['terms'].every((key) => key in input)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
