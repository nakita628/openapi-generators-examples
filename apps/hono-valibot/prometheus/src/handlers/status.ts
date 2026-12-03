import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statusHandler = new Hono()
  .get('/status/config', (c) => { throw new Error('Not implemented') })
  .get('/status/runtimeinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/tsdb',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/status/tsdb/blocks', (c) => { throw new Error('Not implemented') })
  .get('/status/walreplay', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/self_metrics',
    sValidator('query', v.partial(v.object({ metric_name_pattern: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
