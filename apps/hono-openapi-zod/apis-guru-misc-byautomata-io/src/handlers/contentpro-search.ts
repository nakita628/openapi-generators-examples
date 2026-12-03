import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                calls_per_month: z.string().exactOptional(),
                count_remaining: z.string().exactOptional(),
                data: z
                  .array(
                    z.object({
                      article: ArticleSchema.exactOptional(),
                      company: ContentProCompanySchema.exactOptional(),
                      snippets: ContentProSnippetsSchema.exactOptional(),
                    }),
                  )
                  .exactOptional(),
                renewal_date: z.string().exactOptional(),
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
    z.object({
      terms: z
        .looseObject({
          link: z
            .string()
            .meta({
              description:
                'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
            })
            .exactOptional(),
        })
        .refine((val) => ['terms'].every((key) => key in val)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
