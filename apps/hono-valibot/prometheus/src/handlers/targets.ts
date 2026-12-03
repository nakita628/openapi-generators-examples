import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const targetsHandler = new Hono()
  .get(
    '/targets',
    sValidator('query', v.partial(v.object({ scrapePool: v.string(), state: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/metadata',
    sValidator(
      'query',
      v.partial(
        v.object({
          match_target: v.string(),
          metric: v.string(),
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
  .get(
    '/targets/relabel_steps',
    sValidator('query', v.object({ scrapePool: v.string(), labels: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
