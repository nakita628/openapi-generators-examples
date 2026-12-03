import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                calls_per_month: z.string().exactOptional(),
                companies: z.array(SimilarCompanySearchSchema).exactOptional(),
                count_remaining: z.string().exactOptional(),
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
    summary: 'Send search terms to receive the most relevant companies along with text snippets.',
    tags: ['search'],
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
      page: z
        .looseObject({
          link: z
            .string()
            .meta({
              description:
                'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
            })
            .exactOptional(),
        })
        .refine((val) => ['page'].every((key) => key in val))
        .default('0')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
