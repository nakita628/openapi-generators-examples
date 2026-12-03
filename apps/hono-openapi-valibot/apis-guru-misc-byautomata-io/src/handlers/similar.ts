import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  calls_per_month: v.string(),
                  companies: v.array(SimilarCompanySchema),
                  count_remaining: v.string(),
                  input_company: InputCompanySchema,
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
    summary: 'Send a company website to receive a list of companies related to them.',
    tags: ['similar'],
  }),
  validator(
    'query',
    v.object({
      link: v.object({
        link: v.pipe(v.string(), v.description('Any company website. Ex. apple.com')),
      }),
      page: v.optional(
        v.pipe(
          v.looseObject({
            link: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
                ),
              ),
            ),
          }),
          v.check((input) => ['page'].every((key) => key in input)),
        ),
        '0',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
