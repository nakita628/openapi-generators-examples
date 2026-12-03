import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chargingLocationsHandler = new Hono()
  .get('/charging-locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/charging-locations',
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Charging Location ID'),
          v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'], readOnly: true }),
        ),
        latitude: v.optional(
          v.pipe(
            v.number(),
            v.description('Latitude in degrees'),
            v.metadata({ examples: [59.911491] }),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.number(),
            v.description('Longitude in degrees'),
            v.metadata({ examples: [10.757933] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('User-supplied name for the Charging Location'),
            v.metadata({ examples: ['Home'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charging-locations/:chargingLocationId',
    sValidator('param', v.object({ chargingLocationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/charging-locations/:chargingLocationId',
    sValidator('param', v.object({ chargingLocationId: v.string() })),
    sValidator('json', Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    sValidator('param', v.object({ chargingLocationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
