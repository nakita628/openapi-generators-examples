import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    sValidator(
      'query',
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.lazy(() => Paths1vehicles1VehicleIdGetParameters1)),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId',
    sValidator('param', z.object({ vehicleId: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['smartChargingPolicy', 'chargeState', 'location', 'information', 'odometer']),
            ),
          )
          .exactOptional(),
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
    sValidator('param', z.object({ vehicleId: z.string().min(1) })),
    sValidator(
      'json',
      z.object({
        deadline: z
          .string()
          .regex(/\d{2}:\d{2}/)
          .meta({
            description:
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            examples: ['08:00'],
          })
          .exactOptional(),
        isEnabled: z
          .boolean()
          .meta({
            description:
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/watch',
    sValidator('param', z.object({ vehicleId: z.string().min(1) })),
    sValidator(
      'json',
      z.object({
        properties: z
          .enum([
            'BATTERY_LEVEL',
            'RANGE',
            'IS_PLUGGED_IN',
            'IS_CHARGING',
            'IS_CHARGING_REASONS',
            'LOCATION',
          ])
          .meta({
            description: 'Array of vehicle properties to watch',
            examples: [['LOCATION', 'BATTERY_LEVEL']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
