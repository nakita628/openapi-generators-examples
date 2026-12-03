import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateExtensionBitsProductBodySchema } from '../components'

export const bitsHandler = new Hono()
  .get(
    '/bits/leaderboard',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        period: z.enum(['day', 'week', 'month', 'year', 'all']).exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/cheermotes',
    sValidator('query', z.object({ broadcaster_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/custom_power_ups',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/extensions',
    sValidator('query', z.object({ should_include_all: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/bits/extensions', sValidator('json', UpdateExtensionBitsProductBodySchema), (c) => { throw new Error('Not implemented') })
