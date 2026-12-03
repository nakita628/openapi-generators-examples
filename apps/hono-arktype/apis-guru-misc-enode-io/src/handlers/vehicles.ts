import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    sValidator(
      'query',
      type({
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(Paths1vehicles1VehicleIdGetParameters1).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId',
    sValidator(
      'param',
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'smartChargingPolicy' | 'chargeState' | 'location' | 'information' | 'odometer'",
          ).array(),
        ),
      }),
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
    sValidator(
      'param',
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'deadline?': type('string')
          .and(/\d{2}:\d{2}/)
          .describe(
            'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
          ),
        'isEnabled?': type('boolean').describe(
          "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/watch',
    sValidator(
      'param',
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'properties?': type(
          "'BATTERY_LEVEL' | 'RANGE' | 'IS_PLUGGED_IN' | 'IS_CHARGING' | 'IS_CHARGING_REASONS' | 'LOCATION'",
        ).describe('Array of vehicle properties to watch'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
