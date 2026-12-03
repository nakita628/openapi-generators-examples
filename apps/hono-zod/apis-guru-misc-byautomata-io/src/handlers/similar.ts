import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const similarHandler = new Hono().get(
  '/similar',
  sValidator(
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
