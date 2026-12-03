import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
