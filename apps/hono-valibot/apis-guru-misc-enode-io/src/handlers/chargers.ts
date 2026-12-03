import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    sValidator(
      'query',
      v.partial(
        v.object({
          'field[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['chargeState', 'location'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    sValidator('param', v.object({ chargerId: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    sValidator('param', v.object({ chargerId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['START', 'STOP']),
          v.description('Charging action to perform'),
          v.metadata({ examples: ['START'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
