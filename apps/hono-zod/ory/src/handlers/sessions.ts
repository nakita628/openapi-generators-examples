import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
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
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions',
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/token-exchange',
    sValidator('query', z.object({ init_code: z.string(), return_to_code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/whoami',
    sValidator('query', z.object({ tokenize_as: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
