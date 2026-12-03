import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddAttendeeOutput20240813Schema,
  AddGuestsOutput20240813Schema,
  AddressFieldInput20240614Schema,
  BaseBookingLimitsCount20240614Schema,
  BaseBookingLimitsDuration20240614Schema,
  BaseConfirmationPolicy20240614Schema,
  BookerActiveBookingsLimit20240614Schema,
  BookerLayouts20240614Schema,
  BookingReferencesOutput20240813Schema,
  BooleanFieldInput20240614Schema,
  BusinessDaysWindow20240614Schema,
  CalVideoSettingsSchema,
  CalendarDaysWindow20240614Schema,
  CalendarEventStatusSchema,
  CalendarLinksOutput20240813Schema,
  CancelBookingInput20240813Schema,
  CancelBookingOutput20240813Schema,
  CancelSeatedBookingInput20240813Schema,
  CheckboxGroupFieldInput20240614Schema,
  ConferencingAppOutputResponseDtoSchema,
  ConferencingAppsOutputResponseDtoSchema,
  ConnectedCalendarsOutputSchema,
  CreateBookingInput20240813Schema,
  CreateBookingOutput20240813Schema,
  CreateEventAttendeeSchema,
  CreateEventDateTimeWithZoneSchema,
  CreateEventTypeInput20240614Schema,
  CreateEventTypeOutput20240614Schema,
  CreateIcsFeedInputDtoSchema,
  CreateIcsFeedOutputResponseDtoSchema,
  CreateManagedUserOutputSchema,
  CreateOAuthClientInputSchema,
  CreateOAuthClientResponseDtoSchema,
  CreatePrivateLinkOutputSchema,
  CreateRecurringBookingInput20240813Schema,
  CreateScheduleInput20240611Schema,
  CreateScheduleOutput20240611Schema,
  CreateWebhookInputDtoSchema,
  DeleteEventTypeOutput20240614Schema,
  DeleteManyWebhooksOutputResponseDtoSchema,
  DeletePrivateLinkOutputSchema,
  DeleteScheduleOutput20240611Schema,
  DeletedCalendarCredentialsOutputResponseDtoSchema,
  DestinationCalendar20240614Schema,
  DestinationCalendarsInputBodyDtoSchema,
  DestinationCalendarsOutputResponseDtoSchema,
  DisableCancelling20240614Schema,
  DisableRescheduling20240614Schema,
  Disabled20240614Schema,
  DisconnectConferencingAppOutputResponseDtoSchema,
  EmailDefaultFieldInput20240614Schema,
  EventTypeColor20240614Schema,
  EventTypeWebhookOutputResponseDtoSchema,
  EventTypeWebhooksOutputResponseDtoSchema,
  GetBookingAttendeeOutput20240813Schema,
  GetBookingAttendeesOutput20240813Schema,
  GetBookingOutput20240813Schema,
  GetBookingRecordingsOutputSchema,
  GetBookingTranscriptsOutputSchema,
  GetBookingVideoSessionsOutputSchema,
  GetBookingsOutput20240813Schema,
  GetBusyTimesOutputSchema,
  GetConferencingAppsOauthUrlResponseDtoSchema,
  GetDefaultConferencingAppOutputResponseDtoSchema,
  GetDefaultScheduleOutput20240611Schema,
  GetEventTypeOutput20240614Schema,
  GetEventTypesOutput20240614Schema,
  GetManagedUserOutputSchema,
  GetManagedUsersOutputSchema,
  GetMeOutputSchema,
  GetOAuthClientResponseDtoSchema,
  GetOAuthClientsResponseDtoSchema,
  GetPrivateLinksOutputSchema,
  GetReservedSlotOutput20240904Schema,
  GetScheduleOutput20240611Schema,
  GetSchedulesOutput20240611Schema,
  GetUnifiedCalendarEventOutputSchema,
  GuestSchema,
  GuestsDefaultFieldInput20240614Schema,
  InputAddressLocation20240614Schema,
  InputAttendeeAddressLocation20240614Schema,
  InputAttendeeDefinedLocation20240614Schema,
  InputAttendeePhoneLocation20240614Schema,
  InputIntegrationLocation20240614Schema,
  InputLinkLocation20240614Schema,
  InputPhoneLocation20240614Schema,
  KeysResponseDtoSchema,
  ListConnectionsOutputSchema,
  ListUnifiedCalendarEventsOutputSchema,
  LocationDefaultFieldInput20240614Schema,
  MarkAbsentAttendeeSchema,
  MarkAbsentBookingOutput20240813Schema,
  MultiEmailFieldInput20240614Schema,
  MultiSelectFieldInput20240614Schema,
  NameDefaultFieldInput20240614Schema,
  NotesDefaultFieldInput20240614Schema,
  NumberFieldInput20240614Schema,
  OAuth2ClientResponseDtoSchema,
  OAuth2ExchangeConfidentialInputSchema,
  OAuth2ExchangePublicInputSchema,
  OAuth2RefreshConfidentialInputSchema,
  OAuth2RefreshPublicInputSchema,
  OAuth2TokensDtoSchema,
  OAuthClientWebhookOutputResponseDtoSchema,
  OAuthClientWebhooksOutputResponseDtoSchema,
  PhoneFieldInput20240614Schema,
  RadioGroupFieldInput20240614Schema,
  RangeWindow20240614Schema,
  ReassignBookingOutput20240813Schema,
  Recurrence20240614Schema,
  RefreshApiKeyInputSchema,
  RefreshApiKeyOutputSchema,
  RemoveAttendeeOutput20240813Schema,
  RequestEmailVerificationInputSchema,
  RequestEmailVerificationOutputSchema,
  RequestPhoneVerificationInputSchema,
  RequestPhoneVerificationOutputSchema,
  RescheduleBookingInput20240813Schema,
  RescheduleBookingOutput20240813Schema,
  RescheduleReasonDefaultFieldInput20240614Schema,
  RescheduleSeatedBookingInput20240813Schema,
  ReserveSlotInput20240904Schema,
  ReserveSlotOutputResponse20240904Schema,
  ScheduleAvailabilityInput20240611Schema,
  ScheduleOverrideInput20240611Schema,
  Seats20240614Schema,
  SelectFieldInput20240614Schema,
  SelectedCalendarOutputResponseDtoSchema,
  SelectedCalendarsInputDtoSchema,
  SetDefaultConferencingAppOutputResponseDtoSchema,
  StripConnectOutputResponseDtoSchema,
  StripCredentialsCheckOutputResponseDtoSchema,
  StripCredentialsSaveOutputResponseDtoSchema,
  TextAreaFieldInput20240614Schema,
  TextFieldInput20240614Schema,
  TitleDefaultFieldInput20240614Schema,
  UpdateBookingInputAttendeeAddressLocation20240813Schema,
  UpdateBookingInputAttendeeDefinedLocation20240813Schema,
  UpdateBookingInputAttendeePhoneLocation20240813Schema,
  UpdateBookingInputIntegrationLocation20240813Schema,
  UpdateBookingInputLinkLocation20240813Schema,
  UpdateBookingInputPhoneLocation20240813Schema,
  UpdateBookingLocationOutput20240813Schema,
  UpdateCalendarEventAttendeeSchema,
  UpdateEventTypeOutput20240614Schema,
  UpdateInputAddressLocation20240813Schema,
  UpdateManagedUserInputSchema,
  UpdateMeOutputSchema,
  UpdatePrivateLinkOutputSchema,
  UpdateScheduleOutput20240611Schema,
  UserVerifiedEmailOutputSchema,
  UserVerifiedEmailsOutputSchema,
  UserVerifiedPhoneOutputSchema,
  UserVerifiedPhonesOutputSchema,
  UserWebhookOutputResponseDtoSchema,
  UserWebhooksOutputResponseDtoSchema,
  VerifyEmailInputSchema,
  VerifyPhoneInputSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ApiKeysRefresh: t.procedure
    .input(RefreshApiKeyInputSchema)
    .output(RefreshApiKeyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Bookings: t.procedure
    .input(
      type({
        'status?': type("'upcoming' | 'recurring' | 'past' | 'cancelled' | 'unconfirmed'").array(),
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
        'take?': 'number',
        'skip?': 'number',
      }),
    )
    .output(GetBookingsOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Bookings: t.procedure
    .input(type(CreateBookingInput20240813Schema).or(CreateRecurringBookingInput20240813Schema))
    .output(CreateBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBySeatSeatUid: t.procedure
    .input(type({ seatUid: 'string' }))
    .output(GetBookingOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUid: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(GetBookingOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidRecordings: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(GetBookingRecordingsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidTranscripts: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(GetBookingTranscriptsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReschedule: t.procedure
    .input(
      type({
        bookingUid: 'string',
        body: type(RescheduleBookingInput20240813Schema).or(
          RescheduleSeatedBookingInput20240813Schema,
        ),
      }),
    )
    .output(RescheduleBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidCancel: t.procedure
    .input(
      type({
        bookingUid: 'string',
        body: type(CancelBookingInput20240813Schema).or(CancelSeatedBookingInput20240813Schema),
      }),
    )
    .output(CancelBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidMarkAbsent: t.procedure
    .input(
      type({
        bookingUid: 'string',
        'host?': type('boolean').describe('Whether the host was absent'),
        'attendees?': type(MarkAbsentAttendeeSchema).array(),
      }),
    )
    .output(MarkAbsentBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassign: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(ReassignBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassignUserId: t.procedure
    .input(
      type({
        bookingUid: 'string',
        userId: 'number',
        'reason?': type('string').describe('Reason for reassigning the booking'),
      }),
    )
    .output(ReassignBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidConfirm: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(GetBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidDecline: t.procedure
    .input(
      type({
        bookingUid: 'string',
        'reason?': type('string').describe(
          'Reason for declining a booking that requires a confirmation',
        ),
      }),
    )
    .output(GetBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidCalendarLinks: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(CalendarLinksOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidReferences: t.procedure
    .input(
      type({
        bookingUid: 'string',
        'type?':
          "'google_calendar' | 'office365_calendar' | 'daily_video' | 'google_video' | 'office365_video' | 'zoom_video'",
      }),
    )
    .output(BookingReferencesOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidConferencingSessions: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(GetBookingVideoSessionsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2BookingsBookingUidLocation: t.procedure
    .input(
      type({
        bookingUid: 'string',
        'location?': type(
          type(
            type(
              type(
                type(
                  type(UpdateInputAddressLocation20240813Schema).or(
                    UpdateBookingInputAttendeeAddressLocation20240813Schema,
                  ),
                ).or(UpdateBookingInputAttendeeDefinedLocation20240813Schema),
              ).or(UpdateBookingInputAttendeePhoneLocation20240813Schema),
            ).or(UpdateBookingInputLinkLocation20240813Schema),
          ).or(UpdateBookingInputPhoneLocation20240813Schema),
        )
          .or(UpdateBookingInputIntegrationLocation20240813Schema)
          .describe(
            'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
          ),
      }),
    )
    .output(UpdateBookingLocationOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendees: t.procedure
    .input(type({ bookingUid: 'string' }))
    .output(GetBookingAttendeesOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidAttendees: t.procedure
    .input(
      type({
        bookingUid: 'string',
        name: type('string').describe('The name of the attendee.'),
        timeZone: type('string').describe('The time zone of the attendee.'),
        'phoneNumber?': type('string').describe(
          'The phone number of the attendee in international format.',
        ),
        'language?': type
          .enumerated(
            'ar',
            'ca',
            'de',
            'es',
            'eu',
            'he',
            'id',
            'ja',
            'lv',
            'pl',
            'ro',
            'sr',
            'th',
            'vi',
            'az',
            'cs',
            'el',
            'es-419',
            'fi',
            'hr',
            'it',
            'km',
            'nl',
            'pt',
            'ru',
            'sv',
            'tr',
            'zh-CN',
            'bg',
            'da',
            'en',
            'et',
            'fr',
            'hu',
            'iw',
            'ko',
            'no',
            'pt-BR',
            'sk',
            'ta',
            'uk',
            'zh-TW',
            'bn',
          )
          .describe('The preferred language of the attendee. Used for booking confirmation.'),
        email: type('string').describe('The email of the attendee.'),
      }),
    )
    .output(AddAttendeeOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(type({ bookingUid: 'string', attendeeId: 'number' }))
    .output(GetBookingAttendeeOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(type({ bookingUid: 'string', attendeeId: 'number' }))
    .output(RemoveAttendeeOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidGuests: t.procedure
    .input(
      type({
        bookingUid: 'string',
        guests: type(GuestSchema)
          .array()
          .describe('Array of guests to add to the booking. Maximum 10 guests per request.'),
      }),
    )
    .output(AddGuestsOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnections: t.procedure.output(ListConnectionsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      type({
        connectionId: 'string',
        from: 'string',
        to: 'string',
        'timeZone?': 'string',
        'calendarId?': 'string',
      }),
    )
    .output(ListUnifiedCalendarEventsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      type({
        connectionId: 'string',
        'calendarId?': 'string',
        title: type('string').describe('Title of the calendar event'),
        start: CreateEventDateTimeWithZoneSchema.describe('Start date and time with time zone'),
        end: CreateEventDateTimeWithZoneSchema.describe('End date and time with time zone'),
        'description?': type('string | null').describe('Description of the event'),
        'attendees?': type(CreateEventAttendeeSchema).array().describe('List of attendees'),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(type({ connectionId: 'string', eventId: 'string', 'calendarId?': 'string' }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(type({ connectionId: 'string', eventId: 'string', 'calendarId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      type({
        connectionId: 'string',
        eventId: 'string',
        'calendarId?': 'string',
        'start?': type({
          'time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'timeZone?': 'string',
        }).describe('Start date and time of the calendar event with timezone information'),
        'end?': type({
          'time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'timeZone?': 'string',
        }).describe('End date and time of the calendar event with timezone information'),
        'title?': type('string').describe('Title of the calendar event'),
        'description?': type('string | null').describe(
          'Detailed description of the calendar event',
        ),
        'attendees?': type(type(UpdateCalendarEventAttendeeSchema).array())
          .or('null')
          .describe(
            'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
          ),
        'status?': type(CalendarEventStatusSchema).or('null'),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdFreebusy: t.procedure
    .input(type({ connectionId: 'string', from: 'string', to: 'string', 'timeZone?': 'string' }))
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventsEventUid: t.procedure
    .input(type({ calendar: "'google'", eventUid: 'string' }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsCalendarEventsEventUid: t.procedure
    .input(type({ calendar: "'google' | 'office365' | 'apple'", eventUid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      type({
        calendar: "'google'",
        eventUid: 'string',
        'start?': type({
          'time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'timeZone?': 'string',
        }).describe('Start date and time of the calendar event with timezone information'),
        'end?': type({
          'time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'timeZone?': 'string',
        }).describe('End date and time of the calendar event with timezone information'),
        'title?': type('string').describe('Title of the calendar event'),
        'description?': type('string | null').describe(
          'Detailed description of the calendar event',
        ),
        'attendees?': type(type(UpdateCalendarEventAttendeeSchema).array())
          .or('null')
          .describe(
            'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
          ),
        'status?': type(CalendarEventStatusSchema).or('null'),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventEventUid: t.procedure
    .input(type({ calendar: "'google'", eventUid: 'string' }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventEventUid: t.procedure
    .input(
      type({
        calendar: "'google'",
        eventUid: 'string',
        'start?': type({
          'time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'timeZone?': 'string',
        }).describe('Start date and time of the calendar event with timezone information'),
        'end?': type({
          'time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'timeZone?': 'string',
        }).describe('End date and time of the calendar event with timezone information'),
        'title?': type('string').describe('Title of the calendar event'),
        'description?': type('string | null').describe(
          'Detailed description of the calendar event',
        ),
        'attendees?': type(type(UpdateCalendarEventAttendeeSchema).array())
          .or('null')
          .describe(
            'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
          ),
        'status?': type(CalendarEventStatusSchema).or('null'),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEvents: t.procedure
    .input(
      type({
        calendar: "'google' | 'office365' | 'apple'",
        from: 'string',
        to: 'string',
        'timeZone?': 'string',
        'calendarId?': 'string',
      }),
    )
    .output(ListUnifiedCalendarEventsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarEvents: t.procedure
    .input(
      type({
        calendar: "'google' | 'office365' | 'apple'",
        title: type('string').describe('Title of the calendar event'),
        start: CreateEventDateTimeWithZoneSchema.describe('Start date and time with time zone'),
        end: CreateEventDateTimeWithZoneSchema.describe('End date and time with time zone'),
        'description?': type('string | null').describe('Description of the event'),
        'attendees?': type(CreateEventAttendeeSchema).array().describe('List of attendees'),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarFreebusy: t.procedure
    .input(
      type({
        calendar: "'google' | 'office365' | 'apple'",
        from: 'string',
        to: 'string',
        'timeZone?': 'string',
      }),
    )
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsIcsFeedSave: t.procedure
    .input(CreateIcsFeedInputDtoSchema)
    .output(CreateIcsFeedOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsIcsFeedCheck: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsBusyTimes: t.procedure
    .input(
      type({
        'loggedInUsersTz?': 'string',
        'timeZone?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
        credentialId: 'number',
        externalId: 'string',
      }),
    )
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendars: t.procedure.output(ConnectedCalendarsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsCalendarConnect: t.procedure
    .input(type({ calendar: "'office365' | 'google'", isDryRun: 'boolean', 'redir?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarSave: t.procedure
    .input(type({ state: 'string', code: 'string', calendar: "'office365' | 'google'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarCredentials: t.procedure
    .input(type({ calendar: "'apple'", username: 'string', password: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarCheck: t.procedure
    .input(type({ calendar: "'apple' | 'google' | 'office365'" }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarDisconnect: t.procedure
    .input(
      type({
        calendar: "'apple' | 'google' | 'office365'",
        id: type('number.integer').describe(
          'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
        ),
      }),
    )
    .output(DeletedCalendarCredentialsOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConferencingAppConnect: t.procedure
    .input(type({ app: "'google-meet'" }))
    .output(ConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthAuthUrl: t.procedure
    .input(type({ app: "'zoom' | 'msteams'", returnTo: 'string', onErrorReturnTo: 'string' }))
    .output(GetConferencingAppsOauthUrlResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthCallback: t.procedure
    .input(type({ state: 'string', app: "'zoom' | 'msteams'", code: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Conferencing: t.procedure.output(ConferencingAppsOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2ConferencingAppDefault: t.procedure
    .input(type({ app: "'google-meet' | 'zoom' | 'msteams' | 'daily-video'" }))
    .output(SetDefaultConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingDefault: t.procedure
    .output(GetDefaultConferencingAppOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ConferencingAppDisconnect: t.procedure
    .input(type({ app: "'google-meet' | 'zoom' | 'msteams'" }))
    .output(DisconnectConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsers: t.procedure
    .input(
      type({ clientId: 'string', 'limit?': 'number', 'offset?': 'number', 'emails?': 'string[]' }),
    )
    .output(GetManagedUsersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsers: t.procedure
    .input(
      type({
        clientId: 'string',
        email: 'string',
        name: type('string').describe("Managed user's name is used in emails"),
        'timeFormat?': type('12 | 24').describe('Must be a number 12 or 24'),
        'weekStart?':
          "'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'",
        'timeZone?': type('string').describe(
          "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
        ),
        'locale?': type.enumerated(
          'ar',
          'ca',
          'de',
          'es',
          'eu',
          'he',
          'id',
          'ja',
          'lv',
          'pl',
          'ro',
          'sr',
          'th',
          'vi',
          'az',
          'cs',
          'el',
          'es-419',
          'fi',
          'hr',
          'it',
          'km',
          'nl',
          'pt',
          'ru',
          'sv',
          'tr',
          'zh-CN',
          'bg',
          'da',
          'en',
          'et',
          'fr',
          'hu',
          'iw',
          'ko',
          'no',
          'pt-BR',
          'sk',
          'ta',
          'uk',
          'zh-TW',
          'bn',
        ),
        'avatarUrl?': type('string').describe("URL of the user's avatar image"),
        'bio?': type('string').describe('Bio'),
        'metadata?': type({}).describe(
          'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
        ),
      }),
    )
    .output(CreateManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsersUserId: t.procedure
    .input(type({ clientId: 'string', userId: 'number' }))
    .output(GetManagedUserOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdUsersUserId: t.procedure
    .input(type({ clientId: 'string', userId: 'number' }))
    .output(GetManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdUsersUserId: t.procedure
    .input(
      type({
        clientId: 'string',
        userId: 'number',
        'email?': 'string',
        'name?': 'string',
        'timeFormat?': type('12 | 24').describe('Must be 12 or 24'),
        'defaultScheduleId?': 'number',
        'weekStart?':
          "'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'",
        'timeZone?': 'string',
        'locale?': type.enumerated(
          'ar',
          'ca',
          'de',
          'es',
          'eu',
          'he',
          'id',
          'ja',
          'lv',
          'pl',
          'ro',
          'sr',
          'th',
          'vi',
          'az',
          'cs',
          'el',
          'es-419',
          'fi',
          'hr',
          'it',
          'km',
          'nl',
          'pt',
          'ru',
          'sv',
          'tr',
          'zh-CN',
          'bg',
          'da',
          'en',
          'et',
          'fr',
          'hu',
          'iw',
          'ko',
          'no',
          'pt-BR',
          'sk',
          'ta',
          'uk',
          'zh-TW',
          'bn',
        ),
        'avatarUrl?': type('string').describe("URL of the user's avatar image"),
        'bio?': type('string').describe('Bio'),
        'metadata?': type({}).describe(
          'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
        ),
      }),
    )
    .output(GetManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsersUserIdForceRefresh: t.procedure
    .input(type({ userId: 'number', clientId: 'string' }))
    .output(KeysResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientIdRefresh: t.procedure
    .input(
      type({
        clientId: 'string',
        refreshToken: type('string').describe("Managed user's refresh token."),
      }),
    )
    .output(KeysResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      type({ clientId: 'string', 'take?': 'number >= 1 & number <= 250', 'skip?': 'number >= 0' }),
    )
    .output(OAuthClientWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      type({
        clientId: 'string',
        'payloadTemplate?': type('string').describe(
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        ),
        active: 'boolean',
        subscriberUrl: 'string',
        triggers: type(
          type.enumerated(
            'BOOKING_CREATED',
            'BOOKING_PAYMENT_INITIATED',
            'BOOKING_PAID',
            'BOOKING_RESCHEDULED',
            'BOOKING_REQUESTED',
            'BOOKING_CANCELLED',
            'BOOKING_REJECTED',
            'BOOKING_NO_SHOW_UPDATED',
            'FORM_SUBMITTED',
            'MEETING_ENDED',
            'MEETING_STARTED',
            'RECORDING_READY',
            'INSTANT_MEETING',
            'RECORDING_TRANSCRIPTION_GENERATED',
            'OOO_CREATED',
            'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
            'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
            'FORM_SUBMITTED_NO_EVENT',
            'DELEGATION_CREDENTIAL_ERROR',
            'WRONG_ASSIGNMENT_REPORT',
          ),
        ).array(),
        'secret?': 'string',
        'version?': type("'2021-10-20'").describe('The version of the webhook'),
      }),
    )
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooks: t.procedure
    .input(type({ clientId: 'string' }))
    .output(DeleteManyWebhooksOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string', clientId: 'string' }))
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string', clientId: 'string' }))
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: 'string',
        clientId: 'string',
        'payloadTemplate?': type('string').describe(
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        ),
        'active?': 'boolean',
        'subscriberUrl?': 'string',
        'triggers?': type(
          type.enumerated(
            'BOOKING_CREATED',
            'BOOKING_PAYMENT_INITIATED',
            'BOOKING_PAID',
            'BOOKING_RESCHEDULED',
            'BOOKING_REQUESTED',
            'BOOKING_CANCELLED',
            'BOOKING_REJECTED',
            'BOOKING_NO_SHOW_UPDATED',
            'FORM_SUBMITTED',
            'MEETING_ENDED',
            'MEETING_STARTED',
            'RECORDING_READY',
            'INSTANT_MEETING',
            'RECORDING_TRANSCRIPTION_GENERATED',
            'OOO_CREATED',
            'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
            'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
            'FORM_SUBMITTED_NO_EVENT',
            'DELEGATION_CREDENTIAL_ERROR',
            'WRONG_ASSIGNMENT_REPORT',
          ),
        ).array(),
        'secret?': 'string',
        'version?': type("'2021-10-20'").describe('The version of the webhook'),
      }),
    )
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClients: t.procedure.output(GetOAuthClientsResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2OauthClients: t.procedure
    .input(CreateOAuthClientInputSchema)
    .output(CreateOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientId: t.procedure
    .input(type({ clientId: 'string' }))
    .output(GetOAuthClientResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientId: t.procedure
    .input(type({ clientId: 'string' }))
    .output(GetOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientId: t.procedure
    .input(
      type({
        clientId: 'string',
        'logo?': 'string',
        'name?': 'string',
        'redirectUris?': 'string[]',
        'bookingRedirectUri?': 'string',
        'bookingCancelRedirectUri?': 'string',
        'bookingRescheduleRedirectUri?': 'string',
        'areEmailsEnabled?': 'boolean',
        'areDefaultEventTypesEnabled?': type('boolean').describe(
          'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
        ),
        'areCalendarEventsEnabled?': type('boolean').describe(
          'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
        ),
      }),
    )
    .output(GetOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DestinationCalendars: t.procedure
    .input(DestinationCalendarsInputBodyDtoSchema)
    .output(DestinationCalendarsOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypes: t.procedure
    .input(
      type({
        'username?': 'string',
        'eventSlug?': 'string',
        'usernames?': 'string',
        'orgSlug?': 'string',
        'orgId?': 'number',
        'sortCreatedAt?': "'asc' | 'desc'",
      }),
    )
    .output(GetEventTypesOutput20240614Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypes: t.procedure
    .input(CreateEventTypeInput20240614Schema)
    .output(CreateEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeId: t.procedure
    .input(type({ eventTypeId: 'string' }))
    .output(GetEventTypeOutput20240614Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeId: t.procedure
    .input(type({ eventTypeId: 'number' }))
    .output(DeleteEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeId: t.procedure
    .input(
      type({
        eventTypeId: 'number',
        'lengthInMinutes?': 'number',
        'lengthInMinutesOptions?': type('string[]').describe(
          'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
        ),
        'title?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'bookingFields?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(NameDefaultFieldInput20240614Schema).or(
                                            EmailDefaultFieldInput20240614Schema,
                                          ),
                                        ).or(TitleDefaultFieldInput20240614Schema),
                                      ).or(LocationDefaultFieldInput20240614Schema),
                                    ).or(NotesDefaultFieldInput20240614Schema),
                                  ).or(GuestsDefaultFieldInput20240614Schema),
                                ).or(RescheduleReasonDefaultFieldInput20240614Schema),
                              ).or(PhoneFieldInput20240614Schema),
                            ).or(AddressFieldInput20240614Schema),
                          ).or(TextFieldInput20240614Schema),
                        ).or(NumberFieldInput20240614Schema),
                      ).or(TextAreaFieldInput20240614Schema),
                    ).or(SelectFieldInput20240614Schema),
                  ).or(MultiSelectFieldInput20240614Schema),
                ).or(MultiEmailFieldInput20240614Schema),
              ).or(CheckboxGroupFieldInput20240614Schema),
            ).or(RadioGroupFieldInput20240614Schema),
          ).or(BooleanFieldInput20240614Schema),
        )
          .array()
          .describe(
            'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
          ),
        'disableGuests?': type('boolean').describe(
          "If true, person booking this event can't add guests via their emails.",
        ),
        'slotInterval?': type('number').describe(
          'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
        ),
        'minimumBookingNotice?': type('number').describe(
          'Minimum number of minutes before the event that a booking can be made.',
        ),
        'beforeEventBuffer?': type('number').describe(
          'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
        ),
        'afterEventBuffer?': type('number').describe(
          'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
        ),
        'scheduleId?': type('number').describe(
          "If you want that this event has different schedule than user's default one you can specify it here.",
        ),
        'bookingLimitsCount?': type(BaseBookingLimitsCount20240614Schema)
          .or(Disabled20240614Schema)
          .describe('Limit how many times this event can be booked'),
        'bookerActiveBookingsLimit?': type(BookerActiveBookingsLimit20240614Schema)
          .or(Disabled20240614Schema)
          .describe('Limit the number of active bookings a booker can make for this event type.'),
        'onlyShowFirstAvailableSlot?': type('boolean').describe(
          'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
        ),
        'bookingLimitsDuration?': type(BaseBookingLimitsDuration20240614Schema)
          .or(Disabled20240614Schema)
          .describe('Limit total amount of time that this event can be booked'),
        'bookingWindow?': type(
          type(type(BusinessDaysWindow20240614Schema).or(CalendarDaysWindow20240614Schema)).or(
            RangeWindow20240614Schema,
          ),
        )
          .or(Disabled20240614Schema)
          .describe('Limit how far in the future this event can be booked'),
        'offsetStart?': type('number').describe(
          'Offset timeslots shown to bookers by a specified number of minutes',
        ),
        'bookerLayouts?': BookerLayouts20240614Schema.describe(
          'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
        ),
        'confirmationPolicy?': type(BaseConfirmationPolicy20240614Schema)
          .or(Disabled20240614Schema)
          .describe(
            'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
          ),
        'recurrence?': type(Recurrence20240614Schema)
          .or(Disabled20240614Schema)
          .describe('Create a recurring event type.'),
        'requiresBookerEmailVerification?': 'boolean',
        'hideCalendarNotes?': 'boolean',
        'lockTimeZoneToggleOnBookingPage?': 'boolean',
        'color?': EventTypeColor20240614Schema,
        'seats?': type(Seats20240614Schema)
          .or(Disabled20240614Schema)
          .describe('Create an event type with multiple seats.'),
        'customName?': type('string').describe(
          'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
        ),
        'destinationCalendar?': DestinationCalendar20240614Schema,
        'useDestinationCalendarEmail?': 'boolean',
        'hideCalendarEventDetails?': 'boolean',
        'successRedirectUrl?': type('string').describe(
          'A valid URL where the booker will redirect to, once the booking is completed successfully',
        ),
        'hideOrganizerEmail?': type('boolean').describe(
          "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
        ),
        'calVideoSettings?': CalVideoSettingsSchema.describe(
          'Cal video settings for the event type',
        ),
        'hidden?': 'boolean',
        'bookingRequiresAuthentication?': type('boolean').describe(
          'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
        ),
        'disableCancelling?': DisableCancelling20240614Schema.describe(
          'Settings for disabling cancelling of this event type.',
        ),
        'disableRescheduling?': DisableRescheduling20240614Schema.describe(
          'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
        ),
        'interfaceLanguage?': type
          .enumerated(
            '',
            'en',
            'ar',
            'az',
            'bg',
            'bn',
            'ca',
            'cs',
            'da',
            'de',
            'el',
            'es',
            'es-419',
            'eu',
            'et',
            'fi',
            'fr',
            'he',
            'hu',
            'it',
            'ja',
            'km',
            'ko',
            'nl',
            'no',
            'pl',
            'pt-BR',
            'pt',
            'ro',
            'ru',
            'sk-SK',
            'sr',
            'sv',
            'tr',
            'uk',
            'vi',
            'zh-CN',
            'zh-TW',
          )
          .describe(
            "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
          ),
        'allowReschedulingPastBookings?': type('boolean').describe(
          'Enabling this option allows for past events to be rescheduled.',
        ),
        'allowReschedulingCancelledBookings?': type('boolean').describe(
          'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
        ),
        'showOptimizedSlots?': type('boolean').describe(
          'Arrange time slots to optimize availability.',
        ),
        'locations?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(InputAddressLocation20240614Schema).or(InputLinkLocation20240614Schema),
                  ).or(InputIntegrationLocation20240614Schema),
                ).or(InputPhoneLocation20240614Schema),
              ).or(InputAttendeeAddressLocation20240614Schema),
            ).or(InputAttendeePhoneLocation20240614Schema),
          ).or(InputAttendeeDefinedLocation20240614Schema),
        )
          .array()
          .describe(
            'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
          ),
      }),
    )
    .output(UpdateEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      type({
        eventTypeId: 'number',
        'take?': 'number >= 1 & number <= 250',
        'skip?': 'number >= 0',
      }),
    )
    .output(EventTypeWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      type({
        eventTypeId: 'number',
        'payloadTemplate?': type('string').describe(
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        ),
        active: 'boolean',
        subscriberUrl: 'string',
        triggers: type(
          type.enumerated(
            'BOOKING_CREATED',
            'BOOKING_PAYMENT_INITIATED',
            'BOOKING_PAID',
            'BOOKING_RESCHEDULED',
            'BOOKING_REQUESTED',
            'BOOKING_CANCELLED',
            'BOOKING_REJECTED',
            'BOOKING_NO_SHOW_UPDATED',
            'FORM_SUBMITTED',
            'MEETING_ENDED',
            'MEETING_STARTED',
            'RECORDING_READY',
            'INSTANT_MEETING',
            'RECORDING_TRANSCRIPTION_GENERATED',
            'OOO_CREATED',
            'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
            'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
            'FORM_SUBMITTED_NO_EVENT',
            'DELEGATION_CREDENTIAL_ERROR',
            'WRONG_ASSIGNMENT_REPORT',
          ),
        ).array(),
        'secret?': 'string',
        'version?': type("'2021-10-20'").describe('The version of the webhook'),
      }),
    )
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(type({ eventTypeId: 'number' }))
    .output(DeleteManyWebhooksOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string', eventTypeId: 'number' }))
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string', eventTypeId: 'number' }))
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: 'string',
        eventTypeId: 'number',
        'payloadTemplate?': type('string').describe(
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        ),
        'active?': 'boolean',
        'subscriberUrl?': 'string',
        'triggers?': type(
          type.enumerated(
            'BOOKING_CREATED',
            'BOOKING_PAYMENT_INITIATED',
            'BOOKING_PAID',
            'BOOKING_RESCHEDULED',
            'BOOKING_REQUESTED',
            'BOOKING_CANCELLED',
            'BOOKING_REJECTED',
            'BOOKING_NO_SHOW_UPDATED',
            'FORM_SUBMITTED',
            'MEETING_ENDED',
            'MEETING_STARTED',
            'RECORDING_READY',
            'INSTANT_MEETING',
            'RECORDING_TRANSCRIPTION_GENERATED',
            'OOO_CREATED',
            'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
            'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
            'FORM_SUBMITTED_NO_EVENT',
            'DELEGATION_CREDENTIAL_ERROR',
            'WRONG_ASSIGNMENT_REPORT',
          ),
        ).array(),
        'secret?': 'string',
        'version?': type("'2021-10-20'").describe('The version of the webhook'),
      }),
    )
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(type({ eventTypeId: 'number' }))
    .output(GetPrivateLinksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(
      type({
        eventTypeId: 'number',
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date for time-based links'),
        'maxUsageCount?': type('number >= 1').describe(
          'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
        ),
      }),
    )
    .output(CreatePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(type({ eventTypeId: 'number', linkId: 'string' }))
    .output(DeletePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(
      type({
        eventTypeId: 'number',
        linkId: 'string',
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('New expiration date for time-based links'),
        'maxUsageCount?': type('number >= 1').describe(
          'New maximum number of times the link can be used',
        ),
      }),
    )
    .output(UpdatePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Me: t.procedure.output(GetMeOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2Me: t.procedure
    .input(UpdateManagedUserInputSchema)
    .output(UpdateMeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AuthOauth2ClientsClientId: t.procedure
    .input(type({ clientId: 'string' }))
    .output(OAuth2ClientResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AuthOauth2Token: t.procedure
    .input(
      type(
        type(type(OAuth2ExchangeConfidentialInputSchema).or(OAuth2ExchangePublicInputSchema)).or(
          OAuth2RefreshConfidentialInputSchema,
        ),
      ).or(OAuth2RefreshPublicInputSchema),
    )
    .output(OAuth2TokensDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure.output(GetSchedulesOutput20240611Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Schedules: t.procedure
    .input(CreateScheduleInput20240611Schema)
    .output(CreateScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SchedulesDefault: t.procedure.output(GetDefaultScheduleOutput20240611Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SchedulesScheduleId: t.procedure
    .input(type({ scheduleId: 'number' }))
    .output(GetScheduleOutput20240611Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(type({ scheduleId: 'number' }))
    .output(DeleteScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SchedulesScheduleId: t.procedure
    .input(
      type({
        scheduleId: 'string',
        'name?': 'string',
        'timeZone?': 'string',
        'availability?': type(ScheduleAvailabilityInput20240611Schema).array(),
        'isDefault?': 'boolean',
        'overrides?': type(ScheduleOverrideInput20240611Schema).array(),
      }),
    )
    .output(UpdateScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SelectedCalendars: t.procedure
    .input(SelectedCalendarsInputDtoSchema)
    .output(SelectedCalendarOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SelectedCalendars: t.procedure
    .input(
      type({
        integration: 'string',
        externalId: 'string',
        credentialId: 'string',
        'delegationCredentialId?': 'string',
      }),
    )
    .output(SelectedCalendarOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Slots: t.procedure
    .input(
      type({
        'bookingUidToReschedule?': 'string',
        start: 'string',
        end: 'string',
        'organizationSlug?': 'string',
        'teamSlug?': 'string',
        'username?': 'string',
        'eventTypeSlug?': 'string',
        'eventTypeId?': 'number',
        'usernames?': 'string',
        'format?': 'string',
        'duration?': 'number',
        'timeZone?': 'string',
      }),
    )
    .output(
      type(type({ '[string]': 'string[]' })).or(
        type({ '[string]': type(type({ 'start?': 'string', 'end?': 'string' })).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SlotsReservations: t.procedure
    .input(ReserveSlotInput20240904Schema)
    .output(ReserveSlotOutputResponse20240904Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SlotsReservationsUid: t.procedure
    .input(type({ uid: 'string' }))
    .output(GetReservedSlotOutput20240904Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SlotsReservationsUid: t.procedure
    .input(type({ uid: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SlotsReservationsUid: t.procedure
    .input(
      type({
        uid: 'string',
        eventTypeId: type('number').describe(
          'The ID of the event type for which slot should be reserved.',
        ),
        slotStart: type('string').describe(
          'ISO 8601 datestring in UTC timezone representing available slot.',
        ),
        'slotDuration?': type('number').describe(
          "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
        ),
        'reservationDuration?': type('number').describe(
          'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
        ),
      }),
    )
    .output(ReserveSlotOutputResponse20240904Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeConnect: t.procedure.output(StripConnectOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2StripeSave: t.procedure
    .input(type({ state: 'string', code: 'string' }))
    .output(StripCredentialsSaveOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeCheck: t.procedure.output(StripCredentialsCheckOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2VerifiedResourcesEmailsVerificationCodeRequest: t.procedure
    .input(RequestEmailVerificationInputSchema)
    .output(RequestEmailVerificationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesPhonesVerificationCodeRequest: t.procedure
    .input(RequestPhoneVerificationInputSchema)
    .output(RequestPhoneVerificationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesEmailsVerificationCodeVerify: t.procedure
    .input(VerifyEmailInputSchema)
    .output(UserVerifiedEmailOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesPhonesVerificationCodeVerify: t.procedure
    .input(VerifyPhoneInputSchema)
    .output(UserVerifiedPhoneOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmails: t.procedure
    .input(type({ 'take?': 'number >= 1 & number <= 250', 'skip?': 'number >= 0' }))
    .output(UserVerifiedEmailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhones: t.procedure
    .input(type({ 'take?': 'number >= 1 & number <= 250', 'skip?': 'number >= 0' }))
    .output(UserVerifiedPhonesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmailsId: t.procedure
    .input(type({ id: 'number' }))
    .output(UserVerifiedEmailOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhonesId: t.procedure
    .input(type({ id: 'number' }))
    .output(UserVerifiedPhoneOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(type({ 'take?': 'number >= 1 & number <= 250', 'skip?': 'number >= 0' }))
    .output(UserWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(CreateWebhookInputDtoSchema)
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(UserWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: 'string',
        'payloadTemplate?': type('string').describe(
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        ),
        'active?': 'boolean',
        'subscriberUrl?': 'string',
        'triggers?': type(
          type.enumerated(
            'BOOKING_CREATED',
            'BOOKING_PAYMENT_INITIATED',
            'BOOKING_PAID',
            'BOOKING_RESCHEDULED',
            'BOOKING_REQUESTED',
            'BOOKING_CANCELLED',
            'BOOKING_REJECTED',
            'BOOKING_NO_SHOW_UPDATED',
            'FORM_SUBMITTED',
            'MEETING_ENDED',
            'MEETING_STARTED',
            'RECORDING_READY',
            'INSTANT_MEETING',
            'RECORDING_TRANSCRIPTION_GENERATED',
            'OOO_CREATED',
            'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
            'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
            'FORM_SUBMITTED_NO_EVENT',
            'DELEGATION_CREDENTIAL_ERROR',
            'WRONG_ASSIGNMENT_REPORT',
          ),
        ).array(),
        'secret?': 'string',
        'version?': type("'2021-10-20'").describe('The version of the webhook'),
      }),
    )
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
