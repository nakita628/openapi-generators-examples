import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statusHandler = new Hono()
  .get('/status/config', (c) => { throw new Error('Not implemented') })
  .get('/status/runtimeinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/tsdb',
    sValidator(
      'query',
      type({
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
  .get('/status/tsdb/blocks', (c) => { throw new Error('Not implemented') })
  .get('/status/walreplay', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/self_metrics',
    sValidator('query', type({ 'metric_name_pattern?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
