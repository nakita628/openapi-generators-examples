import { Hono } from 'hono'
import {
  postV2ApiKeysRefreshHandler,
  getV2BookingsHandler,
  postV2BookingsHandler,
  getV2BookingsBySeatSeatUidHandler,
  getV2BookingsBookingUidHandler,
  getV2BookingsBookingUidRecordingsHandler,
  getV2BookingsBookingUidTranscriptsHandler,
  postV2BookingsBookingUidRescheduleHandler,
  postV2BookingsBookingUidCancelHandler,
  postV2BookingsBookingUidMarkAbsentHandler,
  postV2BookingsBookingUidReassignHandler,
  postV2BookingsBookingUidReassignUserIdHandler,
  postV2BookingsBookingUidConfirmHandler,
  postV2BookingsBookingUidDeclineHandler,
  getV2BookingsBookingUidCalendarLinksHandler,
  getV2BookingsBookingUidReferencesHandler,
  getV2BookingsBookingUidConferencingSessionsHandler,
  patchV2BookingsBookingUidLocationHandler,
  getV2BookingsBookingUidAttendeesHandler,
  postV2BookingsBookingUidAttendeesHandler,
  getV2BookingsBookingUidAttendeesAttendeeIdHandler,
  deleteV2BookingsBookingUidAttendeesAttendeeIdHandler,
  postV2BookingsBookingUidGuestsHandler,
  getV2CalendarsConnectionsHandler,
  getV2CalendarsConnectionsConnectionIdEventsHandler,
  postV2CalendarsConnectionsConnectionIdEventsHandler,
  getV2CalendarsConnectionsConnectionIdEventsEventIdHandler,
  deleteV2CalendarsConnectionsConnectionIdEventsEventIdHandler,
  patchV2CalendarsConnectionsConnectionIdEventsEventIdHandler,
  getV2CalendarsConnectionsConnectionIdFreebusyHandler,
  getV2CalendarsCalendarEventsEventUidHandler,
  deleteV2CalendarsCalendarEventsEventUidHandler,
  patchV2CalendarsCalendarEventsEventUidHandler,
  getV2CalendarsCalendarEventEventUidHandler,
  patchV2CalendarsCalendarEventEventUidHandler,
  getV2CalendarsCalendarEventsHandler,
  postV2CalendarsCalendarEventsHandler,
  getV2CalendarsCalendarFreebusyHandler,
  postV2CalendarsIcsFeedSaveHandler,
  getV2CalendarsIcsFeedCheckHandler,
  getV2CalendarsBusyTimesHandler,
  getV2CalendarsHandler,
  getV2CalendarsCalendarConnectHandler,
  getV2CalendarsCalendarSaveHandler,
  postV2CalendarsCalendarCredentialsHandler,
  getV2CalendarsCalendarCheckHandler,
  postV2CalendarsCalendarDisconnectHandler,
  postV2ConferencingAppConnectHandler,
  getV2ConferencingAppOauthAuthUrlHandler,
  getV2ConferencingAppOauthCallbackHandler,
  getV2ConferencingHandler,
  postV2ConferencingAppDefaultHandler,
  getV2ConferencingDefaultHandler,
  deleteV2ConferencingAppDisconnectHandler,
  getV2OauthClientsClientIdUsersHandler,
  postV2OauthClientsClientIdUsersHandler,
  getV2OauthClientsClientIdUsersUserIdHandler,
  deleteV2OauthClientsClientIdUsersUserIdHandler,
  patchV2OauthClientsClientIdUsersUserIdHandler,
  postV2OauthClientsClientIdUsersUserIdForceRefreshHandler,
  postV2OauthClientIdRefreshHandler,
  getV2OauthClientsClientIdWebhooksHandler,
  postV2OauthClientsClientIdWebhooksHandler,
  deleteV2OauthClientsClientIdWebhooksHandler,
  getV2OauthClientsClientIdWebhooksWebhookIdHandler,
  deleteV2OauthClientsClientIdWebhooksWebhookIdHandler,
  patchV2OauthClientsClientIdWebhooksWebhookIdHandler,
  getV2OauthClientsHandler,
  postV2OauthClientsHandler,
  getV2OauthClientsClientIdHandler,
  deleteV2OauthClientsClientIdHandler,
  patchV2OauthClientsClientIdHandler,
  putV2DestinationCalendarsHandler,
  getV2EventTypesHandler,
  postV2EventTypesHandler,
  getV2EventTypesEventTypeIdHandler,
  deleteV2EventTypesEventTypeIdHandler,
  patchV2EventTypesEventTypeIdHandler,
  getV2EventTypesEventTypeIdWebhooksHandler,
  postV2EventTypesEventTypeIdWebhooksHandler,
  deleteV2EventTypesEventTypeIdWebhooksHandler,
  getV2EventTypesEventTypeIdWebhooksWebhookIdHandler,
  deleteV2EventTypesEventTypeIdWebhooksWebhookIdHandler,
  patchV2EventTypesEventTypeIdWebhooksWebhookIdHandler,
  getV2EventTypesEventTypeIdPrivateLinksHandler,
  postV2EventTypesEventTypeIdPrivateLinksHandler,
  deleteV2EventTypesEventTypeIdPrivateLinksLinkIdHandler,
  patchV2EventTypesEventTypeIdPrivateLinksLinkIdHandler,
  getV2MeHandler,
  patchV2MeHandler,
  getV2AuthOauth2ClientsClientIdHandler,
  postV2AuthOauth2TokenHandler,
  getV2SchedulesHandler,
  postV2SchedulesHandler,
  getV2SchedulesDefaultHandler,
  getV2SchedulesScheduleIdHandler,
  deleteV2SchedulesScheduleIdHandler,
  patchV2SchedulesScheduleIdHandler,
  postV2SelectedCalendarsHandler,
  deleteV2SelectedCalendarsHandler,
  getV2SlotsHandler,
  postV2SlotsReservationsHandler,
  getV2SlotsReservationsUidHandler,
  deleteV2SlotsReservationsUidHandler,
  patchV2SlotsReservationsUidHandler,
  getV2StripeConnectHandler,
  getV2StripeSaveHandler,
  getV2StripeCheckHandler,
  postV2VerifiedResourcesEmailsVerificationCodeRequestHandler,
  postV2VerifiedResourcesPhonesVerificationCodeRequestHandler,
  postV2VerifiedResourcesEmailsVerificationCodeVerifyHandler,
  postV2VerifiedResourcesPhonesVerificationCodeVerifyHandler,
  getV2VerifiedResourcesEmailsHandler,
  getV2VerifiedResourcesPhonesHandler,
  getV2VerifiedResourcesEmailsIdHandler,
  getV2VerifiedResourcesPhonesIdHandler,
  getV2WebhooksHandler,
  postV2WebhooksHandler,
  getV2WebhooksWebhookIdHandler,
  deleteV2WebhooksWebhookIdHandler,
  patchV2WebhooksWebhookIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/api-keys/refresh',
    postV2ApiKeysRefreshHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings',
    getV2BookingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings',
    postV2BookingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    getV2BookingsBySeatSeatUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid',
    getV2BookingsBookingUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/recordings',
    getV2BookingsBookingUidRecordingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/transcripts',
    getV2BookingsBookingUidTranscriptsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/reschedule',
    postV2BookingsBookingUidRescheduleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/cancel',
    postV2BookingsBookingUidCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    postV2BookingsBookingUidMarkAbsentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    postV2BookingsBookingUidReassignHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/reassign/:userId',
    postV2BookingsBookingUidReassignUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    postV2BookingsBookingUidConfirmHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/decline',
    postV2BookingsBookingUidDeclineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    getV2BookingsBookingUidCalendarLinksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/references',
    getV2BookingsBookingUidReferencesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/conferencing-sessions',
    getV2BookingsBookingUidConferencingSessionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/bookings/:bookingUid/location',
    patchV2BookingsBookingUidLocationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    getV2BookingsBookingUidAttendeesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    postV2BookingsBookingUidAttendeesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    getV2BookingsBookingUidAttendeesAttendeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    deleteV2BookingsBookingUidAttendeesAttendeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    postV2BookingsBookingUidGuestsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/connections',
    getV2CalendarsConnectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    getV2CalendarsConnectionsConnectionIdEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    postV2CalendarsConnectionsConnectionIdEventsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    getV2CalendarsConnectionsConnectionIdEventsEventIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    deleteV2CalendarsConnectionsConnectionIdEventsEventIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    patchV2CalendarsConnectionsConnectionIdEventsEventIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    getV2CalendarsConnectionsConnectionIdFreebusyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    getV2CalendarsCalendarEventsEventUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    deleteV2CalendarsCalendarEventsEventUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    patchV2CalendarsCalendarEventsEventUidHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    getV2CalendarsCalendarEventEventUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    patchV2CalendarsCalendarEventEventUidHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/events',
    getV2CalendarsCalendarEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/calendars/:calendar/events',
    postV2CalendarsCalendarEventsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    getV2CalendarsCalendarFreebusyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/calendars/ics-feed/save',
    postV2CalendarsIcsFeedSaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/ics-feed/check',
    getV2CalendarsIcsFeedCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/busy-times',
    getV2CalendarsBusyTimesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars',
    getV2CalendarsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/connect',
    getV2CalendarsCalendarConnectHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/save',
    getV2CalendarsCalendarSaveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    postV2CalendarsCalendarCredentialsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendars/:calendar/check',
    getV2CalendarsCalendarCheckHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    postV2CalendarsCalendarDisconnectHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/conferencing/:app/connect',
    postV2ConferencingAppConnectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    getV2ConferencingAppOauthAuthUrlHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    getV2ConferencingAppOauthCallbackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/conferencing',
    getV2ConferencingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/conferencing/:app/default',
    postV2ConferencingAppDefaultHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/conferencing/default',
    getV2ConferencingDefaultHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    deleteV2ConferencingAppDisconnectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    getV2OauthClientsClientIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    postV2OauthClientsClientIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    getV2OauthClientsClientIdUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    deleteV2OauthClientsClientIdUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    patchV2OauthClientsClientIdUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    postV2OauthClientsClientIdUsersUserIdForceRefreshHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    postV2OauthClientIdRefreshHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    getV2OauthClientsClientIdWebhooksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    postV2OauthClientsClientIdWebhooksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    deleteV2OauthClientsClientIdWebhooksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    getV2OauthClientsClientIdWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    deleteV2OauthClientsClientIdWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    patchV2OauthClientsClientIdWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth-clients',
    getV2OauthClientsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth-clients',
    postV2OauthClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth-clients/:clientId',
    getV2OauthClientsClientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    deleteV2OauthClientsClientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    patchV2OauthClientsClientIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/destination-calendars',
    putV2DestinationCalendarsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/event-types',
    getV2EventTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/event-types',
    postV2EventTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/event-types/:eventTypeId',
    getV2EventTypesEventTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/event-types/:eventTypeId',
    deleteV2EventTypesEventTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/event-types/:eventTypeId',
    patchV2EventTypesEventTypeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    getV2EventTypesEventTypeIdWebhooksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    postV2EventTypesEventTypeIdWebhooksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    deleteV2EventTypesEventTypeIdWebhooksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    getV2EventTypesEventTypeIdWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    deleteV2EventTypesEventTypeIdWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    patchV2EventTypesEventTypeIdWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    getV2EventTypesEventTypeIdPrivateLinksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    postV2EventTypesEventTypeIdPrivateLinksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    deleteV2EventTypesEventTypeIdPrivateLinksLinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    patchV2EventTypesEventTypeIdPrivateLinksLinkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/me',
    getV2MeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/me',
    patchV2MeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    getV2AuthOauth2ClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/auth/oauth2/token',
    postV2AuthOauth2TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules',
    getV2SchedulesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/schedules',
    postV2SchedulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules/default',
    getV2SchedulesDefaultHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules/:scheduleId',
    getV2SchedulesScheduleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/schedules/:scheduleId',
    deleteV2SchedulesScheduleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/schedules/:scheduleId',
    patchV2SchedulesScheduleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/selected-calendars',
    postV2SelectedCalendarsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/selected-calendars',
    deleteV2SelectedCalendarsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/slots',
    getV2SlotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/slots/reservations',
    postV2SlotsReservationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/slots/reservations/:uid',
    getV2SlotsReservationsUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/slots/reservations/:uid',
    deleteV2SlotsReservationsUidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/slots/reservations/:uid',
    patchV2SlotsReservationsUidHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stripe/connect',
    getV2StripeConnectHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stripe/save',
    getV2StripeSaveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stripe/check',
    getV2StripeCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    postV2VerifiedResourcesEmailsVerificationCodeRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    postV2VerifiedResourcesPhonesVerificationCodeRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    postV2VerifiedResourcesEmailsVerificationCodeVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    postV2VerifiedResourcesPhonesVerificationCodeVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/verified-resources/emails',
    getV2VerifiedResourcesEmailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/verified-resources/phones',
    getV2VerifiedResourcesPhonesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/verified-resources/emails/:id',
    getV2VerifiedResourcesEmailsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/verified-resources/phones/:id',
    getV2VerifiedResourcesPhonesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks',
    getV2WebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/webhooks',
    postV2WebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhookId',
    getV2WebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/webhooks/:webhookId',
    deleteV2WebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/webhooks/:webhookId',
    patchV2WebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
