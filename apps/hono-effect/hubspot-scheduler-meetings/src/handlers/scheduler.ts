import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ExternalCalendarMeetingEventCreateRequestSchema,
  ExternalMeetingBookingSchema,
} from '../components'

export const schedulerHandler = new Hono()
  .post(
    '/scheduler/2026-09/meetings/calendar',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizerUserId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExternalCalendarMeetingEventCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          organizerUserId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scheduler/2026-09/meetings/meeting-links/book',
    sValidator('json', Schema.toStandardSchemaV1(ExternalMeetingBookingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/availability-page/:slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          monthOffset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/:slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
