import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', RefreshApiKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings',
    sValidator(
      'query',
      v.object({
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'])),
            ),
            v.metadata({ examples: ['?status=upcoming,past'] }),
          ),
        ),
        attendeeEmail: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['example@domain.com'] })),
        ),
        attendeeName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John Doe'] }))),
        bookingUid: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2NtaeaVcKfpmSZ4CthFdfk'] })),
        ),
        eventTypeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['?eventTypeIds=100,200'] })),
        ),
        eventTypeId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['?eventTypeId=100'] }))),
        teamsIds: v.optional(v.pipe(v.string(), v.metadata({ examples: ['?teamIds=50,60'] }))),
        teamId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['?teamId=50'] }))),
        afterStart: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['?afterStart=2025-03-07T10:00:00.000Z'] })),
        ),
        beforeEnd: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] })),
        ),
        afterCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'] }),
          ),
        ),
        beforeCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'] }),
          ),
        ),
        afterUpdatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'] }),
          ),
        ),
        beforeUpdatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'] }),
          ),
        ),
        sortStart: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortStart=asc OR ?sortStart=desc'] }),
          ),
        ),
        sortEnd: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortEnd=asc OR ?sortEnd=desc'] }),
          ),
        ),
        sortCreated: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortCreated=asc OR ?sortCreated=desc'] }),
          ),
        ),
        sortUpdatedAt: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortUpdated=asc OR ?sortUpdated=desc'] }),
          ),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.optional(v.string()),
        'x-cal-secret-key': v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    sValidator('param', v.object({ seatUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.optional(v.string()),
        'x-cal-secret-key': v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.optional(v.string()),
        'x-cal-secret-key': v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/recordings',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/transcripts',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reschedule',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.optional(v.string()),
        'x-cal-secret-key': v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.union([RescheduleBookingInput20240813Schema, RescheduleSeatedBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/cancel',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.optional(v.string()),
        'x-cal-secret-key': v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    sValidator('json', MarkAbsentBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign/:userId',
    sValidator(
      'param',
      v.object({
        bookingUid: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    sValidator('json', ReassignToUserBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/decline',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    sValidator('json', DeclineBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/references',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.pipe(
            v.picklist([
              'google_calendar',
              'office365_calendar',
              'daily_video',
              'google_video',
              'office365_video',
              'zoom_video',
            ]),
            v.metadata({ examples: ['google_calendar'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/conferencing-sessions',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-08-13'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/bookings/:bookingUid/location',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.string(), authorization: v.string() })),
    sValidator('json', UpdateBookingLocationInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.string(), authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.string(), authorization: v.string() })),
    sValidator('json', AddAttendeeInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      v.object({
        bookingUid: v.string(),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'cal-api-version': v.string(), authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      v.object({
        bookingUid: v.string(),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'cal-api-version': v.string(), authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    sValidator('param', v.object({ bookingUid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.string(), authorization: v.string() })),
    sValidator('json', AddGuestsInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections',
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', v.object({ connectionId: v.string() })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-01'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-31'] })),
        timeZone: v.optional(v.string()),
        calendarId: v.optional(v.string(), 'primary'),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', v.object({ connectionId: v.string() })),
    sValidator('query', v.partial(v.object({ calendarId: v.string() }))),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', v.object({ connectionId: v.string(), eventId: v.string() })),
    sValidator('query', v.partial(v.object({ calendarId: v.string() }))),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', v.object({ connectionId: v.string(), eventId: v.string() })),
    sValidator('query', v.partial(v.object({ calendarId: v.string() }))),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', v.object({ connectionId: v.string(), eventId: v.string() })),
    sValidator('query', v.partial(v.object({ calendarId: v.string() }))),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    sValidator('param', v.object({ connectionId: v.string() })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        timeZone: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', v.object({ calendar: v.literal('google'), eventUid: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator(
      'param',
      v.object({ calendar: v.picklist(['google', 'office365', 'apple']), eventUid: v.string() }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', v.object({ calendar: v.literal('google'), eventUid: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator('param', v.object({ calendar: v.literal('google'), eventUid: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator('param', v.object({ calendar: v.literal('google'), eventUid: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events',
    sValidator('param', v.object({ calendar: v.picklist(['google', 'office365', 'apple']) })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-01'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-31'] })),
        timeZone: v.optional(v.string()),
        calendarId: v.optional(v.string(), 'primary'),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/events',
    sValidator('param', v.object({ calendar: v.picklist(['google', 'office365', 'apple']) })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    sValidator('param', v.object({ calendar: v.picklist(['google', 'office365', 'apple']) })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        timeZone: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/ics-feed/save',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateIcsFeedInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/ics-feed/check',
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/busy-times',
    sValidator(
      'query',
      v.object({
        loggedInUsersTz: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
        ),
        timeZone: v.optional(v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] }))),
        dateFrom: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-10-01'] }))),
        dateTo: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-10-31'] }))),
        credentialId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        externalId: v.string(),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/calendars', sValidator('header', v.object({ authorization: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/calendars/:calendar/connect',
    sValidator('param', v.object({ calendar: v.picklist(['office365', 'google']) })),
    sValidator(
      'query',
      v.object({
        isDryRun: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        redir: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/save',
    sValidator('param', v.object({ calendar: v.picklist(['office365', 'google']) })),
    sValidator('query', v.object({ state: v.string(), code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    sValidator('param', v.object({ calendar: v.literal('apple') })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateCalendarCredentialsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/check',
    sValidator('param', v.object({ calendar: v.picklist(['apple', 'google', 'office365']) })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    sValidator('param', v.object({ calendar: v.picklist(['apple', 'google', 'office365']) })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', DeleteCalendarCredentialsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/connect',
    sValidator('param', v.object({ app: v.literal('google-meet') })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    sValidator('param', v.object({ app: v.picklist(['zoom', 'msteams']) })),
    sValidator('query', v.object({ returnTo: v.string(), onErrorReturnTo: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    sValidator('param', v.object({ app: v.picklist(['zoom', 'msteams']) })),
    sValidator('query', v.object({ state: v.string(), code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/conferencing', sValidator('header', v.object({ authorization: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/conferencing/:app/default',
    sValidator(
      'param',
      v.object({ app: v.picklist(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/default',
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    sValidator('param', v.object({ app: v.picklist(['google-meet', 'zoom', 'msteams']) })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
          emails: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['?emails=email1@example.com,email2@example.com'] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    sValidator('json', CreateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      v.object({
        clientId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      v.object({
        clientId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      v.object({
        clientId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    sValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        clientId: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    sValidator('json', RefreshTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator(
      'query',
      v.object({
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '250',
          ),
          v.metadata({ examples: [25], default: 250 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string(), clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string(), clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string(), clientId: v.string() })),
    sValidator('header', v.object({ 'x-cal-secret-key': v.string() })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients',
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    sValidator('param', v.object({ clientId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/destination-calendars',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', DestinationCalendarsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types',
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          eventSlug: v.string(),
          usernames: v.string(),
          orgSlug: v.string(),
          orgId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          sortCreatedAt: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-06-14'),
        authorization: v.optional(v.string()),
        'x-cal-secret-key': v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types',
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-06-14'),
        authorization: v.string(),
      }),
    ),
    sValidator('json', CreateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId',
    sValidator('param', v.object({ eventTypeId: v.string() })),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-06-14'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-06-14'),
        authorization: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-06-14'),
        authorization: v.string(),
      }),
    ),
    sValidator('json', UpdateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '250',
          ),
          v.metadata({ examples: [25], default: 250 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({
        webhookId: v.string(),
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({
        webhookId: v.string(),
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({
        webhookId: v.string(),
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreatePrivateLinkInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        linkId: v.string(),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      v.object({
        eventTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        linkId: v.string(),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdatePrivateLinkBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/me', sValidator('header', v.object({ authorization: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/me',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    sValidator('param', v.object({ clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/auth/oauth2/token',
    sValidator(
      'json',
      v.union([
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
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'cal-api-version': v.optional(v.string(), '2024-06-11'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'cal-api-version': v.optional(v.string(), '2024-06-11'),
      }),
    ),
    sValidator('json', CreateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/default',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'cal-api-version': v.optional(v.string(), '2024-06-11'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      v.object({
        scheduleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'cal-api-version': v.optional(v.string(), '2024-06-11'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      v.object({
        scheduleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'cal-api-version': v.optional(v.string(), '2024-06-11'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/schedules/:scheduleId',
    sValidator('param', v.object({ scheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'cal-api-version': v.optional(v.string(), '2024-06-11'),
      }),
    ),
    sValidator('json', UpdateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/selected-calendars',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', SelectedCalendarsInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/selected-calendars',
    sValidator(
      'query',
      v.object({
        integration: v.string(),
        externalId: v.string(),
        credentialId: v.string(),
        delegationCredentialId: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots',
    sValidator(
      'query',
      v.object({
        bookingUidToReschedule: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['abc123def456'] })),
        ),
        start: v.pipe(v.string(), v.metadata({ examples: ['2050-09-05'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2050-09-06'] })),
        organizationSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['org-slug'] }))),
        teamSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['team-slug'] }))),
        username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bob'] }))),
        eventTypeSlug: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['event-type-slug'] })),
        ),
        eventTypeId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100'] }),
          ),
        ),
        usernames: v.optional(v.pipe(v.string(), v.metadata({ examples: ['alice,bob'] }))),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: ['range'] }))),
        duration: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['60'] }),
          ),
        ),
        timeZone: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Europe/Rome'] }))),
      }),
    ),
    sValidator('header', v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/slots/reservations',
    sValidator(
      'header',
      v.object({
        'cal-api-version': v.optional(v.string(), '2024-09-04'),
        authorization: v.optional(v.string()),
        'x-cal-client-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots/reservations/:uid',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/slots/reservations/:uid',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/slots/reservations/:uid',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('header', v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') })),
    sValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/connect',
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/save',
    sValidator('query', v.object({ state: v.string(), code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/stripe/check', sValidator('header', v.object({ authorization: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', RequestEmailVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', RequestPhoneVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', VerifyEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', VerifyPhoneInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails',
    sValidator(
      'query',
      v.object({
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '250',
          ),
          v.metadata({ examples: [25], default: 250 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones',
    sValidator(
      'query',
      v.object({
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '250',
          ),
          v.metadata({ examples: [25], default: 250 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      v.object({
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '250',
          ),
          v.metadata({ examples: [25], default: 250 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
