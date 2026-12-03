import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  OAuth2ClientResponseDtoSchema,
  OAuth2ExchangeConfidentialInputSchema,
  OAuth2ExchangePublicInputSchema,
  OAuth2RefreshConfidentialInputSchema,
  OAuth2RefreshPublicInputSchema,
  OAuth2TokensDtoSchema,
  GetManagedUsersOutputSchema,
  CreateManagedUserInputSchema,
  CreateManagedUserOutputSchema,
  GetManagedUserOutputSchema,
  UpdateManagedUserInputSchema,
  KeysResponseDtoSchema,
  CreateOAuthClientInputSchema,
  CreateOAuthClientResponseDtoSchema,
  GetOAuthClientsResponseDtoSchema,
  GetOAuthClientResponseDtoSchema,
  UpdateOAuthClientInputSchema,
  RefreshTokenInputSchema,
  RefreshApiKeyInputSchema,
  RefreshApiKeyOutputSchema,
  CreateEventTypeInput20240614Schema,
  CreateEventTypeOutput20240614Schema,
  GetEventTypeOutput20240614Schema,
  GetEventTypesOutput20240614Schema,
  UpdateEventTypeInput20240614Schema,
  UpdateEventTypeOutput20240614Schema,
  DeleteEventTypeOutput20240614Schema,
  SelectedCalendarsInputDtoSchema,
  SelectedCalendarOutputResponseDtoSchema,
  StripConnectOutputResponseDtoSchema,
  StripCredentialsSaveOutputResponseDtoSchema,
  StripCredentialsCheckOutputResponseDtoSchema,
  CreateScheduleInput20240611Schema,
  CreateScheduleOutput20240611Schema,
  GetDefaultScheduleOutput20240611Schema,
  GetScheduleOutput20240611Schema,
  GetSchedulesOutput20240611Schema,
  UpdateScheduleInput20240611Schema,
  UpdateScheduleOutput20240611Schema,
  DeleteScheduleOutput20240611Schema,
  CreatePrivateLinkInputSchema,
  CreatePrivateLinkOutputSchema,
  GetPrivateLinksOutputSchema,
  UpdatePrivateLinkBodySchema,
  UpdatePrivateLinkOutputSchema,
  DeletePrivateLinkOutputSchema,
  GetMeOutputSchema,
  UpdateMeOutputSchema,
  CreateIcsFeedInputDtoSchema,
  CreateIcsFeedOutputResponseDtoSchema,
  GetBusyTimesOutputSchema,
  ConnectedCalendarsOutputSchema,
  CreateCalendarCredentialsInputSchema,
  DeleteCalendarCredentialsInputBodyDtoSchema,
  DeletedCalendarCredentialsOutputResponseDtoSchema,
  CreateBookingInput20240813Schema,
  CreateRecurringBookingInput20240813Schema,
  CreateBookingOutput20240813Schema,
  GetBookingOutput20240813Schema,
  GetBookingRecordingsOutputSchema,
  GetBookingTranscriptsOutputSchema,
  GetBookingsOutput20240813Schema,
  RescheduleBookingInput20240813Schema,
  RescheduleSeatedBookingInput20240813Schema,
  RescheduleBookingOutput20240813Schema,
  CancelBookingInput20240813Schema,
  CancelSeatedBookingInput20240813Schema,
  CancelBookingOutput20240813Schema,
  MarkAbsentBookingInput20240813Schema,
  MarkAbsentBookingOutput20240813Schema,
  ReassignBookingOutput20240813Schema,
  ReassignToUserBookingInput20240813Schema,
  DeclineBookingInput20240813Schema,
  CalendarLinksOutput20240813Schema,
  BookingReferencesOutput20240813Schema,
  GetBookingVideoSessionsOutputSchema,
  GetBookingAttendeesOutput20240813Schema,
  GetBookingAttendeeOutput20240813Schema,
  AddAttendeeInput20240813Schema,
  AddAttendeeOutput20240813Schema,
  RemoveAttendeeOutput20240813Schema,
  AddGuestsInput20240813Schema,
  AddGuestsOutput20240813Schema,
  UpdateBookingLocationInput20240813Schema,
  UpdateBookingLocationOutput20240813Schema,
  ReserveSlotInput20240904Schema,
  ReserveSlotOutputResponse20240904Schema,
  GetReservedSlotOutput20240904Schema,
  CreateWebhookInputDtoSchema,
  UserWebhookOutputResponseDtoSchema,
  UpdateWebhookInputDtoSchema,
  UserWebhooksOutputResponseDtoSchema,
  EventTypeWebhookOutputResponseDtoSchema,
  EventTypeWebhooksOutputResponseDtoSchema,
  DeleteManyWebhooksOutputResponseDtoSchema,
  OAuthClientWebhookOutputResponseDtoSchema,
  OAuthClientWebhooksOutputResponseDtoSchema,
  DestinationCalendarsInputBodyDtoSchema,
  DestinationCalendarsOutputResponseDtoSchema,
  ConferencingAppOutputResponseDtoSchema,
  GetConferencingAppsOauthUrlResponseDtoSchema,
  ConferencingAppsOutputResponseDtoSchema,
  SetDefaultConferencingAppOutputResponseDtoSchema,
  GetDefaultConferencingAppOutputResponseDtoSchema,
  DisconnectConferencingAppOutputResponseDtoSchema,
  ListConnectionsOutputSchema,
  ListUnifiedCalendarEventsOutputSchema,
  CreateUnifiedCalendarEventInputSchema,
  GetUnifiedCalendarEventOutputSchema,
  UpdateUnifiedCalendarEventInputSchema,
  RequestEmailVerificationInputSchema,
  RequestEmailVerificationOutputSchema,
  RequestPhoneVerificationInputSchema,
  RequestPhoneVerificationOutputSchema,
  VerifyEmailInputSchema,
  UserVerifiedEmailOutputSchema,
  VerifyPhoneInputSchema,
  UserVerifiedPhoneOutputSchema,
  UserVerifiedEmailsOutputSchema,
  UserVerifiedPhonesOutputSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/api-keys/refresh',
    describeRoute({
      operationId: 'ApiKeysController_refresh',
      summary: 'Refresh API Key',
      description:
        'Generate a new API key and delete the current one. Provide API key to refresh as a Bearer token in the Authorization header (e.g. "Authorization: Bearer <apiKey>").',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefreshApiKeyOutputSchema)),
            },
          },
        },
      },
      tags: ['Api Keys'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RefreshApiKeyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings',
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getBookings',
      summary: 'Get all bookings',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingsOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_createBooking',
      summary: 'Create a booking',
      description:
        "\n      POST /v2/bookings is used to create regular bookings, recurring bookings and instant bookings. The request bodies for all 3 are almost the same except:\n      If eventTypeId in the request body is id of a regular event, then regular booking is created.\n\n      If it is an id of a recurring event type, then recurring booking is created.\n\n      Meaning that the request bodies are equal but the outcome depends on what kind of event type it is with the goal of making it as seamless for developers as possible.\n\n      The start needs to be in UTC aka if the timezone is GMT+2 in Rome and meeting should start at 11, then UTC time should have hours 09:00 aka without time zone.\n\n      Finally, there are 2 ways to book an event type belonging to an individual user:\n      1. Provide `eventTypeId` in the request body.\n      2. Provide `eventTypeSlug` and `username` and optionally `organizationSlug` if the user with the username is within an organization.\n\n      And 2 ways to book and event type belonging to a team:\n      1. Provide `eventTypeId` in the request body.\n      2. Provide `eventTypeSlug` and `teamSlug` and optionally `organizationSlug` if the team with the teamSlug is within an organization.\n\n      If you are creating a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      For event types that have SMS reminders enabled, you need to pass the attendee's phone number in the request body via `attendee.phoneNumber` (e.g., \"+19876543210\" in international format). This is an optional field, but becomes required when SMS reminders are enabled for the event type. For the complete attendee object structure, see the attendee schema in the `/docs` Swagger endpoint.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator(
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/by-seat/:seatUid',
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getBookingBySeatUid',
      summary: 'Get a booking by seat UID',
      description:
        "Get a seated booking by its seat reference UID. This is useful when you have a seatUid from a seated booking and want to retrieve the full booking details.\n\n      If you are fetching a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ seatUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getBooking',
      summary: 'Get a booking',
      description:
        "`:bookingUid` can be\n\n      1. uid of a normal booking\n\n      2. uid of one of the recurring booking recurrences\n\n      3. uid of recurring booking which will return an array of all recurring booking recurrences (stored as recurringBookingUid on one of the individual recurrences).\n\n      If you are fetching a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getBookingRecordings',
      summary: 'Get all the recordings for the booking',
      description:
        'Fetches all the recordings for the booking `:bookingUid`. Requires authentication and proper authorization. Access is granted if you are the booking organizer, team admin or org admin/owner.\n\n    <Note>cal-api-version: `2024-08-13` is required in the request header.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingRecordingsOutputSchema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getBookingTranscripts',
      summary: 'Get Cal Video real time transcript download links for the booking',
      description:
        'Fetches all the transcript download links for the booking `:bookingUid`\n\n    <Note>\n    Transcripts are generated when clicking "Transcribe" during a Cal Video meeting. Download links are valid for 1 hour only - make a new request to generate fresh links after expiration.\n\n    Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.\n    </Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingTranscriptsOutputSchema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_rescheduleBooking',
      summary: 'Reschedule a booking',
      description:
        'Reschedule a booking or seated booking\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RescheduleBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_cancelBooking',
      summary: 'Cancel a booking',
      description:
        ':bookingUid can be :bookingUid of an usual booking, individual recurrence or recurring booking to cancel all recurrences.\n\n    \nCancelling normal bookings:\n    If the booking is not seated and not recurring, simply pass :bookingUid in the request URL `/bookings/:bookingUid/cancel` and optionally cancellationReason in the request body `{"cancellationReason": "Will travel"}`.\n\n    \nCancelling seated bookings:\n    It is possible to cancel specific seat within a booking as an attendee or all of the seats as the host.\n    \n1. As an attendee - provide :bookingUid in the request URL `/bookings/:bookingUid/cancel` and seatUid in the request body `{"seatUid": "123-123-123"}` . This will remove this particular attendance from the booking.\n    \n2. As the host or org admin of host - host can cancel booking for all attendees aka for every seat, this also applies to org admins. Provide :bookingUid in the request URL `/bookings/:bookingUid/cancel` and cancellationReason in the request body `{"cancellationReason": "Will travel"}` and `Authorization: Bearer token` request header where token is event type owner (host) credential. This will cancel the booking for all attendees.\n\n    \nCancelling recurring seated bookings:\n    For recurring seated bookings it is not possible to cancel all of them with 1 call\n    like with non-seated recurring bookings by providing recurring bookind uid - you have to cancel each recurrence booking by its bookingUid + seatUid.\n\n    If you are cancelling a seated booking for an event type with \'show attendees\' disabled, then to retrieve attendees in the response either set \'show attendees\' to true on event type level or\n    you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/mark-absent',
    describeRoute({
      operationId: 'BookingsController_2024_08_13_markNoShow',
      summary: 'Mark a booking absence',
      description:
        'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MarkAbsentBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(MarkAbsentBookingInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/reassign',
    describeRoute({
      operationId: 'BookingsController_2024_08_13_reassignBooking',
      summary: 'Reassign a booking to auto-selected host',
      description:
        'Currently only supports reassigning host for round robin bookings. The provided authorization header refers to the owner of the booking.\n\n       <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReassignBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_reassignBookingToUser',
      summary: 'Reassign a booking to a specific host',
      description:
        'Currently only supports reassigning host for round robin bookings. The provided authorization header refers to the owner of the booking.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReassignBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ReassignToUserBookingInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/confirm',
    describeRoute({
      operationId: 'BookingsController_2024_08_13_confirmBooking',
      summary: 'Confirm a booking',
      description:
        'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_declineBooking',
      summary: 'Decline a booking',
      description:
        'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(DeclineBookingInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/calendar-links',
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getCalendarLinks',
      summary: "Get 'Add to Calendar' links for a booking",
      description:
        'Retrieve calendar links for a booking that can be used to add the event to various calendar services. Returns links for Google Calendar, Microsoft Office, Microsoft Outlook, and a downloadable ICS file.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CalendarLinksOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getBookingReferences',
      summary: 'Get booking references',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BookingReferencesOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'BookingsController_2024_08_13_getVideoSessions',
      summary: 'Get Video Meeting Sessions. Only supported for Cal Video',
      description:
        'Requires authentication and proper authorization. Access is granted if you are the booking organizer, team admin or org admin/owner.\n\n    <Note>cal-api-version: `2024-08-13` is required in the request header.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingVideoSessionsOutputSchema)),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'BookingLocationController_2024_08_13_updateBookingLocation',
      summary: 'Update booking location for an existing booking',
      description:
        'Updates the location for an existing booking.\n\n**Integration Fallback Behavior:**\n- **Google Meet**: Requires Google Calendar to be connected. If the booking has no Google Calendar event, it will automatically fall back to Cal Video.\n- **MS Teams**: If Office 365 Calendar is connected, generates the meeting link via calendar. Otherwise, uses the MS Teams video integration directly.\n\n<Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateBookingLocationOutput20240813Schema),
              ),
            },
          },
        },
      },
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateBookingLocationInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees',
    describeRoute({
      operationId: 'BookingAttendeesController_2024_08_13_getBookingAttendees',
      summary: 'Get all attendees for a booking',
      description:
        'Retrieve all attendees for a specific booking by its UID.\n    \n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingAttendeesOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings / Attendees'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/attendees',
    describeRoute({
      operationId: 'BookingAttendeesController_2024_08_13_addAttendee',
      summary: 'Add an attendee to a booking',
      description:
        "Add a new attendee to an existing booking by its UID.\n\n      **Side effects:**\n      - The booking's attendee list is updated in the database\n      - The calendar event is updated on connected calendars (Google Calendar, Outlook, etc.) to include the new attendee\n      - An email notification is sent to the new attendee with the booking details\n\n      **Permissions:**\n      - The authenticated user must be either the booking organizer, an existing attendee, or have the `booking.update` permission for the team\n\n      <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n      ",
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddAttendeeOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings / Attendees'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddAttendeeInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    describeRoute({
      operationId: 'BookingAttendeesController_2024_08_13_getBookingAttendee',
      summary: 'Get a specific attendee for a booking',
      description:
        'Retrieve a specific attendee by their ID for a booking identified by its UID.\n        \n      <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n      ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBookingAttendeeOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings / Attendees'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bookings/:bookingUid/attendees/:attendeeId',
    describeRoute({
      operationId: 'BookingAttendeesController_2024_08_13_removeAttendee',
      summary: 'Remove an attendee from a booking',
      description:
        'Remove an attendee from an existing booking by their attendee ID. The primary attendee (first attendee) cannot be removed — to remove them, cancel the booking instead. The removed attendee will receive a cancellation email notification.\n\n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveAttendeeOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings / Attendees'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:bookingUid/guests',
    describeRoute({
      operationId: 'BookingGuestsController_2024_08_13_addGuests',
      summary: 'Add guests to an existing booking',
      description:
        'Add one or more guests to an existing booking. Maximum 10 guests per request, with a limit of 30 total guests per booking.\n    \n    **Rate Limiting:**\n    This endpoint is rate limited to 5 requests per minute to prevent abuse.\n    \n    **Email Notifications:**\n    When guests are added, the following notifications are sent (unless disabled by event type settings):\n    \n    - **Organizer & Team Members:** Receive an "Add Guests" notification email informing them that new guests have been added to the booking.\n    \n    - **New Guests:** Receive a "Scheduled Event" email with full booking details and calendar invite. If they have a phone number, they also receive an SMS notification.\n    \n    - **Existing Guests:** Receive an "Add Guests" notification email informing them that additional guests have been added to the booking.\n    \n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddGuestsOutput20240813Schema)),
            },
          },
        },
      },
      tags: ['Bookings / Guests'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddGuestsInput20240813Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_listConnections',
      summary: 'List calendar connections',
      description:
        'Returns all calendar connections for the authenticated user (Google, Office 365, Apple). Use connectionId in connection-scoped endpoints. Note: Event CRUD (list/create/get/update/delete events) is currently only supported for Google Calendar connections; other types will return 400.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListConnectionsOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_listConnectionEvents',
      summary: 'List events for a connection',
      description:
        'List events in a date range for a specific calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListUnifiedCalendarEventsOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/connections/:connectionId/events',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_createConnectionEvent',
      summary: 'Create event on a connection',
      description:
        'Create a new event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_getConnectionEvent',
      summary: 'Get event for a connection',
      description:
        'Get a single event by ID for the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_deleteConnectionEvent',
      summary: 'Delete event for a connection',
      description:
        'Delete/cancel an event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
      responses: { '204': { description: '' } },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_updateConnectionEvent',
      summary: 'Update event for a connection',
      description:
        'Update an event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/connections/:connectionId/freebusy',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_getConnectionFreeBusy',
      summary: 'Get free/busy for a connection',
      description: 'Get busy time slots for the specified calendar connection.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBusyTimesOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events/:eventUid',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_getCalendarEventDetails',
      summary: 'Get meeting details from calendar',
      description:
        'Returns detailed information about a meeting including attendance metrics. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use GET /connections/{connectionId}/events/{eventId}.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/calendars/:calendar/events/:eventUid',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_deleteCalendarEvent',
      summary: 'Delete a calendar event',
      description:
        "Delete/cancel an event on the authenticated user's calendar. Currently only Google Calendar is supported.",
      responses: { '204': { description: '' } },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['google', 'office365', 'apple']),
          eventUid: Schema.String,
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/events/:eventUid',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_updateCalendarEvent',
      summary: 'Update meeting details in calendar',
      description:
        'Updates event information in the specified calendar provider. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use PATCH /connections/{connectionId}/events/{eventId}.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/event/:eventUid',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_getCalendarEventDetails',
      summary: 'Get meeting details from calendar',
      description:
        'Returns detailed information about a meeting including attendance metrics. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use GET /connections/{connectionId}/events/{eventId}.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/calendars/:calendar/event/:eventUid',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_updateCalendarEvent',
      summary: 'Update meeting details in calendar',
      description:
        'Updates event information in the specified calendar provider. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use PATCH /connections/{connectionId}/events/{eventId}.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/events',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_listCalendarEvents',
      summary: 'List calendar events',
      description:
        "List events in a date range for the authenticated user's calendar. Currently only Google Calendar is supported.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListUnifiedCalendarEventsOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
      ),
    ),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/events',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_createCalendarEvent',
      summary: 'Create a calendar event',
      description:
        "Create a new event on the authenticated user's calendar. Currently only Google Calendar is supported.",
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateUnifiedCalendarEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/freebusy',
    describeRoute({
      operationId: 'CalUnifiedCalendarsController_getFreeBusy',
      summary: 'Get free/busy times',
      description:
        "Get busy time slots for the authenticated user's selected calendars in the given date range. Currently only Google Calendar is supported.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBusyTimesOutputSchema)),
            },
          },
        },
      },
      tags: ['Cal Unified Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/ics-feed/save',
    describeRoute({
      operationId: 'CalendarsController_createIcsFeed',
      summary: 'Save an ICS feed',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateIcsFeedOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateIcsFeedInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/ics-feed/check',
    describeRoute({
      operationId: 'CalendarsController_checkIcsFeed',
      summary: 'Check an ICS feed',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/busy-times',
    describeRoute({
      operationId: 'CalendarsController_getBusyTimes',
      summary: 'Get busy times',
      description:
        'Get busy times from a calendar. Example request URL is `https://api.cal.com/v2/calendars/busy-times?timeZone=Europe%2FMadrid&dateFrom=2024-12-18&dateTo=2024-12-18&calendarsToLoad[0][credentialId]=135&calendarsToLoad[0][externalId]=skrauciz%40gmail.com`. Note: loggedInUsersTz is deprecated, use timeZone instead.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBusyTimesOutputSchema)),
            },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars',
    describeRoute({
      operationId: 'CalendarsController_getCalendars',
      summary: 'Get all calendars',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectedCalendarsOutputSchema)),
            },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/connect',
    describeRoute({
      operationId: 'CalendarsController_redirect',
      summary: 'Get OAuth connect URL',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['office365', 'google']) }),
      ),
    ),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/save',
    describeRoute({
      operationId: 'CalendarsController_save',
      summary: 'Save Google or Outlook calendar credentials',
      responses: { '200': { description: '' } },
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['office365', 'google']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/credentials',
    describeRoute({
      operationId: 'CalendarsController_syncCredentials',
      summary: 'Save Apple calendar credentials',
      responses: { '201': { description: '' } },
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ calendar: Schema.Literal('apple') })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCalendarCredentialsInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendars/:calendar/check',
    describeRoute({
      operationId: 'CalendarsController_check',
      summary: 'Check a calendar connection',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/calendars/:calendar/disconnect',
    describeRoute({
      operationId: 'CalendarsController_deleteCalendarCredentials',
      summary: 'Disconnect a calendar',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeletedCalendarCredentialsOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DeleteCalendarCredentialsInputBodyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/connect',
    describeRoute({
      operationId: 'ConferencingController_connect',
      summary: 'Connect your conferencing application',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConferencingAppOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Conferencing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literal('google-meet') })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/auth-url',
    describeRoute({
      operationId: 'ConferencingController_redirect',
      summary: 'Get OAuth conferencing app auth URL',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetConferencingAppsOauthUrlResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Conferencing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literals(['zoom', 'msteams']) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ returnTo: Schema.String, onErrorReturnTo: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/:app/oauth/callback',
    describeRoute({
      operationId: 'ConferencingController_save',
      summary: 'Conferencing app OAuth callback',
      responses: { '200': { description: '' } },
      tags: ['Conferencing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literals(['zoom', 'msteams']) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing',
    describeRoute({
      operationId: 'ConferencingController_listInstalledConferencingApps',
      summary: 'List your conferencing applications',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConferencingAppsOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Conferencing'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/conferencing/:app/default',
    describeRoute({
      operationId: 'ConferencingController_default',
      summary: 'Set your default conferencing application',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SetDefaultConferencingAppOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Conferencing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/conferencing/default',
    describeRoute({
      operationId: 'ConferencingController_getDefault',
      summary: 'Get your default conferencing application',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetDefaultConferencingAppOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Conferencing'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/conferencing/:app/disconnect',
    describeRoute({
      operationId: 'ConferencingController_disconnect',
      summary: 'Disconnect your conferencing application',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DisconnectConferencingAppOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Conferencing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams']) }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users',
    describeRoute({
      operationId: 'OAuthClientUsersController_getManagedUsers',
      summary: 'Get all managed users',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetManagedUsersOutputSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users',
    describeRoute({
      operationId: 'OAuthClientUsersController_createUser',
      summary: 'Create a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateManagedUserOutputSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateManagedUserInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/users/:userId',
    describeRoute({
      operationId: 'OAuthClientUsersController_getUserById',
      summary: 'Get a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetManagedUserOutputSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/users/:userId',
    describeRoute({
      operationId: 'OAuthClientUsersController_deleteUser',
      summary: 'Delete a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetManagedUserOutputSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/users/:userId',
    describeRoute({
      operationId: 'OAuthClientUsersController_updateUser',
      summary: 'Update a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetManagedUserOutputSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateManagedUserInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/users/:userId/force-refresh',
    describeRoute({
      operationId: 'OAuthClientUsersController_forceRefresh',
      summary: 'Force refresh tokens',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning> If you have lost managed user access or refresh token, then you can get new ones by using OAuth credentials. Access token is valid for 60 minutes and refresh token for 1 year. Make sure to store them in your database, for example, in your User database model `calAccessToken` and `calRefreshToken` fields.\nResponse also contains `accessTokenExpiresAt` and `refreshTokenExpiresAt` fields, but if you decode the jwt token the payload will contain `clientId` (OAuth client ID), `ownerId` (user to whom token belongs ID), `iat` (issued at time) and `expiresAt` (when does the token expire) fields.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KeysResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/:clientId/refresh',
    describeRoute({
      operationId: 'OAuthFlowController_refreshTokens',
      summary: 'Refresh managed user tokens',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning> If managed user access token is expired then get a new one using this endpoint - it will also refresh the refresh token, because we use\n    "refresh token rotation" mechanism. Access token is valid for 60 minutes and refresh token for 1 year. Make sure to store them in your database, for example, in your User database model `calAccessToken` and `calRefreshToken` fields.\nResponse also contains `accessTokenExpiresAt` and `refreshTokenExpiresAt` fields, but if you decode the jwt token the payload will contain `clientId` (OAuth client ID), `ownerId` (user to whom token belongs ID), `iat` (issued at time) and `expiresAt` (when does the token expire) fields.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KeysResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Managed Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(RefreshTokenInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks',
    describeRoute({
      operationId: 'OAuthClientWebhooksController_getOAuthClientWebhooks',
      summary: 'Get all webhooks',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OAuthClientWebhooksOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients/:clientId/webhooks',
    describeRoute({
      operationId: 'OAuthClientWebhooksController_createOAuthClientWebhook',
      summary: 'Create a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks',
    describeRoute({
      operationId: 'OAuthClientWebhooksController_deleteAllOAuthClientWebhooks',
      summary: 'Delete all webhooks',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteManyWebhooksOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    describeRoute({
      operationId: 'OAuthClientWebhooksController_getOAuthClientWebhook',
      summary: 'Get a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    describeRoute({
      operationId: 'OAuthClientWebhooksController_deleteOAuthClientWebhook',
      summary: 'Delete a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId/webhooks/:webhookId',
    describeRoute({
      operationId: 'OAuthClientWebhooksController_updateOAuthClientWebhook',
      summary: 'Update a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Deprecated: Platform / Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients',
    describeRoute({
      operationId: 'OAuthClientsController_getOAuthClients',
      summary: 'Get all OAuth clients',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetOAuthClientsResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform OAuth Clients'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth-clients',
    describeRoute({
      operationId: 'OAuthClientsController_createOAuthClient',
      summary: 'Create an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '201': {
          description: 'Create an OAuth client',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateOAuthClientResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform OAuth Clients'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateOAuthClientInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth-clients/:clientId',
    describeRoute({
      operationId: 'OAuthClientsController_getOAuthClientById',
      summary: 'Get an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform OAuth Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth-clients/:clientId',
    describeRoute({
      operationId: 'OAuthClientsController_deleteOAuthClient',
      summary: 'Delete an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform OAuth Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/oauth-clients/:clientId',
    describeRoute({
      operationId: 'OAuthClientsController_updateOAuthClient',
      summary: 'Update an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Deprecated: Platform OAuth Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateOAuthClientInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/destination-calendars',
    describeRoute({
      operationId: 'DestinationCalendarsController_updateDestinationCalendars',
      summary: 'Update destination calendars',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DestinationCalendarsOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Destination Calendars'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DestinationCalendarsInputBodyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types',
    describeRoute({
      operationId: 'EventTypesController_2024_06_14_getEventTypes',
      summary: 'Get all event types',
      description:
        'Hidden event types are returned only if authentication is provided and it belongs to the event type owner.\n      \n      Use the optional `sortCreatedAt` query parameter to order results by creation date (by ID). Accepts "asc" (oldest first) or "desc" (newest first). When not provided, no explicit ordering is applied.\n      \n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetEventTypesOutput20240614Schema)),
            },
          },
        },
      },
      tags: ['Event Types'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'EventTypesController_2024_06_14_createEventType',
      summary: 'Create an event type',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateEventTypeOutput20240614Schema)),
            },
          },
        },
      },
      tags: ['Event Types'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateEventTypeInput20240614Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId',
    describeRoute({
      operationId: 'EventTypesController_2024_06_14_getEventTypeById',
      summary: 'Get an event type',
      description:
        "<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    \n    Access control: This endpoint fetches an event type by ID and returns it only if the authenticated user is authorized. Authorization is granted to:\n    - System admins\n    - The event type owner\n    - Hosts of the event type or users assigned to the event type\n    - Team admins/owners of the team that owns the team event type\n    - Organization admins/owners of the event type owner's organization\n    - Organization admins/owners of the team's parent organization\n\n    Note: Update and delete endpoints remain restricted to the event type owner only.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetEventTypeOutput20240614Schema)),
            },
          },
        },
      },
      tags: ['Event Types'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'EventTypesController_2024_06_14_deleteEventType',
      summary: 'Delete an event type',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteEventTypeOutput20240614Schema)),
            },
          },
        },
      },
      tags: ['Event Types'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'EventTypesController_2024_06_14_updateEventType',
      summary: 'Update an event type',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateEventTypeOutput20240614Schema)),
            },
          },
        },
      },
      tags: ['Event Types'],
    }),
    validator(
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
    validator(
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
    validator('json', Schema.toStandardSchemaV1(UpdateEventTypeInput20240614Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks',
    describeRoute({
      operationId: 'EventTypeWebhooksController_getEventTypeWebhooks',
      summary: 'Get all webhooks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeWebhooksOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Event Types / Webhooks'],
    }),
    validator(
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
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/webhooks',
    describeRoute({
      operationId: 'EventTypeWebhooksController_createEventTypeWebhook',
      summary: 'Create a webhook',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Event Types / Webhooks'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks',
    describeRoute({
      operationId: 'EventTypeWebhooksController_deleteAllEventTypeWebhooks',
      summary: 'Delete all webhooks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteManyWebhooksOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Event Types / Webhooks'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    describeRoute({
      operationId: 'EventTypeWebhooksController_getEventTypeWebhook',
      summary: 'Get a webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Event Types / Webhooks'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    describeRoute({
      operationId: 'EventTypeWebhooksController_deleteEventTypeWebhook',
      summary: 'Delete a webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Event Types / Webhooks'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/webhooks/:webhookId',
    describeRoute({
      operationId: 'EventTypeWebhooksController_updateEventTypeWebhook',
      summary: 'Update a webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Event Types / Webhooks'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/event-types/:eventTypeId/private-links',
    describeRoute({
      operationId: 'EventTypesPrivateLinksController_getPrivateLinks',
      summary: 'Get all private links for an event type',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPrivateLinksOutputSchema)),
            },
          },
        },
      },
      tags: ['Event Types Private Links'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/event-types/:eventTypeId/private-links',
    describeRoute({
      operationId: 'EventTypesPrivateLinksController_createPrivateLink',
      summary: 'Create a private link for an event type',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePrivateLinkOutputSchema)),
            },
          },
        },
      },
      tags: ['Event Types Private Links'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreatePrivateLinkInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    describeRoute({
      operationId: 'EventTypesPrivateLinksController_deletePrivateLink',
      summary: 'Delete a private link for an event type',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletePrivateLinkOutputSchema)),
            },
          },
        },
      },
      tags: ['Event Types Private Links'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/event-types/:eventTypeId/private-links/:linkId',
    describeRoute({
      operationId: 'EventTypesPrivateLinksController_updatePrivateLink',
      summary: 'Update a private link for an event type',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdatePrivateLinkOutputSchema)),
            },
          },
        },
      },
      tags: ['Event Types Private Links'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdatePrivateLinkBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/me',
    describeRoute({
      operationId: 'MeController_getMe',
      summary: 'Get my profile',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetMeOutputSchema)) },
          },
        },
      },
      tags: ['Me'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/me',
    describeRoute({
      operationId: 'MeController_updateMe',
      summary: 'Update my profile',
      description:
        "Updates the authenticated user's profile. Email changes require verification and the primary email stays unchanged until verification completes, unless the new email is already a verified secondary email or the user is platform-managed.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateMeOutputSchema)),
            },
          },
        },
      },
      tags: ['Me'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateManagedUserInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/auth/oauth2/clients/:clientId',
    describeRoute({
      operationId: 'OAuth2Controller_getClient',
      summary: 'Get OAuth2 client',
      description: 'Returns the OAuth2 client information for the given client ID',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuth2ClientResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['OAuth2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/auth/oauth2/token',
    describeRoute({
      operationId: 'OAuth2Controller_token',
      summary: 'Exchange authorization code or refresh token for tokens',
      description:
        "RFC 6749-compliant token endpoint. Pass client_id in the request body (Section 2.3.1). Use grant_type 'authorization_code' to exchange an auth code for tokens, or 'refresh_token' to refresh an access token. Accepts both application/x-www-form-urlencoded (standard per RFC 6749 Section 4.1.3) and application/json content types.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuth2TokensDtoSchema)),
            },
          },
        },
      },
      tags: ['OAuth2'],
    }),
    validator(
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
    describeRoute({
      operationId: 'SchedulesController_2024_06_11_getSchedules',
      summary: 'Get all schedules',
      description:
        'Get all schedules of the authenticated user.\n    \n     <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSchedulesOutput20240611Schema)),
            },
          },
        },
      },
      tags: ['Schedules'],
    }),
    validator(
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
    describeRoute({
      operationId: 'SchedulesController_2024_06_11_createSchedule',
      summary: 'Create a schedule',
      description:
        '\n      Create a schedule for the authenticated user.\n\n      The point of creating schedules is for event types to be available at specific times.\n\n      The first goal of schedules is to have a default schedule. If you are platform customer and created managed users, then it is important to note that each managed user should have a default schedule.\n      1. If you passed `timeZone` when creating managed user, then the default schedule from Monday to Friday from 9AM to 5PM will be created with that timezone. The managed user can then change the default schedule via the `AvailabilitySettings` atom.\n      2. If you did not, then we assume you want the user to have this specific schedule right away. You should create a default schedule by specifying\n      `"isDefault": true` in the request body. Until the user has a default schedule the user can\'t be booked nor manage their schedule via the AvailabilitySettings atom.\n\n      The second goal of schedules is to create another schedule that event types can point to. This is useful for when an event is booked because availability is not checked against the default schedule but instead against that specific schedule.\n      After creating a non-default schedule, you can update an event type to point to that schedule via the PATCH `event-types/{eventTypeId}` endpoint.\n\n      When specifying start time and end time for each day use the 24 hour format e.g. 08:00, 15:00 etc.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateScheduleOutput20240611Schema)),
            },
          },
        },
      },
      tags: ['Schedules'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CreateScheduleInput20240611Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/default',
    describeRoute({
      operationId: 'SchedulesController_2024_06_11_getDefaultSchedule',
      summary: 'Get default schedule',
      description:
        'Get the default schedule of the authenticated user.\n    \n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDefaultScheduleOutput20240611Schema)),
            },
          },
        },
      },
      tags: ['Schedules'],
    }),
    validator(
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
    describeRoute({
      operationId: 'SchedulesController_2024_06_11_getSchedule',
      summary: 'Get a schedule',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetScheduleOutput20240611Schema)),
            },
          },
        },
      },
      tags: ['Schedules'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'SchedulesController_2024_06_11_deleteSchedule',
      summary: 'Delete a schedule',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteScheduleOutput20240611Schema)),
            },
          },
        },
      },
      tags: ['Schedules'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'SchedulesController_2024_06_11_updateSchedule',
      summary: 'Update a schedule',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateScheduleOutput20240611Schema)),
            },
          },
        },
      },
      tags: ['Schedules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(UpdateScheduleInput20240611Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/selected-calendars',
    describeRoute({
      operationId: 'SelectedCalendarsController_addSelectedCalendar',
      summary: 'Add a selected calendar',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SelectedCalendarOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Selected Calendars'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SelectedCalendarsInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/selected-calendars',
    describeRoute({
      operationId: 'SelectedCalendarsController_deleteSelectedCalendar',
      summary: 'Delete a selected calendar',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SelectedCalendarOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Selected Calendars'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots',
    describeRoute({
      operationId: 'SlotsController_2024_09_04_getAvailableSlots',
      summary: 'Get available time slots for an event type',
      description:
        "\n      There are 4 ways to get available slots for event type of an individual user:\n\n      1. By event type id. Example '/v2/slots?eventTypeId=10&start=2050-09-05&end=2050-09-06&timeZone=Europe/Rome'\n\n      2. By event type slug + username. Example '/v2/slots?eventTypeSlug=intro&username=bob&start=2050-09-05&end=2050-09-06'\n\n      3. By event type slug + username + organization slug when searching within an organization. Example '/v2/slots?organizationSlug=org-slug&eventTypeSlug=intro&username=bob&start=2050-09-05&end=2050-09-06'\n\n      4. By usernames only (used for dynamic event type - there is no specific event but you want to know when 2 or more people are available). Example '/v2/slots?usernames=alice,bob&username=bob&organizationSlug=org-slug&start=2050-09-05&end=2050-09-06'. As you see you also need to provide the slug of the organization to which each user in the 'usernames' array belongs.\n\n      And 3 ways to get available slots for team event type:\n\n      1. By team event type id. Example '/v2/slots?eventTypeId=10&start=2050-09-05&end=2050-09-06&timeZone=Europe/Rome'.\n         **Note for managed event types**: Managed event types are templates that create individual child event types for each team member. You cannot fetch slots for the parent managed event type directly. Instead, you must:\n         - Find the child event type IDs (the ones assigned to specific users)\n         - Use those child event type IDs to fetch slots as individual user event types using as described in the individual user section above.\n\n      2. By team event type slug + team slug. Example '/v2/slots?eventTypeSlug=intro&teamSlug=team-slug&start=2050-09-05&end=2050-09-06'\n\n      3. By team event type slug + team slug + organization slug when searching within an organization. Example '/v2/slots?organizationSlug=org-slug&eventTypeSlug=intro&teamSlug=team-slug&start=2050-09-05&end=2050-09-06'\n\n      All of them require \"start\" and \"end\" query parameters which define the time range for which available slots should be checked.\n      Optional parameters are:\n      - timeZone: Time zone in which the available slots should be returned. Defaults to UTC.\n      - duration: Only use for event types that allow multiple durations or for dynamic event types. If not passed for multiple duration event types defaults to default duration. For dynamic event types defaults to 30 aka each returned slot is 30 minutes long. So duration=60 means that returned slots will be each 60 minutes long.\n      - format: Format of the slots. By default return is an object where each key is date and value is array of slots as string. If you want to get start and end of each slot use \"range\" as value.\n      - bookingUidToReschedule: When rescheduling an existing booking, provide the booking's unique identifier to exclude its time slot from busy time calculations. This ensures the original booking time appears as available for rescheduling.\n\n       <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      responses: {
        '200': {
          description:
            'A map of available slots indexed by date, where each date is associated with an array of time slots. If format=range is specified, each slot will be an object with start and end properties denoting start and end of the slot.\n      For seated slots each object will have attendeesCount and bookingUid properties.\n      If no slots are available, the data field will be an empty object {}.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
                      jsonSchemaExamples: [
                        {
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
                      ],
                    }),
                    Schema.Record(
                      Schema.String,
                      Schema.Array(
                        Schema.Struct({
                          start: Schema.optionalKey(Schema.String),
                          end: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ).annotate({
                      jsonSchemaExamples: [
                        {
                          status: 'success',
                          data: {
                            '2050-09-05': [
                              {
                                start: '2050-09-05T09:00:00.000+02:00',
                                end: '2050-09-05T10:00:00.000+02:00',
                              },
                              {
                                start: '2050-09-05T10:00:00.000+02:00',
                                end: '2050-09-05T11:00:00.000+02:00',
                              },
                            ],
                            '2050-09-06': [
                              {
                                start: '2050-09-06T09:00:00.000+02:00',
                                end: '2050-09-06T10:00:00.000+02:00',
                              },
                              {
                                start: '2050-09-06T10:00:00.000+02:00',
                                end: '2050-09-06T11:00:00.000+02:00',
                              },
                            ],
                          },
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Slots'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'SlotsController_2024_09_04_reserveSlot',
      summary: 'Reserve a slot',
      description:
        'Make a slot not available for others to book for a certain period of time. If you authenticate using oAuth credentials, api key or access token\n    then you can also specify custom duration for how long the slot should be reserved for (defaults to 5 minutes).\n    \n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>    \n    ',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReserveSlotOutputResponse20240904Schema)),
            },
          },
        },
      },
      tags: ['Slots'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/slots/reservations/:uid',
    describeRoute({
      operationId: 'SlotsController_2024_09_04_getReservedSlot',
      summary: 'Get reserved slot',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetReservedSlotOutput20240904Schema)),
            },
          },
        },
      },
      tags: ['Slots'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'SlotsController_2024_09_04_deleteReservedSlot',
      summary: 'Delete a reserved slot',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({ jsonSchemaExamples: [{ status: 'success' }] }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Slots'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    validator(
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
    describeRoute({
      operationId: 'SlotsController_2024_09_04_updateReservedSlot',
      summary: 'Update a reserved slot',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReserveSlotOutputResponse20240904Schema)),
            },
          },
        },
      },
      tags: ['Slots'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cal-api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/connect',
    describeRoute({
      operationId: 'StripeController_redirect',
      summary: 'Get Stripe connect URL',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StripConnectOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Stripe'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/save',
    describeRoute({
      operationId: 'StripeController_save',
      summary: 'Save Stripe credentials',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StripCredentialsSaveOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Stripe'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stripe/check',
    describeRoute({
      operationId: 'StripeController_check',
      summary: 'Check Stripe connection',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StripCredentialsCheckOutputResponseDtoSchema),
              ),
            },
          },
        },
      },
      tags: ['Stripe'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/request',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_requestEmailVerificationCode',
      summary: 'Request email verification code',
      description: 'Sends a verification code to the email',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestEmailVerificationOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RequestEmailVerificationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/request',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_requestPhoneVerificationCode',
      summary: 'Request phone number verification code',
      description: 'Sends a verification code to the phone number',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestPhoneVerificationOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RequestPhoneVerificationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/emails/verification-code/verify',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_verifyEmail',
      summary: 'Verify an email',
      description: 'Use code to verify an email',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserVerifiedEmailOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VerifyEmailInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/verified-resources/phones/verification-code/verify',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_verifyPhoneNumber',
      summary: 'Verify a phone number',
      description: 'Use code to verify a phone number',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserVerifiedPhoneOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VerifyPhoneInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_getVerifiedEmails',
      summary: 'Get list of verified emails',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserVerifiedEmailsOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_getVerifiedPhoneNumbers',
      summary: 'Get list of verified phone numbers',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserVerifiedPhonesOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/emails/:id',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_getVerifiedEmailById',
      summary: 'Get verified email by id',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserVerifiedEmailOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/verified-resources/phones/:id',
    describeRoute({
      operationId: 'UserVerifiedResourcesController_getVerifiedPhoneById',
      summary: 'Get verified phone number by id',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserVerifiedPhoneOutputSchema)),
            },
          },
        },
      },
      tags: ['Verified Resources'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    describeRoute({
      operationId: 'WebhooksController_getWebhooks',
      summary: 'Get all webhooks',
      description: 'Gets a paginated list of webhooks for the authenticated user.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWebhooksOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    describeRoute({
      operationId: 'WebhooksController_createWebhook',
      summary: 'Create a webhook',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    describeRoute({
      operationId: 'WebhooksController_getWebhook',
      summary: 'Get a webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    describeRoute({
      operationId: 'WebhooksController_deleteWebhook',
      summary: 'Delete a webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    describeRoute({
      operationId: 'WebhooksController_updateWebhook',
      summary: 'Update a webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema)),
            },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
