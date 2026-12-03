import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.suspend(() => Paths1vehicles1VehicleIdGetParameters1)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'smartChargingPolicy',
                    'chargeState',
                    'location',
                    'information',
                    'odometer',
                  ]),
                ),
              ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deadline: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\d{2}:\d{2}/)).annotate({
              description:
                'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
              jsonSchemaExamples: ['08:00'],
            }),
          ),
          isEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/watch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          properties: Schema.optionalKey(
            Schema.Literals([
              'BATTERY_LEVEL',
              'RANGE',
              'IS_PLUGGED_IN',
              'IS_CHARGING',
              'IS_CHARGING_REASONS',
              'LOCATION',
            ]).annotate({
              description: 'Array of vehicle properties to watch',
              jsonSchemaExamples: [['LOCATION', 'BATTERY_LEVEL']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
