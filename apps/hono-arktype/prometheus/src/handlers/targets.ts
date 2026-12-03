import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const targetsHandler = new Hono()
  .get(
    '/targets',
    sValidator('query', type({ 'scrapePool?': 'string', 'state?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/metadata',
    sValidator(
      'query',
      type({
        'match_target?': 'string',
        'metric?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/relabel_steps',
    sValidator('query', type({ scrapePool: 'string', labels: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
