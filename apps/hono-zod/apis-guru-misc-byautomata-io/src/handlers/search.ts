import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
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
