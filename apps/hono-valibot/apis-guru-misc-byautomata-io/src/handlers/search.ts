import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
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
      page: v.optional(
        v.pipe(
          v.looseObject({
            link: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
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
