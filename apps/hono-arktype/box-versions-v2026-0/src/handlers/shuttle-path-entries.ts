import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  sValidator(
    'query',
    type({
      job_id: 'string',
      side: "'source' | 'target'",
      'path?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'path_id?': 'string',
      'account_email?': 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  ),
  sValidator('header', type({ 'box-version': "'2026.0'" })),
  (c) => { throw new Error('Not implemented') },
)
