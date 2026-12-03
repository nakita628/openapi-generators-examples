import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const meteringHandler = new Hono()
  .get(
    '/metering/reading',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metering/reading',
    sValidator(
      'json',
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Meter Reading (prefered in Wh)'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto account (address) associated with this metering.'),
          ),
          energy: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
          secret: v.pipe(
            v.string(),
            v.description(
              'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            ),
          ),
          value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
          zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl) of metered location')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
