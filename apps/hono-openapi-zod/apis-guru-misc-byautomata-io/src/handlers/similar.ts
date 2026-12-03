import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                calls_per_month: z.string().exactOptional(),
                companies: z.array(SimilarCompanySchema).exactOptional(),
                count_remaining: z.string().exactOptional(),
                input_company: InputCompanySchema.exactOptional(),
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
    summary: 'Send a company website to receive a list of companies related to them.',
    tags: ['similar'],
  }),
  validator(
    'query',
    z.object({
      link: z.object({
        link: z.string().meta({ description: 'Any company website. Ex. apple.com' }),
      }),
      page: z
        .looseObject({
          link: z
            .string()
            .meta({
              description:
                'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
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
