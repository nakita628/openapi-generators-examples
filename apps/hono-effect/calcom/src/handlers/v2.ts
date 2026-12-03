import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  OAuth2ExchangeConfidentialInputSchema,
  OAuth2ExchangePublicInputSchema,
  OAuth2RefreshConfidentialInputSchema,
  OAuth2RefreshPublicInputSchema,
  CreateManagedUserInputSchema,
  UpdateManagedUserInputSchema,
  CreateOAuthClientInputSchema,
  UpdateOAuthClientInputSchema,
  RefreshTokenInputSchema,
  RefreshApiKeyInputSchema,
  CreateEventTypeInput20240614Schema,
  UpdateEventTypeInput20240614Schema,
  SelectedCalendarsInputDtoSchema,
  CreateScheduleInput20240611Schema,
  UpdateScheduleInput20240611Schema,
  CreatePrivateLinkInputSchema,
  UpdatePrivateLinkBodySchema,
  CreateIcsFeedInputDtoSchema,
  CreateCalendarCredentialsInputSchema,
  DeleteCalendarCredentialsInputBodyDtoSchema,
  CreateBookingInput20240813Schema,
  CreateRecurringBookingInput20240813Schema,
  RescheduleBookingInput20240813Schema,
  RescheduleSeatedBookingInput20240813Schema,
  CancelBookingInput20240813Schema,
  CancelSeatedBookingInput20240813Schema,
  MarkAbsentBookingInput20240813Schema,
  ReassignToUserBookingInput20240813Schema,
  DeclineBookingInput20240813Schema,
  AddAttendeeInput20240813Schema,
  AddGuestsInput20240813Schema,
  UpdateBookingLocationInput20240813Schema,
  ReserveSlotInput20240904Schema,
  CreateWebhookInputDtoSchema,
  UpdateWebhookInputDtoSchema,
  DestinationCalendarsInputBodyDtoSchema,
  CreateUnifiedCalendarEventInputSchema,
  UpdateUnifiedCalendarEventInputSchema,
  RequestEmailVerificationInputSchema,
  RequestPhoneVerificationInputSchema,
  VerifyEmailInputSchema,
  VerifyPhoneInputSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/api-keys/refresh',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RefreshApiKeyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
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
                  Schema.Literals(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed']),
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['?status=upcoming,past'] }),
          ),
          attendeeEmail: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@domain.com'] }),
          ),
          attendeeName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
          ),
          bookingUid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2NtaeaVcKfpmSZ4CthFdfk'] }),
          ),
          eventTypeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?eventTypeIds=100,200'] }),
          ),
          eventTypeId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?eventTypeId=100'] }),
          ),
          teamsIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?teamIds=50,60'] }),
          ),
          teamId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?teamId=50'] }),
          ),
          afterStart: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?afterStart=2025-03-07T10:00:00.000Z'],
            }),
          ),
          beforeEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] }),
          ),
          afterCreatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'],
            }),
          ),
          beforeCreatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'],
            }),
          ),
          afterUpdatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'],
            }),
          ),
          beforeUpdatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'],
            }),
          ),
          sortStart: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortStart=asc OR ?sortStart=desc'],
            }),
          ),
          sortEnd: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortEnd=asc OR ?sortEnd=desc'],
            }),
          ),
          sortCreated: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortCreated=asc OR ?sortCreated=desc'],
            }),
          ),
          sortUpdatedAt: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortUpdated=asc OR ?sortUpdated=desc'],
            }),
          ),
          take: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          skip: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-secret-key': Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ seatUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-secret-key': Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-secret-key': Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/recordings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/transcripts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reschedule',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-secret-key': Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          RescheduleBookingInput20240813Schema,
          RescheduleSeatedBookingInput20240813Schema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-secret-key': Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarkAbsentBookingInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          userId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReassignToUserBookingInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/decline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeclineBookingInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/references',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'google_calendar',
              'office365_calendar',
              'daily_video',
              'google_video',
              'office365_video',
              'zoom_video',
            ]).annotate({ jsonSchemaExamples: ['google_calendar'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/conferencing-sessions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/bookings/:bookingUid/location',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBookingLocationInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddAttendeeInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          attendeeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          attendeeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddGuestsInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-01'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-31'] }),
          timeZone: Schema.optionalKey(Schema.String),
          calendarId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('primary'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['google', 'office365', 'apple']),
          eventUid: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-01'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-31'] }),
          timeZone: Schema.optionalKey(Schema.String),
          calendarId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('primary'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/ics-feed/save',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateIcsFeedInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/ics-feed/check',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/busy-times',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loggedInUsersTz: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
          ),
          dateFrom: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-10-01'] }),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-10-31'] }),
          ),
          credentialId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          externalId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/connect',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['office365', 'google']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isDryRun: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          redir: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/save',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['office365', 'google']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ calendar: Schema.Literal('apple') })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCalendarCredentialsInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/check',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteCalendarCredentialsInputBodyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/connect',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literal('google-meet') })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literals(['zoom', 'msteams']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ returnTo: Schema.String, onErrorReturnTo: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literals(['zoom', 'msteams']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/default',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams']) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          emails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: ['?emails=email1@example.com,email2@example.com'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateManagedUserInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          userId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          userId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          userId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateManagedUserInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          clientId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RefreshTokenInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOAuthClientInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOAuthClientInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/destination-calendars',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DestinationCalendarsInputBodyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          eventSlug: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.String),
          orgSlug: Schema.optionalKey(Schema.String),
          orgId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          sortCreatedAt: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-secret-key': Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateEventTypeInput20240614Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
          ),
          authorization: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEventTypeInput20240614Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String,
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String,
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String,
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreatePrivateLinkInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          linkId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          linkId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePrivateLinkBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/me',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/me',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateManagedUserInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/auth/oauth2/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          OAuth2ExchangeConfidentialInputSchema,
          OAuth2ExchangePublicInputSchema,
          OAuth2RefreshConfidentialInputSchema,
          OAuth2RefreshPublicInputSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateScheduleInput20240611Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/default',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/schedules/:scheduleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScheduleInput20240611Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/selected-calendars',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SelectedCalendarsInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/selected-calendars',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration: Schema.String,
          externalId: Schema.String,
          credentialId: Schema.String,
          delegationCredentialId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUidToReschedule: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['abc123def456'] }),
          ),
          start: Schema.String.annotate({ jsonSchemaExamples: ['2050-09-05'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2050-09-06'] }),
          organizationSlug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['org-slug'] }),
          ),
          teamSlug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['team-slug'] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bob'] })),
          eventTypeSlug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['event-type-slug'] }),
          ),
          eventTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['100'] }),
          ),
          usernames: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['alice,bob'] }),
          ),
          format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['range'] })),
          duration: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['60'] }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Europe/Rome'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/slots/reservations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
          ),
          authorization: Schema.optionalKey(Schema.String),
          'x-cal-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots/reservations/:uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/slots/reservations/:uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/slots/reservations/:uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/connect',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/save',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/check',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestEmailVerificationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestPhoneVerificationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VerifyEmailInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VerifyPhoneInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
