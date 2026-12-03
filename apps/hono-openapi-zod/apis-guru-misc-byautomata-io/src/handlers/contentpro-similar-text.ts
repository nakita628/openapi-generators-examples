import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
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
    summary:
      'The /contentpro-similar-text endpoint accepts and arbitrary piece of text and returns similar articles and blogs written by companies.',
    tags: ['contentpro-similar-text'],
  }),
  validator('json', z.object({ text: z.string().meta({ description: 'Any piece of text' }) })),
  (c) => { throw new Error('Not implemented') },
)
