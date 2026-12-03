import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    sValidator(
      'query',
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['chargeState', 'location'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    sValidator('param', z.object({ chargerId: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    sValidator('param', z.object({ chargerId: z.string().min(1) })),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['START', 'STOP'])
          .meta({ description: 'Charging action to perform', examples: ['START'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
