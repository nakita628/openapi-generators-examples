import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', RefreshApiKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings',
    sValidator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed'").array(),
        ),
        'attendeeEmail?': 'string',
        'attendeeName?': 'string',
        'bookingUid?': 'string',
        'eventTypeIds?': 'string',
        'eventTypeId?': 'string',
        'teamsIds?': 'string',
        'teamId?': 'string',
        'afterStart?': 'string',
        'beforeEnd?': 'string',
        'afterCreatedAt?': 'string',
        'beforeCreatedAt?': 'string',
        'afterUpdatedAt?': 'string',
        'beforeUpdatedAt?': 'string',
        'sortStart?': "'asc' | 'desc'",
        'sortEnd?': "'asc' | 'desc'",
        'sortCreated?': "'asc' | 'desc'",
        'sortUpdatedAt?': "'asc' | 'desc'",
        'take?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'skip?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-secret-key?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    sValidator(
      'json',
      type(CreateBookingInput20240813Schema).or(CreateRecurringBookingInput20240813Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    sValidator('param', type({ seatUid: 'string' })),
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-secret-key?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-secret-key?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/recordings',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/transcripts',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reschedule',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-secret-key?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    sValidator(
      'json',
      type(RescheduleBookingInput20240813Schema).or(RescheduleSeatedBookingInput20240813Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/cancel',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-secret-key?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    sValidator(
      'json',
      type(CancelBookingInput20240813Schema).or(CancelSeatedBookingInput20240813Schema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', MarkAbsentBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign/:userId',
    sValidator(
      'param',
      type({
        bookingUid: 'string',
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', ReassignToUserBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/decline',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', DeclineBookingInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/references',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator(
      'query',
      type({
        'type?':
          "'google_calendar' | 'office365_calendar' | 'daily_video' | 'google_video' | 'office365_video' | 'zoom_video'",
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/conferencing-sessions',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/bookings/:bookingUid/location',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', UpdateBookingLocationInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', AddAttendeeInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      type({
        bookingUid: 'string',
        attendeeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    sValidator(
      'param',
      type({
        bookingUid: 'string',
        attendeeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    sValidator('param', type({ bookingUid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', AddGuestsInput20240813Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator(
      'query',
      type({ from: 'string', to: 'string', 'timeZone?': 'string', 'calendarId?': 'string' }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('query', type({ 'calendarId?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', type({ connectionId: 'string', eventId: 'string' })),
    sValidator('query', type({ 'calendarId?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', type({ connectionId: 'string', eventId: 'string' })),
    sValidator('query', type({ 'calendarId?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    sValidator('param', type({ connectionId: 'string', eventId: 'string' })),
    sValidator('query', type({ 'calendarId?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('query', type({ from: 'string', to: 'string', 'timeZone?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', type({ calendar: "'google'", eventUid: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', type({ calendar: "'google' | 'office365' | 'apple'", eventUid: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    sValidator('param', type({ calendar: "'google'", eventUid: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator('param', type({ calendar: "'google'", eventUid: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    sValidator('param', type({ calendar: "'google'", eventUid: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events',
    sValidator('param', type({ calendar: "'google' | 'office365' | 'apple'" })),
    sValidator(
      'query',
      type({ from: 'string', to: 'string', 'timeZone?': 'string', 'calendarId?': 'string' }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/events',
    sValidator('param', type({ calendar: "'google' | 'office365' | 'apple'" })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateUnifiedCalendarEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    sValidator('param', type({ calendar: "'google' | 'office365' | 'apple'" })),
    sValidator('query', type({ from: 'string', to: 'string', 'timeZone?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/ics-feed/save',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateIcsFeedInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/ics-feed/check',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/busy-times',
    sValidator(
      'query',
      type({
        'loggedInUsersTz?': 'string',
        'timeZone?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
        credentialId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        externalId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/calendars', sValidator('header', type({ authorization: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/calendars/:calendar/connect',
    sValidator('param', type({ calendar: "'office365' | 'google'" })),
    sValidator(
      'query',
      type({
        isDryRun: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'redir?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/save',
    sValidator('param', type({ calendar: "'office365' | 'google'" })),
    sValidator('query', type({ state: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    sValidator('param', type({ calendar: "'apple'" })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateCalendarCredentialsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/check',
    sValidator('param', type({ calendar: "'apple' | 'google' | 'office365'" })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    sValidator('param', type({ calendar: "'apple' | 'google' | 'office365'" })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', DeleteCalendarCredentialsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/connect',
    sValidator('param', type({ app: "'google-meet'" })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    sValidator('param', type({ app: "'zoom' | 'msteams'" })),
    sValidator('query', type({ returnTo: 'string', onErrorReturnTo: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    sValidator('param', type({ app: "'zoom' | 'msteams'" })),
    sValidator('query', type({ state: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/conferencing', sValidator('header', type({ authorization: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/conferencing/:app/default',
    sValidator('param', type({ app: "'google-meet' | 'zoom' | 'msteams' | 'daily-video'" })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/default',
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    sValidator('param', type({ app: "'google-meet' | 'zoom' | 'msteams'" })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', type({ clientId: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'emails?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    sValidator('json', CreateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      type({
        clientId: 'string',
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      type({
        clientId: 'string',
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    sValidator(
      'param',
      type({
        clientId: 'string',
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    sValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    sValidator(
      'param',
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        clientId: 'string',
      }),
    ),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    sValidator('json', RefreshTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', type({ clientId: 'string' })),
    sValidator(
      'query',
      type({
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 250'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
      }),
    ),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string', clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string', clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string', clientId: 'string' })),
    sValidator('header', type({ 'x-cal-secret-key': 'string' })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/oauth-clients', sValidator('header', type({ authorization: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/oauth-clients',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    sValidator('param', type({ clientId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateOAuthClientInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/destination-calendars',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', DestinationCalendarsInputBodyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types',
    sValidator(
      'query',
      type({
        'username?': 'string',
        'eventSlug?': 'string',
        'usernames?': 'string',
        'orgSlug?': 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortCreatedAt?': "'asc' | 'desc'",
      }),
    ),
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-secret-key?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types',
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', CreateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId',
    sValidator('param', type({ eventTypeId: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string', authorization: 'string' })),
    sValidator('json', UpdateEventTypeInput20240614Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 250'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      type({
        webhookId: 'string',
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      type({
        webhookId: 'string',
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    sValidator(
      'param',
      type({
        webhookId: 'string',
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreatePrivateLinkInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        linkId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    sValidator(
      'param',
      type({
        eventTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        linkId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdatePrivateLinkBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/me', sValidator('header', type({ authorization: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/me',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateManagedUserInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    sValidator('param', type({ clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/auth/oauth2/token',
    sValidator(
      'json',
      type(
        type(type(OAuth2ExchangeConfidentialInputSchema).or(OAuth2ExchangePublicInputSchema)).or(
          OAuth2RefreshConfidentialInputSchema,
        ),
      ).or(OAuth2RefreshPublicInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules',
    sValidator('header', type({ authorization: 'string', 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules',
    sValidator('header', type({ authorization: 'string', 'cal-api-version': 'string' })),
    sValidator('json', CreateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/default',
    sValidator('header', type({ authorization: 'string', 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      type({
        scheduleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      type({
        scheduleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/schedules/:scheduleId',
    sValidator('param', type({ scheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'cal-api-version': 'string' })),
    sValidator('json', UpdateScheduleInput20240611Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/selected-calendars',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', SelectedCalendarsInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/selected-calendars',
    sValidator(
      'query',
      type({
        integration: 'string',
        externalId: 'string',
        credentialId: 'string',
        'delegationCredentialId?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots',
    sValidator(
      'query',
      type({
        'bookingUidToReschedule?': 'string',
        start: 'string',
        end: 'string',
        'organizationSlug?': 'string',
        'teamSlug?': 'string',
        'username?': 'string',
        'eventTypeSlug?': 'string',
        'eventTypeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'usernames?': 'string',
        'format?': 'string',
        'duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeZone?': 'string',
      }),
    ),
    sValidator('header', type({ 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/slots/reservations',
    sValidator(
      'header',
      type({
        'cal-api-version': 'string',
        'authorization?': 'string',
        'x-cal-client-id?': 'string',
      }),
    ),
    sValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots/reservations/:uid',
    sValidator('param', type({ uid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/slots/reservations/:uid',
    sValidator('param', type({ uid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/slots/reservations/:uid',
    sValidator('param', type({ uid: 'string' })),
    sValidator('header', type({ 'cal-api-version': 'string' })),
    sValidator('json', ReserveSlotInput20240904Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/stripe/connect', sValidator('header', type({ authorization: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/stripe/save', sValidator('query', type({ state: 'string', code: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/stripe/check', sValidator('header', type({ authorization: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', RequestEmailVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', RequestPhoneVerificationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', VerifyEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', VerifyPhoneInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails',
    sValidator(
      'query',
      type({
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 250'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones',
    sValidator(
      'query',
      type({
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 250'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      type({
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 250'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
      }),
    ),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', UpdateWebhookInputDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
