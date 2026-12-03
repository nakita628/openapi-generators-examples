import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    sValidator(
      'query',
      v.partial(
        v.object({
          'field[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.lazy(() => Paths1vehicles1VehicleIdGetParameters1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId',
    sValidator('param', v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'field[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'smartChargingPolicy',
                'chargeState',
                'location',
                'information',
                'odometer',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vehicles/:vehicleId/charge-state', (c) => { throw new Error('Not implemented') })
  .post('/vehicles/:vehicleId/charging', (c) => { throw new Error('Not implemented') })
  .get('/vehicles/:vehicleId/information', (c) => { throw new Error('Not implemented') })
  .get('/vehicles/:vehicleId/location', (c) => { throw new Error('Not implemented') })
  .get('/vehicles/:vehicleId/odometer', (c) => { throw new Error('Not implemented') })
  .get('/vehicles/:vehicleId/smart-charging-policy', (c) => { throw new Error('Not implemented') })
  .put(
    '/vehicles/:vehicleId/smart-charging-policy',
    sValidator('param', v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          deadline: v.pipe(
            v.pipe(v.string(), v.regex(/\d{2}:\d{2}/)),
            v.description(
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            ),
            v.metadata({ examples: ['08:00'] }),
          ),
          isEnabled: v.pipe(
            v.boolean(),
            v.description(
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/watch',
    sValidator('param', v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          properties: v.pipe(
            v.picklist([
              'BATTERY_LEVEL',
              'RANGE',
              'IS_PLUGGED_IN',
              'IS_CHARGING',
              'IS_CHARGING_REASONS',
              'LOCATION',
            ]),
            v.description('Array of vehicle properties to watch'),
            v.metadata({ examples: [['LOCATION', 'BATTERY_LEVEL']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
