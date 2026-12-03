import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    tbValidator(
      'query',
      Type.Object({ 'field[]': Type.Optional(Type.Array(Paths1vehicles1VehicleIdGetParameters1)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId',
    tbValidator('param', Type.Object({ vehicleId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'query',
      Type.Object({
        'field[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('smartChargingPolicy'),
              Type.Literal('chargeState'),
              Type.Literal('location'),
              Type.Literal('information'),
              Type.Literal('odometer'),
            ]),
          ),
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
    tbValidator('param', Type.Object({ vehicleId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'json',
      Type.Object({
        deadline: Type.Optional(
          Type.String({
            pattern: '\\d{2}:\\d{2}',
            description:
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            examples: ['08:00'],
          }),
        ),
        isEnabled: Type.Optional(
          Type.Boolean({
            description:
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/watch',
    tbValidator('param', Type.Object({ vehicleId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'json',
      Type.Object({
        properties: Type.Optional(
          Type.Union(
            [
              Type.Literal('BATTERY_LEVEL'),
              Type.Literal('RANGE'),
              Type.Literal('IS_PLUGGED_IN'),
              Type.Literal('IS_CHARGING'),
              Type.Literal('IS_CHARGING_REASONS'),
              Type.Literal('LOCATION'),
            ],
            {
              description: 'Array of vehicle properties to watch',
              examples: [['LOCATION', 'BATTERY_LEVEL']],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
