import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get(
    '/search',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['projects', 'documents', 'strings'])),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/search/documents/reindex', (c) => { throw new Error('Not implemented') })
  .get(
    '/search/documents/reindex/status',
    sValidator('query', v.object({ async_request_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
