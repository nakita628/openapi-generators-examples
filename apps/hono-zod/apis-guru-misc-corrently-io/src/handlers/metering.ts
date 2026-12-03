import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const meteringHandler = new Hono()
  .get(
    '/metering/reading',
    sValidator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metering/reading',
    sValidator(
      'json',
      z.object({
        '1.8.0': z.int().meta({ description: 'Meter Reading (prefered in Wh)' }).exactOptional(),
        account: z
          .string()
          .meta({ description: 'Stromkonto account (address) associated with this metering.' })
          .exactOptional(),
        energy: z.int().meta({ description: 'Alias for 1.8.0' }).exactOptional(),
        secret: z
          .string()
          .meta({
            description:
              'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
          })
          .exactOptional(),
        value: z.int().meta({ description: 'Alias for 1.8.0' }).exactOptional(),
        zip: z
          .string()
          .meta({ description: 'Zipcode (Postleitzahl) of metered location' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
