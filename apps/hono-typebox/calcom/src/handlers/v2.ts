import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', RefreshApiKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('upcoming'),
              Type.Literal('recurring'),
              Type.Literal('past'),
              Type.Literal('cancelled'),
              Type.Literal('unconfirmed'),
            ]),
            { examples: ['?status=upcoming,past'] },
          ),
        ),
        attendeeEmail: Type.Optional(Type.String({ examples: ['example@domain.com'] })),
        attendeeName: Type.Optional(Type.String({ examples: ['John Doe'] })),
        bookingUid: Type.Optional(Type.String({ examples: ['2NtaeaVcKfpmSZ4CthFdfk'] })),
        eventTypeIds: Type.Optional(Type.String({ examples: ['?eventTypeIds=100,200'] })),
        eventTypeId: Type.Optional(Type.String({ examples: ['?eventTypeId=100'] })),
        teamsIds: Type.Optional(Type.String({ examples: ['?teamIds=50,60'] })),
        teamId: Type.Optional(Type.String({ examples: ['?teamId=50'] })),
        afterStart: Type.Optional(
          Type.String({ examples: ['?afterStart=2025-03-07T10:00:00.000Z'] }),
        ),
        beforeEnd: Type.Optional(
          Type.String({ examples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] }),
        ),
        afterCreatedAt: Type.Optional(
          Type.String({ examples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'] }),
        ),
        beforeCreatedAt: Type.Optional(
          Type.String({ examples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'] }),
        ),
        afterUpdatedAt: Type.Optional(
          Type.String({ examples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'] }),
        ),
        beforeUpdatedAt: Type.Optional(
          Type.String({ examples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'] }),
        ),
        sortStart: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['?sortStart=asc OR ?sortStart=desc'],
          }),
        ),
        sortEnd: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['?sortEnd=asc OR ?sortEnd=desc'],
          }),
        ),
        sortCreated: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['?sortCreated=asc OR ?sortCreated=desc'],
          }),
        ),
        sortUpdatedAt: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['?sortUpdated=asc OR ?sortUpdated=desc'],
          }),
        ),
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-secret-key': Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    tbValidator('param', Type.Object({ seatUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-secret-key': Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-secret-key': Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/recordings',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/transcripts',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reschedule',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-secret-key': Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        RescheduleBookingInput20240813Schema,
        RescheduleSeatedBookingInput20240813Schema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/cancel',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-secret-key': Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator('json', MarkAbsentBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign/:userId',
    tbValidator(
      'param',
      Type.Object({
        bookingUid: Type.String(),
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator('json', ReassignToUserBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/decline',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator('json', DeclineBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/references',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('google_calendar'),
              Type.Literal('office365_calendar'),
              Type.Literal('daily_video'),
              Type.Literal('google_video'),
              Type.Literal('office365_video'),
              Type.Literal('zoom_video'),
            ],
            { examples: ['google_calendar'] },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/conferencing-sessions',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-08-13' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/bookings/:bookingUid/location',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.String(), authorization: Type.String() }),
    ),
    tbValidator('json', UpdateBookingLocationInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.String(), authorization: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.String(), authorization: Type.String() }),
    ),
    tbValidator('json', AddAttendeeInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    tbValidator(
      'param',
      Type.Object({
        bookingUid: Type.String(),
        attendeeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.String(), authorization: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    tbValidator(
      'param',
      Type.Object({
        bookingUid: Type.String(),
        attendeeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.String(), authorization: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    tbValidator('param', Type.Object({ bookingUid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.String(), authorization: Type.String() }),
    ),
    tbValidator('json', AddGuestsInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ examples: ['2026-03-01'] }),
        to: Type.String({ examples: ['2026-03-31'] }),
        timeZone: Type.Optional(Type.String()),
        calendarId: Type.Optional(Type.String({ default: 'primary' })),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('query', Type.Object({ calendarId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    tbValidator('param', Type.Object({ connectionId: Type.String(), eventId: Type.String() })),
    tbValidator('query', Type.Object({ calendarId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    tbValidator('param', Type.Object({ connectionId: Type.String(), eventId: Type.String() })),
    tbValidator('query', Type.Object({ calendarId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    tbValidator('param', Type.Object({ connectionId: Type.String(), eventId: Type.String() })),
    tbValidator('query', Type.Object({ calendarId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ examples: ['2026-03-10'] }),
        to: Type.String({ examples: ['2026-03-10'] }),
        timeZone: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    tbValidator(
      'param',
      Type.Object({ calendar: Type.Literal('google'), eventUid: Type.String() }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    tbValidator(
      'param',
      Type.Object({
        calendar: Type.Union([
          Type.Literal('google'),
          Type.Literal('office365'),
          Type.Literal('apple'),
        ]),
        eventUid: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    tbValidator(
      'param',
      Type.Object({ calendar: Type.Literal('google'), eventUid: Type.String() }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    tbValidator(
      'param',
      Type.Object({ calendar: Type.Literal('google'), eventUid: Type.String() }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    tbValidator(
      'param',
      Type.Object({ calendar: Type.Literal('google'), eventUid: Type.String() }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events',
    tbValidator(
      'param',
      Type.Object({
        calendar: Type.Union([
          Type.Literal('google'),
          Type.Literal('office365'),
          Type.Literal('apple'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ examples: ['2026-03-01'] }),
        to: Type.String({ examples: ['2026-03-31'] }),
        timeZone: Type.Optional(Type.String()),
        calendarId: Type.Optional(Type.String({ default: 'primary' })),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/events',
    tbValidator(
      'param',
      Type.Object({
        calendar: Type.Union([
          Type.Literal('google'),
          Type.Literal('office365'),
          Type.Literal('apple'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    tbValidator(
      'param',
      Type.Object({
        calendar: Type.Union([
          Type.Literal('google'),
          Type.Literal('office365'),
          Type.Literal('apple'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ examples: ['2026-03-10'] }),
        to: Type.String({ examples: ['2026-03-10'] }),
        timeZone: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/ics-feed/save',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateIcsFeedInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/ics-feed/check',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/busy-times',
    tbValidator(
      'query',
      Type.Object({
        loggedInUsersTz: Type.Optional(Type.String({ examples: ['America/New_York'] })),
        timeZone: Type.Optional(Type.String({ examples: ['America/New_York'] })),
        dateFrom: Type.Optional(Type.String({ examples: ['2023-10-01'] })),
        dateTo: Type.Optional(Type.String({ examples: ['2023-10-31'] })),
        credentialId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        externalId: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/connect',
    tbValidator(
      'param',
      Type.Object({ calendar: Type.Union([Type.Literal('office365'), Type.Literal('google')]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        isDryRun: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        redir: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/save',
    tbValidator(
      'param',
      Type.Object({ calendar: Type.Union([Type.Literal('office365'), Type.Literal('google')]) }),
    ),
    tbValidator('query', Type.Object({ state: Type.String(), code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    tbValidator('param', Type.Object({ calendar: Type.Literal('apple') })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateCalendarCredentialsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/check',
    tbValidator(
      'param',
      Type.Object({
        calendar: Type.Union([
          Type.Literal('apple'),
          Type.Literal('google'),
          Type.Literal('office365'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    tbValidator(
      'param',
      Type.Object({
        calendar: Type.Union([
          Type.Literal('apple'),
          Type.Literal('google'),
          Type.Literal('office365'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', DeleteCalendarCredentialsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/connect',
    tbValidator('param', Type.Object({ app: Type.Literal('google-meet') })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    tbValidator(
      'param',
      Type.Object({ app: Type.Union([Type.Literal('zoom'), Type.Literal('msteams')]) }),
    ),
    tbValidator('query', Type.Object({ returnTo: Type.String(), onErrorReturnTo: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    tbValidator(
      'param',
      Type.Object({ app: Type.Union([Type.Literal('zoom'), Type.Literal('msteams')]) }),
    ),
    tbValidator('query', Type.Object({ state: Type.String(), code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/default',
    tbValidator(
      'param',
      Type.Object({
        app: Type.Union([
          Type.Literal('google-meet'),
          Type.Literal('zoom'),
          Type.Literal('msteams'),
          Type.Literal('daily-video'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/default',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    tbValidator(
      'param',
      Type.Object({
        app: Type.Union([
          Type.Literal('google-meet'),
          Type.Literal('zoom'),
          Type.Literal('msteams'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        emails: Type.Optional(
          Type.Array(Type.String(), {
            examples: ['?emails=email1@example.com,email2@example.com'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    tbValidator('json', CreateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        clientId: Type.String(),
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        clientId: Type.String(),
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        clientId: Type.String(),
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    tbValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    tbValidator(
      'param',
      Type.Object({
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        clientId: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    tbValidator('json', RefreshTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '250',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    tbValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String(), clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String(), clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String(), clientId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-cal-secret-key': Type.String() })),
    tbValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/destination-calendars',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', DestinationCalendarsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types',
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        eventSlug: Type.Optional(Type.String()),
        usernames: Type.Optional(Type.String()),
        orgSlug: Type.Optional(Type.String()),
        orgId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortCreatedAt: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-14' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-secret-key': Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types',
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-14' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator('json', CreateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId',
    tbValidator('param', Type.Object({ eventTypeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-14' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-14' })),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-14' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator('json', UpdateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '250',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String(),
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String(),
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String(),
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreatePrivateLinkInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        linkId: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    tbValidator(
      'param',
      Type.Object({
        eventTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        linkId: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdatePrivateLinkBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/me', tbValidator('header', Type.Object({ authorization: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/me',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/auth/oauth2/token',
    tbValidator(
      'json',
      Type.Union([
        OAuth2ExchangeConfidentialInputSchema,
        OAuth2ExchangePublicInputSchema,
        OAuth2RefreshConfidentialInputSchema,
        OAuth2RefreshPublicInputSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-11' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-11' })),
      }),
    ),
    tbValidator('json', CreateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/default',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-11' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    tbValidator(
      'param',
      Type.Object({
        scheduleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-11' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    tbValidator(
      'param',
      Type.Object({
        scheduleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-11' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/schedules/:scheduleId',
    tbValidator('param', Type.Object({ scheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'cal-api-version': Type.Optional(Type.String({ default: '2024-06-11' })),
      }),
    ),
    tbValidator('json', UpdateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/selected-calendars',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', SelectedCalendarsInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/selected-calendars',
    tbValidator(
      'query',
      Type.Object({
        integration: Type.String(),
        externalId: Type.String(),
        credentialId: Type.String(),
        delegationCredentialId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots',
    tbValidator(
      'query',
      Type.Object({
        bookingUidToReschedule: Type.Optional(Type.String({ examples: ['abc123def456'] })),
        start: Type.String({ examples: ['2050-09-05'] }),
        end: Type.String({ examples: ['2050-09-06'] }),
        organizationSlug: Type.Optional(Type.String({ examples: ['org-slug'] })),
        teamSlug: Type.Optional(Type.String({ examples: ['team-slug'] })),
        username: Type.Optional(Type.String({ examples: ['bob'] })),
        eventTypeSlug: Type.Optional(Type.String({ examples: ['event-type-slug'] })),
        eventTypeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        usernames: Type.Optional(Type.String({ examples: ['alice,bob'] })),
        format: Type.Optional(Type.String({ examples: ['range'] })),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeZone: Type.Optional(Type.String({ examples: ['Europe/Rome'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.Optional(Type.String({ default: '2024-09-04' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/slots/reservations',
    tbValidator(
      'header',
      Type.Object({
        'cal-api-version': Type.Optional(Type.String({ default: '2024-09-04' })),
        authorization: Type.Optional(Type.String()),
        'x-cal-client-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots/reservations/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.Optional(Type.String({ default: '2024-09-04' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/slots/reservations/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.Optional(Type.String({ default: '2024-09-04' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/slots/reservations/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'cal-api-version': Type.Optional(Type.String({ default: '2024-09-04' })) }),
    ),
    tbValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/connect',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/save',
    tbValidator('query', Type.Object({ state: Type.String(), code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/check',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', RequestEmailVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', RequestPhoneVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', VerifyEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', VerifyPhoneInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails',
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '250',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones',
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '250',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '250',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
