import { t, type UnwrapSchema } from 'elysia'
import {
  CancelBookingInput20240813Schema,
  CancelSeatedBookingInput20240813Schema,
  CreateBookingInput20240813Schema,
  CreateRecurringBookingInput20240813Schema,
  OAuth2ExchangeConfidentialInputSchema,
  OAuth2ExchangePublicInputSchema,
  OAuth2RefreshConfidentialInputSchema,
  OAuth2RefreshPublicInputSchema,
  RescheduleBookingInput20240813Schema,
  RescheduleSeatedBookingInput20240813Schema,
} from '../../components/schemas'

export const V2Model = {
  ApiKeysController_refreshHeaders: t.Object({ authorization: t.String() }),
  BookingsController_2024_08_13_getBookingsQuery: t.Object({
    status: t.Optional(
      t.Array(
        t.UnionEnum(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'], {
          default: undefined,
        }),
        { example: '?status=upcoming,past' },
      ),
    ),
    attendeeEmail: t.Optional(t.String({ example: 'example@domain.com' })),
    attendeeName: t.Optional(t.String({ example: 'John Doe' })),
    bookingUid: t.Optional(t.String({ example: '2NtaeaVcKfpmSZ4CthFdfk' })),
    eventTypeIds: t.Optional(t.String({ example: '?eventTypeIds=100,200' })),
    eventTypeId: t.Optional(t.String({ example: '?eventTypeId=100' })),
    teamsIds: t.Optional(t.String({ example: '?teamIds=50,60' })),
    teamId: t.Optional(t.String({ example: '?teamId=50' })),
    afterStart: t.Optional(t.String({ example: '?afterStart=2025-03-07T10:00:00.000Z' })),
    beforeEnd: t.Optional(t.String({ example: '?beforeEnd=2025-03-07T11:00:00.000Z' })),
    afterCreatedAt: t.Optional(t.String({ example: '?afterCreatedAt=2025-03-07T10:00:00.000Z' })),
    beforeCreatedAt: t.Optional(t.String({ example: '?beforeCreatedAt=2025-03-14T11:00:00.000Z' })),
    afterUpdatedAt: t.Optional(t.String({ example: '?afterUpdatedAt=2025-03-07T10:00:00.000Z' })),
    beforeUpdatedAt: t.Optional(t.String({ example: '?beforeUpdatedAt=2025-03-14T11:00:00.000Z' })),
    sortStart: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        example: '?sortStart=asc OR ?sortStart=desc',
        default: undefined,
      }),
    ),
    sortEnd: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        example: '?sortEnd=asc OR ?sortEnd=desc',
        default: undefined,
      }),
    ),
    sortCreated: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        example: '?sortCreated=asc OR ?sortCreated=desc',
        default: undefined,
      }),
    ),
    sortUpdatedAt: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        example: '?sortUpdated=asc OR ?sortUpdated=desc',
        default: undefined,
      }),
    ),
    take: t.Optional(t.Number({ example: 10, default: 100 })),
    skip: t.Optional(t.Number({ example: 0, default: 0 })),
  }),
  BookingsController_2024_08_13_getBookingsHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_createBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.Optional(t.String()),
    'x-cal-secret-key': t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  BookingsController_2024_08_13_createBookingBody: t.Union([
    CreateBookingInput20240813Schema,
    CreateRecurringBookingInput20240813Schema,
  ]),
  BookingsController_2024_08_13_getBookingBySeatUidParams: t.Object({ seatUid: t.String() }),
  BookingsController_2024_08_13_getBookingBySeatUidHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.Optional(t.String()),
    'x-cal-secret-key': t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  BookingsController_2024_08_13_getBookingParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_getBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.Optional(t.String()),
    'x-cal-secret-key': t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  BookingsController_2024_08_13_getBookingRecordingsParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_getBookingRecordingsHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_getBookingTranscriptsParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_getBookingTranscriptsHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_rescheduleBookingParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_rescheduleBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.Optional(t.String()),
    'x-cal-secret-key': t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  BookingsController_2024_08_13_rescheduleBookingBody: t.Union([
    RescheduleBookingInput20240813Schema,
    RescheduleSeatedBookingInput20240813Schema,
  ]),
  BookingsController_2024_08_13_cancelBookingParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_cancelBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.Optional(t.String()),
    'x-cal-secret-key': t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  BookingsController_2024_08_13_cancelBookingBody: t.Union([
    CancelBookingInput20240813Schema,
    CancelSeatedBookingInput20240813Schema,
  ]),
  BookingsController_2024_08_13_markNoShowParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_markNoShowHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_reassignBookingParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_reassignBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_reassignBookingToUserParams: t.Object({
    bookingUid: t.String(),
    userId: t.Number(),
  }),
  BookingsController_2024_08_13_reassignBookingToUserHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_confirmBookingParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_confirmBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_declineBookingParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_declineBookingHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_getCalendarLinksParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_getCalendarLinksHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_getBookingReferencesParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_getBookingReferencesQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
          'google_calendar',
          'office365_calendar',
          'daily_video',
          'google_video',
          'office365_video',
          'zoom_video',
        ],
        { example: 'google_calendar', default: undefined },
      ),
    ),
  }),
  BookingsController_2024_08_13_getBookingReferencesHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingsController_2024_08_13_getVideoSessionsParams: t.Object({ bookingUid: t.String() }),
  BookingsController_2024_08_13_getVideoSessionsHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-08-13' }),
    authorization: t.String(),
  }),
  BookingLocationController_2024_08_13_updateBookingLocationParams: t.Object({
    bookingUid: t.String(),
  }),
  BookingLocationController_2024_08_13_updateBookingLocationHeaders: t.Object({
    'cal-api-version': t.String(),
    authorization: t.String(),
  }),
  BookingAttendeesController_2024_08_13_getBookingAttendeesParams: t.Object({
    bookingUid: t.String(),
  }),
  BookingAttendeesController_2024_08_13_getBookingAttendeesHeaders: t.Object({
    'cal-api-version': t.String(),
    authorization: t.String(),
  }),
  BookingAttendeesController_2024_08_13_addAttendeeParams: t.Object({ bookingUid: t.String() }),
  BookingAttendeesController_2024_08_13_addAttendeeHeaders: t.Object({
    'cal-api-version': t.String(),
    authorization: t.String(),
  }),
  BookingAttendeesController_2024_08_13_getBookingAttendeeParams: t.Object({
    bookingUid: t.String(),
    attendeeId: t.Number(),
  }),
  BookingAttendeesController_2024_08_13_getBookingAttendeeHeaders: t.Object({
    'cal-api-version': t.String(),
    authorization: t.String(),
  }),
  BookingAttendeesController_2024_08_13_removeAttendeeParams: t.Object({
    bookingUid: t.String(),
    attendeeId: t.Number(),
  }),
  BookingAttendeesController_2024_08_13_removeAttendeeHeaders: t.Object({
    'cal-api-version': t.String(),
    authorization: t.String(),
  }),
  BookingGuestsController_2024_08_13_addGuestsParams: t.Object({ bookingUid: t.String() }),
  BookingGuestsController_2024_08_13_addGuestsHeaders: t.Object({
    'cal-api-version': t.String(),
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_listConnectionsHeaders: t.Object({ authorization: t.String() }),
  CalUnifiedCalendarsController_listConnectionEventsParams: t.Object({ connectionId: t.String() }),
  CalUnifiedCalendarsController_listConnectionEventsQuery: t.Object({
    from: t.String({ example: '2026-03-01' }),
    to: t.String({ example: '2026-03-31' }),
    timeZone: t.Optional(t.String()),
    calendarId: t.Optional(t.String({ default: 'primary' })),
  }),
  CalUnifiedCalendarsController_listConnectionEventsHeaders: t.Object({
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_createConnectionEventParams: t.Object({ connectionId: t.String() }),
  CalUnifiedCalendarsController_createConnectionEventQuery: t.Object({
    calendarId: t.Optional(t.String()),
  }),
  CalUnifiedCalendarsController_createConnectionEventHeaders: t.Object({
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_getConnectionEventParams: t.Object({
    connectionId: t.String(),
    eventId: t.String(),
  }),
  CalUnifiedCalendarsController_getConnectionEventQuery: t.Object({
    calendarId: t.Optional(t.String()),
  }),
  CalUnifiedCalendarsController_getConnectionEventHeaders: t.Object({ authorization: t.String() }),
  CalUnifiedCalendarsController_deleteConnectionEventParams: t.Object({
    connectionId: t.String(),
    eventId: t.String(),
  }),
  CalUnifiedCalendarsController_deleteConnectionEventQuery: t.Object({
    calendarId: t.Optional(t.String()),
  }),
  CalUnifiedCalendarsController_deleteConnectionEventHeaders: t.Object({
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_updateConnectionEventParams: t.Object({
    connectionId: t.String(),
    eventId: t.String(),
  }),
  CalUnifiedCalendarsController_updateConnectionEventQuery: t.Object({
    calendarId: t.Optional(t.String()),
  }),
  CalUnifiedCalendarsController_updateConnectionEventHeaders: t.Object({
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_getConnectionFreeBusyParams: t.Object({ connectionId: t.String() }),
  CalUnifiedCalendarsController_getConnectionFreeBusyQuery: t.Object({
    from: t.String({ example: '2026-03-10' }),
    to: t.String({ example: '2026-03-10' }),
    timeZone: t.Optional(t.String()),
  }),
  CalUnifiedCalendarsController_getConnectionFreeBusyHeaders: t.Object({
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_getCalendarEventDetailsParams: t.Object({
    calendar: t.Literal('google'),
    eventUid: t.String(),
  }),
  CalUnifiedCalendarsController_getCalendarEventDetailsHeaders: t.Object({
    authorization: t.String(),
  }),
  CalUnifiedCalendarsController_deleteCalendarEventParams: t.Object({
    calendar: t.UnionEnum(['google', 'office365', 'apple'], { default: undefined }),
    eventUid: t.String(),
  }),
  CalUnifiedCalendarsController_deleteCalendarEventHeaders: t.Object({ authorization: t.String() }),
  CalUnifiedCalendarsController_updateCalendarEventParams: t.Object({
    calendar: t.Literal('google'),
    eventUid: t.String(),
  }),
  CalUnifiedCalendarsController_updateCalendarEventHeaders: t.Object({ authorization: t.String() }),
  CalUnifiedCalendarsController_listCalendarEventsParams: t.Object({
    calendar: t.UnionEnum(['google', 'office365', 'apple'], { default: undefined }),
  }),
  CalUnifiedCalendarsController_listCalendarEventsQuery: t.Object({
    from: t.String({ example: '2026-03-01' }),
    to: t.String({ example: '2026-03-31' }),
    timeZone: t.Optional(t.String()),
    calendarId: t.Optional(t.String({ default: 'primary' })),
  }),
  CalUnifiedCalendarsController_listCalendarEventsHeaders: t.Object({ authorization: t.String() }),
  CalUnifiedCalendarsController_createCalendarEventParams: t.Object({
    calendar: t.UnionEnum(['google', 'office365', 'apple'], { default: undefined }),
  }),
  CalUnifiedCalendarsController_createCalendarEventHeaders: t.Object({ authorization: t.String() }),
  CalUnifiedCalendarsController_getFreeBusyParams: t.Object({
    calendar: t.UnionEnum(['google', 'office365', 'apple'], { default: undefined }),
  }),
  CalUnifiedCalendarsController_getFreeBusyQuery: t.Object({
    from: t.String({ example: '2026-03-10' }),
    to: t.String({ example: '2026-03-10' }),
    timeZone: t.Optional(t.String()),
  }),
  CalUnifiedCalendarsController_getFreeBusyHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_createIcsFeedHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_checkIcsFeedHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_checkIcsFeedResponse200: t.Object({}),
  CalendarsController_getBusyTimesQuery: t.Object({
    loggedInUsersTz: t.Optional(t.String({ example: 'America/New_York' })),
    timeZone: t.Optional(t.String({ example: 'America/New_York' })),
    dateFrom: t.Optional(t.String({ example: '2023-10-01' })),
    dateTo: t.Optional(t.String({ example: '2023-10-31' })),
    credentialId: t.Number(),
    externalId: t.String(),
  }),
  CalendarsController_getBusyTimesHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_getCalendarsHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_redirectParams: t.Object({
    calendar: t.UnionEnum(['office365', 'google'], { default: undefined }),
  }),
  CalendarsController_redirectQuery: t.Object({
    isDryRun: t.Boolean(),
    redir: t.Optional(t.String()),
  }),
  CalendarsController_redirectHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_redirectResponse200: t.Object({}),
  CalendarsController_saveParams: t.Object({
    calendar: t.UnionEnum(['office365', 'google'], { default: undefined }),
  }),
  CalendarsController_saveQuery: t.Object({ state: t.String(), code: t.String() }),
  CalendarsController_syncCredentialsParams: t.Object({ calendar: t.Literal('apple') }),
  CalendarsController_syncCredentialsHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_checkParams: t.Object({
    calendar: t.UnionEnum(['apple', 'google', 'office365'], { default: undefined }),
  }),
  CalendarsController_checkHeaders: t.Object({ authorization: t.String() }),
  CalendarsController_checkResponse200: t.Object({}),
  CalendarsController_deleteCalendarCredentialsParams: t.Object({
    calendar: t.UnionEnum(['apple', 'google', 'office365'], { default: undefined }),
  }),
  CalendarsController_deleteCalendarCredentialsHeaders: t.Object({ authorization: t.String() }),
  ConferencingController_connectParams: t.Object({ app: t.Literal('google-meet') }),
  ConferencingController_connectHeaders: t.Object({ authorization: t.String() }),
  ConferencingController_redirectParams: t.Object({
    app: t.UnionEnum(['zoom', 'msteams'], { default: undefined }),
  }),
  ConferencingController_redirectQuery: t.Object({
    returnTo: t.String(),
    onErrorReturnTo: t.String(),
  }),
  ConferencingController_redirectHeaders: t.Object({ authorization: t.String() }),
  ConferencingController_saveParams: t.Object({
    app: t.UnionEnum(['zoom', 'msteams'], { default: undefined }),
  }),
  ConferencingController_saveQuery: t.Object({ state: t.String(), code: t.String() }),
  ConferencingController_listInstalledConferencingAppsHeaders: t.Object({
    authorization: t.String(),
  }),
  ConferencingController_defaultParams: t.Object({
    app: t.UnionEnum(['google-meet', 'zoom', 'msteams', 'daily-video'], { default: undefined }),
  }),
  ConferencingController_defaultHeaders: t.Object({ authorization: t.String() }),
  ConferencingController_getDefaultHeaders: t.Object({ authorization: t.String() }),
  ConferencingController_disconnectParams: t.Object({
    app: t.UnionEnum(['google-meet', 'zoom', 'msteams'], { default: undefined }),
  }),
  ConferencingController_disconnectHeaders: t.Object({ authorization: t.String() }),
  OAuthClientUsersController_getManagedUsersParams: t.Object({ clientId: t.String() }),
  OAuthClientUsersController_getManagedUsersQuery: t.Object({
    limit: t.Optional(t.Number({ example: 10 })),
    offset: t.Optional(t.Number({ example: 0 })),
    emails: t.Optional(
      t.Array(t.String(), { example: '?emails=email1@example.com,email2@example.com' }),
    ),
  }),
  OAuthClientUsersController_getManagedUsersHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthClientUsersController_createUserParams: t.Object({ clientId: t.String() }),
  OAuthClientUsersController_createUserHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthClientUsersController_getUserByIdParams: t.Object({
    clientId: t.String(),
    userId: t.Number(),
  }),
  OAuthClientUsersController_getUserByIdHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthClientUsersController_deleteUserParams: t.Object({
    clientId: t.String(),
    userId: t.Number(),
  }),
  OAuthClientUsersController_deleteUserHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthClientUsersController_updateUserParams: t.Object({
    clientId: t.String(),
    userId: t.Number(),
  }),
  OAuthClientUsersController_updateUserHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthClientUsersController_forceRefreshParams: t.Object({
    userId: t.Number(),
    clientId: t.String(),
  }),
  OAuthClientUsersController_forceRefreshHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthFlowController_refreshTokensParams: t.Object({ clientId: t.String() }),
  OAuthFlowController_refreshTokensHeaders: t.Object({ 'x-cal-secret-key': t.String() }),
  OAuthClientWebhooksController_getOAuthClientWebhooksParams: t.Object({ clientId: t.String() }),
  OAuthClientWebhooksController_getOAuthClientWebhooksQuery: t.Object({
    take: t.Optional(t.Number({ minimum: 1, maximum: 250, example: 25, default: 250 })),
    skip: t.Optional(t.Number({ minimum: 0, example: 0, default: 0 })),
  }),
  OAuthClientWebhooksController_getOAuthClientWebhooksHeaders: t.Object({
    'x-cal-secret-key': t.String(),
  }),
  OAuthClientWebhooksController_createOAuthClientWebhookParams: t.Object({ clientId: t.String() }),
  OAuthClientWebhooksController_createOAuthClientWebhookHeaders: t.Object({
    'x-cal-secret-key': t.String(),
  }),
  OAuthClientWebhooksController_deleteAllOAuthClientWebhooksParams: t.Object({
    clientId: t.String(),
  }),
  OAuthClientWebhooksController_deleteAllOAuthClientWebhooksHeaders: t.Object({
    'x-cal-secret-key': t.String(),
  }),
  OAuthClientWebhooksController_getOAuthClientWebhookParams: t.Object({
    webhookId: t.String(),
    clientId: t.String(),
  }),
  OAuthClientWebhooksController_getOAuthClientWebhookHeaders: t.Object({
    'x-cal-secret-key': t.String(),
  }),
  OAuthClientWebhooksController_deleteOAuthClientWebhookParams: t.Object({
    webhookId: t.String(),
    clientId: t.String(),
  }),
  OAuthClientWebhooksController_deleteOAuthClientWebhookHeaders: t.Object({
    'x-cal-secret-key': t.String(),
  }),
  OAuthClientWebhooksController_updateOAuthClientWebhookParams: t.Object({
    webhookId: t.String(),
    clientId: t.String(),
  }),
  OAuthClientWebhooksController_updateOAuthClientWebhookHeaders: t.Object({
    'x-cal-secret-key': t.String(),
  }),
  OAuthClientsController_getOAuthClientsHeaders: t.Object({ authorization: t.String() }),
  OAuthClientsController_createOAuthClientHeaders: t.Object({ authorization: t.String() }),
  OAuthClientsController_getOAuthClientByIdParams: t.Object({ clientId: t.String() }),
  OAuthClientsController_getOAuthClientByIdHeaders: t.Object({ authorization: t.String() }),
  OAuthClientsController_deleteOAuthClientParams: t.Object({ clientId: t.String() }),
  OAuthClientsController_deleteOAuthClientHeaders: t.Object({ authorization: t.String() }),
  OAuthClientsController_updateOAuthClientParams: t.Object({ clientId: t.String() }),
  OAuthClientsController_updateOAuthClientHeaders: t.Object({ authorization: t.String() }),
  DestinationCalendarsController_updateDestinationCalendarsHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypesController_2024_06_14_getEventTypesQuery: t.Object({
    username: t.Optional(t.String()),
    eventSlug: t.Optional(t.String()),
    usernames: t.Optional(t.String()),
    orgSlug: t.Optional(t.String()),
    orgId: t.Optional(t.Number()),
    sortCreatedAt: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  EventTypesController_2024_06_14_getEventTypesHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-06-14' }),
    authorization: t.Optional(t.String()),
    'x-cal-secret-key': t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  EventTypesController_2024_06_14_createEventTypeHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-06-14' }),
    authorization: t.String(),
  }),
  EventTypesController_2024_06_14_getEventTypeByIdParams: t.Object({ eventTypeId: t.String() }),
  EventTypesController_2024_06_14_getEventTypeByIdHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-06-14' }),
    authorization: t.String(),
  }),
  EventTypesController_2024_06_14_deleteEventTypeParams: t.Object({ eventTypeId: t.Number() }),
  EventTypesController_2024_06_14_deleteEventTypeHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-06-14' }),
    authorization: t.String(),
  }),
  EventTypesController_2024_06_14_updateEventTypeParams: t.Object({ eventTypeId: t.Number() }),
  EventTypesController_2024_06_14_updateEventTypeHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-06-14' }),
    authorization: t.String(),
  }),
  EventTypeWebhooksController_getEventTypeWebhooksParams: t.Object({ eventTypeId: t.Number() }),
  EventTypeWebhooksController_getEventTypeWebhooksQuery: t.Object({
    take: t.Optional(t.Number({ minimum: 1, maximum: 250, example: 25, default: 250 })),
    skip: t.Optional(t.Number({ minimum: 0, example: 0, default: 0 })),
  }),
  EventTypeWebhooksController_getEventTypeWebhooksHeaders: t.Object({ authorization: t.String() }),
  EventTypeWebhooksController_createEventTypeWebhookParams: t.Object({ eventTypeId: t.Number() }),
  EventTypeWebhooksController_createEventTypeWebhookHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypeWebhooksController_deleteAllEventTypeWebhooksParams: t.Object({
    eventTypeId: t.Number(),
  }),
  EventTypeWebhooksController_deleteAllEventTypeWebhooksHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypeWebhooksController_getEventTypeWebhookParams: t.Object({
    webhookId: t.String(),
    eventTypeId: t.Number(),
  }),
  EventTypeWebhooksController_getEventTypeWebhookHeaders: t.Object({ authorization: t.String() }),
  EventTypeWebhooksController_deleteEventTypeWebhookParams: t.Object({
    webhookId: t.String(),
    eventTypeId: t.Number(),
  }),
  EventTypeWebhooksController_deleteEventTypeWebhookHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypeWebhooksController_updateEventTypeWebhookParams: t.Object({
    webhookId: t.String(),
    eventTypeId: t.Number(),
  }),
  EventTypeWebhooksController_updateEventTypeWebhookHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypesPrivateLinksController_getPrivateLinksParams: t.Object({ eventTypeId: t.Number() }),
  EventTypesPrivateLinksController_getPrivateLinksHeaders: t.Object({ authorization: t.String() }),
  EventTypesPrivateLinksController_createPrivateLinkParams: t.Object({ eventTypeId: t.Number() }),
  EventTypesPrivateLinksController_createPrivateLinkHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypesPrivateLinksController_deletePrivateLinkParams: t.Object({
    eventTypeId: t.Number(),
    linkId: t.String(),
  }),
  EventTypesPrivateLinksController_deletePrivateLinkHeaders: t.Object({
    authorization: t.String(),
  }),
  EventTypesPrivateLinksController_updatePrivateLinkParams: t.Object({
    eventTypeId: t.Number(),
    linkId: t.String(),
  }),
  EventTypesPrivateLinksController_updatePrivateLinkHeaders: t.Object({
    authorization: t.String(),
  }),
  MeController_getMeHeaders: t.Object({ authorization: t.String() }),
  MeController_updateMeHeaders: t.Object({ authorization: t.String() }),
  OAuth2Controller_getClientParams: t.Object({ clientId: t.String() }),
  OAuth2Controller_tokenBody: t.Union([
    OAuth2ExchangeConfidentialInputSchema,
    OAuth2ExchangePublicInputSchema,
    OAuth2RefreshConfidentialInputSchema,
    OAuth2RefreshPublicInputSchema,
  ]),
  SchedulesController_2024_06_11_getSchedulesHeaders: t.Object({
    authorization: t.String(),
    'cal-api-version': t.String({ default: '2024-06-11' }),
  }),
  SchedulesController_2024_06_11_createScheduleHeaders: t.Object({
    authorization: t.String(),
    'cal-api-version': t.String({ default: '2024-06-11' }),
  }),
  SchedulesController_2024_06_11_getDefaultScheduleHeaders: t.Object({
    authorization: t.String(),
    'cal-api-version': t.String({ default: '2024-06-11' }),
  }),
  SchedulesController_2024_06_11_getScheduleParams: t.Object({ scheduleId: t.Number() }),
  SchedulesController_2024_06_11_getScheduleHeaders: t.Object({
    authorization: t.String(),
    'cal-api-version': t.String({ default: '2024-06-11' }),
  }),
  SchedulesController_2024_06_11_deleteScheduleParams: t.Object({ scheduleId: t.Number() }),
  SchedulesController_2024_06_11_deleteScheduleHeaders: t.Object({
    authorization: t.String(),
    'cal-api-version': t.String({ default: '2024-06-11' }),
  }),
  SchedulesController_2024_06_11_updateScheduleParams: t.Object({ scheduleId: t.String() }),
  SchedulesController_2024_06_11_updateScheduleHeaders: t.Object({
    authorization: t.String(),
    'cal-api-version': t.String({ default: '2024-06-11' }),
  }),
  SelectedCalendarsController_addSelectedCalendarHeaders: t.Object({ authorization: t.String() }),
  SelectedCalendarsController_deleteSelectedCalendarQuery: t.Object({
    integration: t.String(),
    externalId: t.String(),
    credentialId: t.String(),
    delegationCredentialId: t.Optional(t.String()),
  }),
  SelectedCalendarsController_deleteSelectedCalendarHeaders: t.Object({
    authorization: t.String(),
  }),
  SlotsController_2024_09_04_getAvailableSlotsQuery: t.Object({
    bookingUidToReschedule: t.Optional(t.String({ example: 'abc123def456' })),
    start: t.String({ example: '2050-09-05' }),
    end: t.String({ example: '2050-09-06' }),
    organizationSlug: t.Optional(t.String({ example: 'org-slug' })),
    teamSlug: t.Optional(t.String({ example: 'team-slug' })),
    username: t.Optional(t.String({ example: 'bob' })),
    eventTypeSlug: t.Optional(t.String({ example: 'event-type-slug' })),
    eventTypeId: t.Optional(t.Number({ example: '100' })),
    usernames: t.Optional(t.String({ example: 'alice,bob' })),
    format: t.Optional(t.String({ example: 'range' })),
    duration: t.Optional(t.Number({ example: '60' })),
    timeZone: t.Optional(t.String({ example: 'Europe/Rome' })),
  }),
  SlotsController_2024_09_04_getAvailableSlotsHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-09-04' }),
  }),
  SlotsController_2024_09_04_getAvailableSlotsResponse200: t.Union([
    t.Record(t.String(), t.Array(t.String()), {
      example: {
        status: 'success',
        data: {
          '2050-09-05': [
            { start: '2050-09-05T09:00:00.000+02:00' },
            { start: '2050-09-05T10:00:00.000+02:00' },
          ],
          '2050-09-06': [
            { start: '2050-09-06T09:00:00.000+02:00' },
            { start: '2050-09-06T10:00:00.000+02:00' },
          ],
        },
      },
      title: 'Default format (or with format=time)',
    }),
    t.Record(
      t.String(),
      t.Array(t.Object({ start: t.Optional(t.String()), end: t.Optional(t.String()) })),
      {
        example: {
          status: 'success',
          data: {
            '2050-09-05': [
              { start: '2050-09-05T09:00:00.000+02:00', end: '2050-09-05T10:00:00.000+02:00' },
              { start: '2050-09-05T10:00:00.000+02:00', end: '2050-09-05T11:00:00.000+02:00' },
            ],
            '2050-09-06': [
              { start: '2050-09-06T09:00:00.000+02:00', end: '2050-09-06T10:00:00.000+02:00' },
              { start: '2050-09-06T10:00:00.000+02:00', end: '2050-09-06T11:00:00.000+02:00' },
            ],
          },
        },
        title: 'Range format (when format=range)',
      },
    ),
  ]),
  SlotsController_2024_09_04_reserveSlotHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-09-04' }),
    authorization: t.Optional(t.String()),
    'x-cal-client-id': t.Optional(t.String()),
  }),
  SlotsController_2024_09_04_getReservedSlotParams: t.Object({ uid: t.String() }),
  SlotsController_2024_09_04_getReservedSlotHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-09-04' }),
  }),
  SlotsController_2024_09_04_deleteReservedSlotParams: t.Object({ uid: t.String() }),
  SlotsController_2024_09_04_deleteReservedSlotHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-09-04' }),
  }),
  SlotsController_2024_09_04_deleteReservedSlotResponse200: t.Object(
    {},
    { example: { status: 'success' } },
  ),
  SlotsController_2024_09_04_updateReservedSlotParams: t.Object({ uid: t.String() }),
  SlotsController_2024_09_04_updateReservedSlotHeaders: t.Object({
    'cal-api-version': t.String({ default: '2024-09-04' }),
  }),
  StripeController_redirectHeaders: t.Object({ authorization: t.String() }),
  StripeController_saveQuery: t.Object({ state: t.String(), code: t.String() }),
  StripeController_checkHeaders: t.Object({ authorization: t.String() }),
  UserVerifiedResourcesController_requestEmailVerificationCodeHeaders: t.Object({
    authorization: t.String(),
  }),
  UserVerifiedResourcesController_requestPhoneVerificationCodeHeaders: t.Object({
    authorization: t.String(),
  }),
  UserVerifiedResourcesController_verifyEmailHeaders: t.Object({ authorization: t.String() }),
  UserVerifiedResourcesController_verifyPhoneNumberHeaders: t.Object({ authorization: t.String() }),
  UserVerifiedResourcesController_getVerifiedEmailsQuery: t.Object({
    take: t.Optional(t.Number({ minimum: 1, maximum: 250, example: 25, default: 250 })),
    skip: t.Optional(t.Number({ minimum: 0, example: 0, default: 0 })),
  }),
  UserVerifiedResourcesController_getVerifiedEmailsHeaders: t.Object({ authorization: t.String() }),
  UserVerifiedResourcesController_getVerifiedPhoneNumbersQuery: t.Object({
    take: t.Optional(t.Number({ minimum: 1, maximum: 250, example: 25, default: 250 })),
    skip: t.Optional(t.Number({ minimum: 0, example: 0, default: 0 })),
  }),
  UserVerifiedResourcesController_getVerifiedPhoneNumbersHeaders: t.Object({
    authorization: t.String(),
  }),
  UserVerifiedResourcesController_getVerifiedEmailByIdParams: t.Object({ id: t.Number() }),
  UserVerifiedResourcesController_getVerifiedEmailByIdHeaders: t.Object({
    authorization: t.String(),
  }),
  UserVerifiedResourcesController_getVerifiedPhoneByIdParams: t.Object({ id: t.Number() }),
  UserVerifiedResourcesController_getVerifiedPhoneByIdHeaders: t.Object({
    authorization: t.String(),
  }),
  WebhooksController_getWebhooksQuery: t.Object({
    take: t.Optional(t.Number({ minimum: 1, maximum: 250, example: 25, default: 250 })),
    skip: t.Optional(t.Number({ minimum: 0, example: 0, default: 0 })),
  }),
  WebhooksController_getWebhooksHeaders: t.Object({ authorization: t.String() }),
  WebhooksController_createWebhookHeaders: t.Object({ authorization: t.String() }),
  WebhooksController_getWebhookParams: t.Object({ webhookId: t.String() }),
  WebhooksController_getWebhookHeaders: t.Object({ authorization: t.String() }),
  WebhooksController_deleteWebhookParams: t.Object({ webhookId: t.String() }),
  WebhooksController_deleteWebhookHeaders: t.Object({ authorization: t.String() }),
  WebhooksController_updateWebhookParams: t.Object({ webhookId: t.String() }),
  WebhooksController_updateWebhookHeaders: t.Object({ authorization: t.String() }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
