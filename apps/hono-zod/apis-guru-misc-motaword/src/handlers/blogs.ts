import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const blogsHandler = new Hono().get(
  '/blogs',
  sValidator(
    'query',
    z.object({
      locale: z.string().exactOptional(),
      fallback: z.stringbool().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
