import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
