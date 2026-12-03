import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BookingRequestSchema,
  UpdateBookingContactRequestSchema,
  UpdateBookingRequestSchema,
} from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Struct({})),
          end: Schema.optionalKey(Schema.Struct({})),
          created: Schema.optionalKey(Schema.Struct({})),
          updated: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt:asc')),
          ).annotate({ jsonSchemaExamples: ['createdAt:desc,updatedAt:asc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bookings', sValidator('json', Schema.toStandardSchemaV1(BookingRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/bookings/:bookingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookings/:bookingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId/booking-contact',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBookingContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
