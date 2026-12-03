import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  sValidator(
    'param',
    type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'alert-key': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
