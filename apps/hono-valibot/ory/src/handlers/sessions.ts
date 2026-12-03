import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      v.object({
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions',
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/token-exchange',
    sValidator('query', v.object({ init_code: v.string(), return_to_code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/whoami',
    sValidator('query', v.partial(v.object({ tokenize_as: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
