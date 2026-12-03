import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chargingLocationsHandler = new Hono()
  .get('/charging-locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/charging-locations',
    sValidator(
      'json',
      type({
        id: type('string.uuid').describe('Charging Location ID'),
        'latitude?': type('number').describe('Latitude in degrees'),
        'longitude?': type('number').describe('Longitude in degrees'),
        'name?': type('string').describe('User-supplied name for the Charging Location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charging-locations/:chargingLocationId',
    sValidator('param', type({ chargingLocationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/charging-locations/:chargingLocationId',
    sValidator('param', type({ chargingLocationId: 'string' })),
    sValidator('json', Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    sValidator('param', type({ chargingLocationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
