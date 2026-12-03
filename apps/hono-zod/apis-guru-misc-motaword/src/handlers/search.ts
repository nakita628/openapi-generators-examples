import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['projects', 'documents', 'strings'])),
          )
          .exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/search/documents/reindex', (c) => { throw new Error('Not implemented') })
  .get(
    '/search/documents/reindex/status',
    sValidator('query', z.object({ async_request_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
