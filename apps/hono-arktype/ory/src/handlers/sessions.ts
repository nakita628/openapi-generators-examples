import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'page_token?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions',
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/token-exchange',
    sValidator('query', type({ init_code: 'string', return_to_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/whoami',
    sValidator('query', type({ 'tokenize_as?': 'string' })),
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
