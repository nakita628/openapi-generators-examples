import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', RefreshApiKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings',
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'])),
          )
          .meta({ examples: ['?status=upcoming,past'] })
          .exactOptional(),
        attendeeEmail: z
          .string()
          .meta({ examples: ['example@domain.com'] })
          .exactOptional(),
        attendeeName: z
          .string()
          .meta({ examples: ['John Doe'] })
          .exactOptional(),
        bookingUid: z
          .string()
          .meta({ examples: ['2NtaeaVcKfpmSZ4CthFdfk'] })
          .exactOptional(),
        eventTypeIds: z
          .string()
          .meta({ examples: ['?eventTypeIds=100,200'] })
          .exactOptional(),
        eventTypeId: z
          .string()
          .meta({ examples: ['?eventTypeId=100'] })
          .exactOptional(),
        teamsIds: z
          .string()
          .meta({ examples: ['?teamIds=50,60'] })
          .exactOptional(),
        teamId: z
          .string()
          .meta({ examples: ['?teamId=50'] })
          .exactOptional(),
        afterStart: z
          .string()
          .meta({ examples: ['?afterStart=2025-03-07T10:00:00.000Z'] })
          .exactOptional(),
        beforeEnd: z
          .string()
          .meta({ examples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] })
          .exactOptional(),
        afterCreatedAt: z
          .string()
          .meta({ examples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'] })
          .exactOptional(),
        beforeCreatedAt: z
          .string()
          .meta({ examples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'] })
          .exactOptional(),
        afterUpdatedAt: z
          .string()
          .meta({ examples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'] })
          .exactOptional(),
        beforeUpdatedAt: z
          .string()
          .meta({ examples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'] })
          .exactOptional(),
        sortStart: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortStart=asc OR ?sortStart=desc'] })
          .exactOptional(),
        sortEnd: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortEnd=asc OR ?sortEnd=desc'] })
          .exactOptional(),
        sortCreated: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortCreated=asc OR ?sortCreated=desc'] })
          .exactOptional(),
        sortUpdatedAt: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortUpdated=asc OR ?sortUpdated=desc'] })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-08-13'),
        authorization: z.string().exactOptional(),
        'x-cal-secret-key': z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    sValidator('param', z.object({ seatUid: z.string() })),
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-08-13'),
        authorization: z.string().exactOptional(),
        'x-cal-secret-key': z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-08-13'),
        authorization: z.string().exactOptional(),
        'x-cal-secret-key': z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/recordings',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/transcripts',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reschedule',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-08-13'),
        authorization: z.string().exactOptional(),
        'x-cal-secret-key': z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([RescheduleBookingInput20240813Schema, RescheduleSeatedBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/cancel',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-08-13'),
        authorization: z.string().exactOptional(),
        'x-cal-secret-key': z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    sValidator('json', MarkAbsentBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign/:userId',
    sValidator(
      'param',
      z.object({
        bookingUid: z.string(),
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    sValidator('json', ReassignToUserBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/decline',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    sValidator('json', DeclineBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/references',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z
          .enum([
            'google_calendar',
            'office365_calendar',
            'daily_video',
            'google_video',
            'office365_video',
            'zoom_video',
          ])
          .meta({ examples: ['google_calendar'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/conferencing-sessions',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-08-13'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/bookings/:bookingUid/location',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string(), authorization: z.string() })),
    sValidator('json', UpdateBookingLocationInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string(), authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string(), authorization: z.string() })),
    sValidator('json', AddAttendeeInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      z.object({
        bookingUid: z.string(),
        attendeeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'cal-api-version': z.string(), authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      z.object({
        bookingUid: z.string(),
        attendeeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'cal-api-version': z.string(), authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    sValidator('param', z.object({ bookingUid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string(), authorization: z.string() })),
    sValidator('json', AddGuestsInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections',
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.string().meta({ examples: ['2026-03-01'] }),
        to: z.string().meta({ examples: ['2026-03-31'] }),
        timeZone: z.string().exactOptional(),
        calendarId: z.string().default('primary').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator('query', z.object({ calendarId: z.string().exactOptional() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', z.object({ connectionId: z.string(), eventId: z.string() })),
    sValidator('query', z.object({ calendarId: z.string().exactOptional() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', z.object({ connectionId: z.string(), eventId: z.string() })),
    sValidator('query', z.object({ calendarId: z.string().exactOptional() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', z.object({ connectionId: z.string(), eventId: z.string() })),
    sValidator('query', z.object({ calendarId: z.string().exactOptional() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.string().meta({ examples: ['2026-03-10'] }),
        to: z.string().meta({ examples: ['2026-03-10'] }),
        timeZone: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', z.object({ calendar: z.literal('google'), eventUid: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator(
      'param',
      z.object({ calendar: z.enum(['google', 'office365', 'apple']), eventUid: z.string() }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', z.object({ calendar: z.literal('google'), eventUid: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator('param', z.object({ calendar: z.literal('google'), eventUid: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator('param', z.object({ calendar: z.literal('google'), eventUid: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events',
    sValidator('param', z.object({ calendar: z.enum(['google', 'office365', 'apple']) })),
    sValidator(
      'query',
      z.object({
        from: z.string().meta({ examples: ['2026-03-01'] }),
        to: z.string().meta({ examples: ['2026-03-31'] }),
        timeZone: z.string().exactOptional(),
        calendarId: z.string().default('primary').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/events',
    sValidator('param', z.object({ calendar: z.enum(['google', 'office365', 'apple']) })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    sValidator('param', z.object({ calendar: z.enum(['google', 'office365', 'apple']) })),
    sValidator(
      'query',
      z.object({
        from: z.string().meta({ examples: ['2026-03-10'] }),
        to: z.string().meta({ examples: ['2026-03-10'] }),
        timeZone: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/ics-feed/save',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateIcsFeedInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/ics-feed/check',
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/busy-times',
    sValidator(
      'query',
      z.object({
        loggedInUsersTz: z
          .string()
          .meta({ examples: ['America/New_York'] })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ examples: ['America/New_York'] })
          .exactOptional(),
        dateFrom: z
          .string()
          .meta({ examples: ['2023-10-01'] })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({ examples: ['2023-10-31'] })
          .exactOptional(),
        credentialId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        externalId: z.string(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/calendars', sValidator('header', z.object({ authorization: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/calendars/:calendar/connect',
    sValidator('param', z.object({ calendar: z.enum(['office365', 'google']) })),
    sValidator('query', z.object({ isDryRun: z.stringbool(), redir: z.string().exactOptional() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/save',
    sValidator('param', z.object({ calendar: z.enum(['office365', 'google']) })),
    sValidator('query', z.object({ state: z.string(), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    sValidator('param', z.object({ calendar: z.literal('apple') })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateCalendarCredentialsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/check',
    sValidator('param', z.object({ calendar: z.enum(['apple', 'google', 'office365']) })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    sValidator('param', z.object({ calendar: z.enum(['apple', 'google', 'office365']) })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', DeleteCalendarCredentialsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/connect',
    sValidator('param', z.object({ app: z.literal('google-meet') })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    sValidator('param', z.object({ app: z.enum(['zoom', 'msteams']) })),
    sValidator('query', z.object({ returnTo: z.string(), onErrorReturnTo: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    sValidator('param', z.object({ app: z.enum(['zoom', 'msteams']) })),
    sValidator('query', z.object({ state: z.string(), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/conferencing', sValidator('header', z.object({ authorization: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/conferencing/:app/default',
    sValidator(
      'param',
      z.object({ app: z.enum(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/default',
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    sValidator('param', z.object({ app: z.enum(['google-meet', 'zoom', 'msteams']) })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['?emails=email1@example.com,email2@example.com'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    sValidator('json', CreateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      z.object({
        clientId: z.string(),
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      z.object({
        clientId: z.string(),
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      z.object({
        clientId: z.string(),
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    sValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    sValidator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        clientId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    sValidator('json', RefreshTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(250),
          )
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string(), clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string(), clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string(), clientId: z.string() })),
    sValidator('header', z.object({ 'x-cal-secret-key': z.string() })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients',
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    sValidator('param', z.object({ clientId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/destination-calendars',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', DestinationCalendarsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types',
    sValidator(
      'query',
      z.object({
        username: z.string().exactOptional(),
        eventSlug: z.string().exactOptional(),
        usernames: z.string().exactOptional(),
        orgSlug: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sortCreatedAt: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-06-14'),
        authorization: z.string().exactOptional(),
        'x-cal-secret-key': z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types',
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-06-14'), authorization: z.string() }),
    ),
    sValidator('json', CreateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId',
    sValidator('param', z.object({ eventTypeId: z.string() })),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-06-14'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-06-14'), authorization: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'cal-api-version': z.string().default('2024-06-14'), authorization: z.string() }),
    ),
    sValidator('json', UpdateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(250),
          )
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({
        webhookId: z.string(),
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({
        webhookId: z.string(),
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({
        webhookId: z.string(),
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreatePrivateLinkInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        linkId: z.string(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      z.object({
        eventTypeId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        linkId: z.string(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdatePrivateLinkBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/me', sValidator('header', z.object({ authorization: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/me',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    sValidator('param', z.object({ clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/auth/oauth2/token',
    sValidator(
      'json',
      z.xor([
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
      z.object({ authorization: z.string(), 'cal-api-version': z.string().default('2024-06-11') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules',
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'cal-api-version': z.string().default('2024-06-11') }),
    ),
    sValidator('json', CreateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/default',
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'cal-api-version': z.string().default('2024-06-11') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      z.object({
        scheduleId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'cal-api-version': z.string().default('2024-06-11') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      z.object({
        scheduleId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'cal-api-version': z.string().default('2024-06-11') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/schedules/:scheduleId',
    sValidator('param', z.object({ scheduleId: z.string() })),
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'cal-api-version': z.string().default('2024-06-11') }),
    ),
    sValidator('json', UpdateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/selected-calendars',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', SelectedCalendarsInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/selected-calendars',
    sValidator(
      'query',
      z.object({
        integration: z.string(),
        externalId: z.string(),
        credentialId: z.string(),
        delegationCredentialId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots',
    sValidator(
      'query',
      z.object({
        bookingUidToReschedule: z
          .string()
          .meta({ examples: ['abc123def456'] })
          .exactOptional(),
        start: z.string().meta({ examples: ['2050-09-05'] }),
        end: z.string().meta({ examples: ['2050-09-06'] }),
        organizationSlug: z
          .string()
          .meta({ examples: ['org-slug'] })
          .exactOptional(),
        teamSlug: z
          .string()
          .meta({ examples: ['team-slug'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['bob'] })
          .exactOptional(),
        eventTypeSlug: z
          .string()
          .meta({ examples: ['event-type-slug'] })
          .exactOptional(),
        eventTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['100'] })
          .exactOptional(),
        usernames: z
          .string()
          .meta({ examples: ['alice,bob'] })
          .exactOptional(),
        format: z
          .string()
          .meta({ examples: ['range'] })
          .exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['60'] })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ examples: ['Europe/Rome'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'cal-api-version': z.string().default('2024-09-04') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/slots/reservations',
    sValidator(
      'header',
      z.object({
        'cal-api-version': z.string().default('2024-09-04'),
        authorization: z.string().exactOptional(),
        'x-cal-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots/reservations/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string().default('2024-09-04') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/slots/reservations/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string().default('2024-09-04') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/slots/reservations/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('header', z.object({ 'cal-api-version': z.string().default('2024-09-04') })),
    sValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/connect',
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/save',
    sValidator('query', z.object({ state: z.string(), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/stripe/check', sValidator('header', z.object({ authorization: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', RequestEmailVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', RequestPhoneVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', VerifyEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', VerifyPhoneInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails',
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(250),
          )
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones',
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(250),
          )
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(250),
          )
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
