import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chargingLocationsHandler = new Hono()
  .get('/charging-locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/charging-locations',
    sValidator(
      'json',
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'Charging Location ID',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
        latitude: z
          .number()
          .meta({ description: 'Latitude in degrees', examples: [59.911491] })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ description: 'Longitude in degrees', examples: [10.757933] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-supplied name for the Charging Location', examples: ['Home'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charging-locations/:chargingLocationId',
    sValidator('param', z.object({ chargingLocationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/charging-locations/:chargingLocationId',
    sValidator('param', z.object({ chargingLocationId: z.string() })),
    sValidator('json', Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    sValidator('param', z.object({ chargingLocationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
