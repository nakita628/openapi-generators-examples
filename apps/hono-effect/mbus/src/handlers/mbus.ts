import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { DeviceSchema, AddressSchema } from '../components'

export const mbusHandler = new Hono()
  .get('/mbus/api', (c) => { throw new Error('Not implemented') })
  .get('/mbus/hat', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/on', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/off', (c) => { throw new Error('Not implemented') })
  .post(
    '/mbus/scan/:device/:baudrate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: DeviceSchema,
          baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
            .annotate({
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              jsonSchemaExamples: [2400],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/get/:device/:baudrate/:address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: DeviceSchema,
          baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
            .annotate({
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              jsonSchemaExamples: [2400],
            }),
          address: AddressSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: DeviceSchema,
          baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
            .annotate({
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              jsonSchemaExamples: [2400],
            }),
          address: AddressSchema,
          maxframes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .annotate({ description: 'Max frames to listen for', jsonSchemaExamples: [16] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
