import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CancellationRequestSchema } from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings/:booking-reference/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'booking-reference': Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancellationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'booking-reference': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
