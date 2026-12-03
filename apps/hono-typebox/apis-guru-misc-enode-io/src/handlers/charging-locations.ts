import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const chargingLocationsHandler = new Hono()
  .get('/charging-locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/charging-locations',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'Charging Location ID',
          examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
          readOnly: true,
        }),
        latitude: Type.Optional(
          Type.Number({ description: 'Latitude in degrees', examples: [59.911491] }),
        ),
        longitude: Type.Optional(
          Type.Number({ description: 'Longitude in degrees', examples: [10.757933] }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'User-supplied name for the Charging Location',
            examples: ['Home'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charging-locations/:chargingLocationId',
    tbValidator('param', Type.Object({ chargingLocationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/charging-locations/:chargingLocationId',
    tbValidator('param', Type.Object({ chargingLocationId: Type.String() })),
    tbValidator('json', Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    tbValidator('param', Type.Object({ chargingLocationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
