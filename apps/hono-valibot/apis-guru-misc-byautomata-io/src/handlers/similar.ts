import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const similarHandler = new Hono().get(
  '/similar',
  sValidator(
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
