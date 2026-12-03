import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    sValidator(
      'query',
      z.object({
        per_page: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/schemas/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
