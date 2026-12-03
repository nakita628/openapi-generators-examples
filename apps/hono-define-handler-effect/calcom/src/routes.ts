import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const OAuth2ClientDtoSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The OAuth client ID',
    jsonSchemaExamples: ['clxxxxxxxxxxxxxxxx'],
  }),
  redirect_uris: Schema.Array(Schema.String).annotate({
    description: 'The redirect URIs for the OAuth client',
    jsonSchemaExamples: [['https://example.com/callback']],
  }),
  name: Schema.String.annotate({
    description: 'The name of the OAuth client',
    jsonSchemaExamples: ['My App'],
  }),
  logo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The logo URL of the OAuth client' }),
  ),
  is_trusted: Schema.Boolean.annotate({
    description: 'Whether the OAuth client is trusted',
    jsonSchemaExamples: [false],
  }),
  client_type: Schema.Literals(['CONFIDENTIAL', 'PUBLIC']).annotate({
    description: 'The type of OAuth client (CONFIDENTIAL or PUBLIC)',
    jsonSchemaExamples: ['CONFIDENTIAL'],
  }),
})

export type OAuth2ClientDto = Schema.Schema.Type<typeof OAuth2ClientDtoSchema>

export const OAuth2ClientResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: OAuth2ClientDtoSchema,
})

export type OAuth2ClientResponseDto = Schema.Schema.Type<typeof OAuth2ClientResponseDtoSchema>

export const OAuth2ExchangeConfidentialInputSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The client identifier',
    jsonSchemaExamples: ['my-client-id'],
  }),
  grant_type: Schema.Literal('authorization_code').annotate({
    description: "The grant type — must be 'authorization_code'",
    jsonSchemaExamples: ['authorization_code'],
  }),
  code: Schema.String.annotate({
    description: 'The authorization code received from the authorize endpoint',
    jsonSchemaExamples: ['abc123'],
  }),
  redirect_uri: Schema.String.annotate({
    description: 'The redirect URI used in the authorization request',
    jsonSchemaExamples: ['https://example.com/callback'],
  }),
  client_secret: Schema.String.annotate({
    description: 'The client secret for confidential clients',
  }),
})

export type OAuth2ExchangeConfidentialInput = Schema.Schema.Type<
  typeof OAuth2ExchangeConfidentialInputSchema
>

export const OAuth2ExchangePublicInputSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The client identifier',
    jsonSchemaExamples: ['my-client-id'],
  }),
  grant_type: Schema.Literal('authorization_code').annotate({
    description: "The grant type — must be 'authorization_code'",
    jsonSchemaExamples: ['authorization_code'],
  }),
  code: Schema.String.annotate({
    description: 'The authorization code received from the authorize endpoint',
    jsonSchemaExamples: ['abc123'],
  }),
  redirect_uri: Schema.String.annotate({
    description: 'The redirect URI used in the authorization request',
    jsonSchemaExamples: ['https://example.com/callback'],
  }),
  code_verifier: Schema.String.annotate({
    description: 'PKCE code verifier (required for public clients that used code_challenge)',
  }),
})

export type OAuth2ExchangePublicInput = Schema.Schema.Type<typeof OAuth2ExchangePublicInputSchema>

export const OAuth2RefreshConfidentialInputSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The client identifier',
    jsonSchemaExamples: ['my-client-id'],
  }),
  grant_type: Schema.Literal('refresh_token').annotate({
    description: "The grant type — must be 'refresh_token'",
    jsonSchemaExamples: ['refresh_token'],
  }),
  refresh_token: Schema.String.annotate({
    description: 'The refresh token',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
  }),
  client_secret: Schema.String.annotate({
    description: 'The client secret for confidential clients',
  }),
})

export type OAuth2RefreshConfidentialInput = Schema.Schema.Type<
  typeof OAuth2RefreshConfidentialInputSchema
>

export const OAuth2RefreshPublicInputSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The client identifier',
    jsonSchemaExamples: ['my-client-id'],
  }),
  grant_type: Schema.Literal('refresh_token').annotate({
    description: "The grant type — must be 'refresh_token'",
    jsonSchemaExamples: ['refresh_token'],
  }),
  refresh_token: Schema.String.annotate({
    description: 'The refresh token',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
  }),
})

export type OAuth2RefreshPublicInput = Schema.Schema.Type<typeof OAuth2RefreshPublicInputSchema>

export const OAuth2TokensDtoSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'The access token',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
  }),
  token_type: Schema.String.annotate({
    description: 'The token type',
    jsonSchemaExamples: ['bearer'],
  }),
  refresh_token: Schema.String.annotate({
    description: 'The refresh token',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
  }),
  expires_in: Schema.Number.annotate({
    description: 'The number of seconds until the access token expires',
    jsonSchemaExamples: [1800],
  }),
})

export type OAuth2TokensDto = Schema.Schema.Type<typeof OAuth2TokensDtoSchema>

export const ManagedUserOutputSchema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  email: Schema.String.annotate({
    jsonSchemaExamples: ['alice+cluo37fwd0001khkzqqynkpj3@example.com'],
  }),
  username: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['alice'] }),
  name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['alice'] }),
  bio: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['bio'] }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
  weekStart: Schema.String.annotate({ jsonSchemaExamples: ['Sunday'] }),
  createdDate: Schema.String.annotate({ jsonSchemaExamples: ['2024-04-01T00:00:00.000Z'] }),
  timeFormat: Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [12] }),
  defaultScheduleId: Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [null] }),
  locale: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "URL of the user's avatar image",
      jsonSchemaExamples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
})

export type ManagedUserOutput = Schema.Schema.Type<typeof ManagedUserOutputSchema>

export const GetManagedUsersOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(ManagedUserOutputSchema),
})

export type GetManagedUsersOutput = Schema.Schema.Type<typeof GetManagedUsersOutputSchema>

export const CreateManagedUserInputSchema = Schema.Struct({
  email: Schema.String.annotate({ jsonSchemaExamples: ['alice@example.com'] }),
  name: Schema.String.annotate({
    description: "Managed user's name is used in emails",
    jsonSchemaExamples: ['Alice Smith'],
  }),
  timeFormat: Schema.optionalKey(
    Schema.Literals([12, 24]).annotate({
      description: 'Must be a number 12 or 24',
      jsonSchemaExamples: [12],
    }),
  ),
  weekStart: Schema.optionalKey(
    Schema.Literals([
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ]).annotate({ jsonSchemaExamples: ['Monday'] }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the user's avatar image",
      jsonSchemaExamples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
    }),
  ),
  bio: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bio', jsonSchemaExamples: ['I am a bio'] }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
})

export type CreateManagedUserInput = Schema.Schema.Type<typeof CreateManagedUserInputSchema>

export const CreateManagedUserDataSchema = Schema.Struct({
  accessToken: Schema.String.annotate({
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'],
  }),
  refreshToken: Schema.String.annotate({
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'],
  }),
  user: ManagedUserOutputSchema,
  accessTokenExpiresAt: Schema.Number,
  refreshTokenExpiresAt: Schema.Number,
})

export type CreateManagedUserData = Schema.Schema.Type<typeof CreateManagedUserDataSchema>

export const CreateManagedUserOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: CreateManagedUserDataSchema,
  error: Schema.optionalKey(Schema.Struct({})),
})

export type CreateManagedUserOutput = Schema.Schema.Type<typeof CreateManagedUserOutputSchema>

export const GetManagedUserOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ManagedUserOutputSchema,
})

export type GetManagedUserOutput = Schema.Schema.Type<typeof GetManagedUserOutputSchema>

export const UpdateManagedUserInputSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  timeFormat: Schema.optionalKey(
    Schema.Literals([12, 24]).annotate({
      description: 'Must be 12 or 24',
      jsonSchemaExamples: [12],
    }),
  ),
  defaultScheduleId: Schema.optionalKey(Schema.Number),
  weekStart: Schema.optionalKey(
    Schema.Literals([
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ]).annotate({ jsonSchemaExamples: ['Monday'] }),
  ),
  timeZone: Schema.optionalKey(Schema.String),
  locale: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the user's avatar image",
      jsonSchemaExamples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
    }),
  ),
  bio: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bio', jsonSchemaExamples: ['I am a bio'] }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
})

export type UpdateManagedUserInput = Schema.Schema.Type<typeof UpdateManagedUserInputSchema>

export const KeysDtoSchema = Schema.Struct({
  accessToken: Schema.String.annotate({
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'],
  }),
  refreshToken: Schema.String.annotate({
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'],
  }),
  accessTokenExpiresAt: Schema.Number,
  refreshTokenExpiresAt: Schema.Number,
})

export type KeysDto = Schema.Schema.Type<typeof KeysDtoSchema>

export const KeysResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: KeysDtoSchema,
})

export type KeysResponseDto = Schema.Schema.Type<typeof KeysResponseDtoSchema>

export const CreateOAuthClientInputSchema = Schema.Struct({
  logo: Schema.optionalKey(Schema.String),
  name: Schema.String,
  redirectUris: Schema.Array(Schema.String),
  permissions: Schema.Array(
    Schema.Literals([
      'EVENT_TYPE_READ',
      'EVENT_TYPE_WRITE',
      'BOOKING_READ',
      'BOOKING_WRITE',
      'SCHEDULE_READ',
      'SCHEDULE_WRITE',
      'APPS_READ',
      'APPS_WRITE',
      'PROFILE_READ',
      'PROFILE_WRITE',
      '*',
    ]),
  ).annotate({
    description:
      'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]. Use ["*"] to grant all permissions.',
  }),
  bookingRedirectUri: Schema.optionalKey(Schema.String),
  bookingCancelRedirectUri: Schema.optionalKey(Schema.String),
  bookingRescheduleRedirectUri: Schema.optionalKey(Schema.String),
  areEmailsEnabled: Schema.optionalKey(Schema.Boolean),
  areDefaultEventTypesEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
  }),
  areCalendarEventsEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
  }),
})

export type CreateOAuthClientInput = Schema.Schema.Type<typeof CreateOAuthClientInputSchema>

export const CreateOAuthClientOutputSchema = Schema.Struct({
  clientId: Schema.String.annotate({ jsonSchemaExamples: ['clsx38nbl0001vkhlwin9fmt0'] }),
  clientSecret: Schema.String.annotate({
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi'],
  }),
})

export type CreateOAuthClientOutput = Schema.Schema.Type<typeof CreateOAuthClientOutputSchema>

export const CreateOAuthClientResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: CreateOAuthClientOutputSchema.annotate({
    jsonSchemaExamples: [
      {
        clientId: 'clsx38nbl0001vkhlwin9fmt0',
        clientSecret: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi',
      },
    ],
  }),
})

export type CreateOAuthClientResponseDto = Schema.Schema.Type<
  typeof CreateOAuthClientResponseDtoSchema
>

export const PlatformOAuthClientDtoSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['clsx38nbl0001vkhlwin9fmt0'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['MyClient'] }),
  secret: Schema.String.annotate({ jsonSchemaExamples: ['secretValue'] }),
  permissions: Schema.Array(
    Schema.Literals([
      'EVENT_TYPE_READ',
      'EVENT_TYPE_WRITE',
      'BOOKING_READ',
      'BOOKING_WRITE',
      'SCHEDULE_READ',
      'SCHEDULE_WRITE',
      'APPS_READ',
      'APPS_WRITE',
      'PROFILE_READ',
      'PROFILE_WRITE',
    ]),
  ).annotate({
    description: 'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]',
    jsonSchemaExamples: [['BOOKING_READ', 'BOOKING_WRITE']],
  }),
  logo: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: ['https://example.com/logo.png'] }),
  ),
  redirectUris: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['https://example.com/callback']],
  }),
  organizationId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2024-03-23T08:33:21.851Z'] }),
  areEmailsEnabled: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  areDefaultEventTypesEnabled: Schema.Boolean.annotate({
    description:
      'If enabled, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Leave this disabled if you want to create a managed user and then manually create event types for the user.',
    jsonSchemaExamples: [true],
  }),
  areCalendarEventsEnabled: Schema.Boolean.annotate({
    description:
      'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    jsonSchemaExamples: [true],
  }),
  bookingRedirectUri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/booking-redirect'] }),
  ),
  bookingCancelRedirectUri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/booking-cancel'] }),
  ),
  bookingRescheduleRedirectUri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/booking-reschedule'] }),
  ),
})

export type PlatformOAuthClientDto = Schema.Schema.Type<typeof PlatformOAuthClientDtoSchema>

export const GetOAuthClientsResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(PlatformOAuthClientDtoSchema),
})

export type GetOAuthClientsResponseDto = Schema.Schema.Type<typeof GetOAuthClientsResponseDtoSchema>

export const GetOAuthClientResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: PlatformOAuthClientDtoSchema,
})

export type GetOAuthClientResponseDto = Schema.Schema.Type<typeof GetOAuthClientResponseDtoSchema>

export const UpdateOAuthClientInputSchema = Schema.Struct({
  logo: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
  bookingRedirectUri: Schema.optionalKey(Schema.String),
  bookingCancelRedirectUri: Schema.optionalKey(Schema.String),
  bookingRescheduleRedirectUri: Schema.optionalKey(Schema.String),
  areEmailsEnabled: Schema.optionalKey(Schema.Boolean),
  areDefaultEventTypesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
    }),
  ),
  areCalendarEventsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    }),
  ),
})

export type UpdateOAuthClientInput = Schema.Schema.Type<typeof UpdateOAuthClientInputSchema>

export const RefreshTokenInputSchema = Schema.Struct({
  refreshToken: Schema.String.annotate({ description: "Managed user's refresh token." }),
})

export type RefreshTokenInput = Schema.Schema.Type<typeof RefreshTokenInputSchema>

export const RefreshApiKeyInputSchema = Schema.Struct({
  apiKeyDaysValid: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({
      description: 'For how many days is managed organization api key valid. Defaults to 30 days.',
      jsonSchemaExamples: [60],
    }),
  apiKeyNeverExpires: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, organization api key never expires.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RefreshApiKeyInput = Schema.Schema.Type<typeof RefreshApiKeyInputSchema>

export const ApiKeyOutputSchema = Schema.Struct({ apiKey: Schema.String })

export type ApiKeyOutput = Schema.Schema.Type<typeof ApiKeyOutputSchema>

export const RefreshApiKeyOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ApiKeyOutputSchema,
})

export type RefreshApiKeyOutput = Schema.Schema.Type<typeof RefreshApiKeyOutputSchema>

export const BookerLayouts20240614Schema = Schema.Struct({
  defaultLayout: Schema.Literals(['month', 'week', 'column']),
  enabledLayouts: Schema.Array(Schema.Literals(['month', 'week', 'column'])).annotate({
    description: 'Array of valid layouts - month, week or column',
  }),
})

export type BookerLayouts20240614 = Schema.Schema.Type<typeof BookerLayouts20240614Schema>

export const EventTypeColor20240614Schema = Schema.Struct({
  lightThemeHex: Schema.String.annotate({
    description: 'Color used for event types in light theme',
    jsonSchemaExamples: ['#292929'],
  }),
  darkThemeHex: Schema.String.annotate({
    description: 'Color used for event types in dark theme',
    jsonSchemaExamples: ['#fafafa'],
  }),
})

export type EventTypeColor20240614 = Schema.Schema.Type<typeof EventTypeColor20240614Schema>

export const DestinationCalendar20240614Schema = Schema.Struct({
  integration: Schema.String.annotate({
    description:
      'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
  }),
  externalId: Schema.String.annotate({
    description:
      'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
  }),
})

export type DestinationCalendar20240614 = Schema.Schema.Type<
  typeof DestinationCalendar20240614Schema
>

export const InputAddressLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `address`',
    jsonSchemaExamples: ['address'],
  }),
  address: Schema.String.annotate({ jsonSchemaExamples: ['123 Example St, City, Country'] }),
  public: Schema.Boolean,
})

export type InputAddressLocation20240614 = Schema.Schema.Type<
  typeof InputAddressLocation20240614Schema
>

export const InputLinkLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `link`',
    jsonSchemaExamples: ['link'],
  }),
  link: Schema.String.annotate({ jsonSchemaExamples: ['https://customvideo.com/join/123456'] }),
  public: Schema.Boolean,
})

export type InputLinkLocation20240614 = Schema.Schema.Type<typeof InputLinkLocation20240614Schema>

export const InputIntegrationLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `integration`',
    jsonSchemaExamples: ['integration'],
  }),
  integration: Schema.Literals([
    'cal-video',
    'google-meet',
    'zoom',
    'whereby-video',
    'whatsapp-video',
    'webex-video',
    'telegram-video',
    'tandem',
    'sylaps-video',
    'skype-video',
    'sirius-video',
    'signal-video',
    'shimmer-video',
    'salesroom-video',
    'roam-video',
    'riverside-video',
    'ping-video',
    'office365-video',
    'mirotalk-video',
    'jitsi',
    'jelly-video',
    'jelly-conferencing',
    'huddle',
    'facetime-video',
    'element-call-video',
    'eightxeight-video',
    'discord-video',
    'demodesk-video',
    'campfire-video',
  ]).annotate({ jsonSchemaExamples: ['cal-video'] }),
})

export type InputIntegrationLocation20240614 = Schema.Schema.Type<
  typeof InputIntegrationLocation20240614Schema
>

export const InputPhoneLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `phone`',
    jsonSchemaExamples: ['phone'],
  }),
  phone: Schema.String.annotate({ jsonSchemaExamples: ['+37120993151'] }),
  public: Schema.Boolean,
})

export type InputPhoneLocation20240614 = Schema.Schema.Type<typeof InputPhoneLocation20240614Schema>

export const PhoneFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `phone`',
    jsonSchemaExamples: ['phone'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String,
  required: Schema.Boolean,
  placeholder: Schema.String,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type PhoneFieldInput20240614 = Schema.Schema.Type<typeof PhoneFieldInput20240614Schema>

export const AddressFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `address`',
    jsonSchemaExamples: ['address'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter your address'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., 1234 Main St'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type AddressFieldInput20240614 = Schema.Schema.Type<typeof AddressFieldInput20240614Schema>

export const TextFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `text`',
    jsonSchemaExamples: ['text'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter your text'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., Enter text here'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type TextFieldInput20240614 = Schema.Schema.Type<typeof TextFieldInput20240614Schema>

export const NumberFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `number`',
    jsonSchemaExamples: ['number'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter a number'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., 100'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type NumberFieldInput20240614 = Schema.Schema.Type<typeof NumberFieldInput20240614Schema>

export const TextAreaFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `textarea`',
    jsonSchemaExamples: ['textarea'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter detailed information'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({
    jsonSchemaExamples: ['e.g., Detailed description here...'],
  }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type TextAreaFieldInput20240614 = Schema.Schema.Type<typeof TextAreaFieldInput20240614Schema>

export const SelectFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `select`',
    jsonSchemaExamples: ['select'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please select an option'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['Select...'] }),
  options: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type SelectFieldInput20240614 = Schema.Schema.Type<typeof SelectFieldInput20240614Schema>

export const MultiSelectFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `multiselect`',
    jsonSchemaExamples: ['multiselect'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please select multiple options'] }),
  required: Schema.Boolean,
  options: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type MultiSelectFieldInput20240614 = Schema.Schema.Type<
  typeof MultiSelectFieldInput20240614Schema
>

export const MultiEmailFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `multiemail`',
    jsonSchemaExamples: ['multiemail'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter multiple emails'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., example@example.com'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type MultiEmailFieldInput20240614 = Schema.Schema.Type<
  typeof MultiEmailFieldInput20240614Schema
>

export const CheckboxGroupFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `checkbox`',
    jsonSchemaExamples: ['checkbox'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Select all that apply'] }),
  required: Schema.Boolean,
  options: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['Checkbox 1', 'Checkbox 2']],
  }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type CheckboxGroupFieldInput20240614 = Schema.Schema.Type<
  typeof CheckboxGroupFieldInput20240614Schema
>

export const RadioGroupFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `radio`',
    jsonSchemaExamples: ['radio'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Select one option'] }),
  required: Schema.Boolean,
  options: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Radio 1', 'Radio 2']] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type RadioGroupFieldInput20240614 = Schema.Schema.Type<
  typeof RadioGroupFieldInput20240614Schema
>

export const BooleanFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `boolean`',
    jsonSchemaExamples: ['boolean'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Agree to terms?'] }),
  required: Schema.Boolean,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type BooleanFieldInput20240614 = Schema.Schema.Type<typeof BooleanFieldInput20240614Schema>

export const UrlFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `url`',
    jsonSchemaExamples: ['url'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter your text'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., Enter url here'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export type UrlFieldInput20240614 = Schema.Schema.Type<typeof UrlFieldInput20240614Schema>

export const BusinessDaysWindow20240614Schema = Schema.Struct({
  type: Schema.Literals(['businessDays', 'calendarDays', 'range']).annotate({
    description: 'Whether the window should be business days, calendar days or a range of dates',
  }),
  value: Schema.Number.annotate({
    description: 'How many business day into the future can this event be booked',
    jsonSchemaExamples: [5],
  }),
  rolling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
      jsonSchemaExamples: [true],
    }),
  ),
})

export type BusinessDaysWindow20240614 = Schema.Schema.Type<typeof BusinessDaysWindow20240614Schema>

export const CalendarDaysWindow20240614Schema = Schema.Struct({
  type: Schema.Literals(['businessDays', 'calendarDays', 'range']).annotate({
    description: 'Whether the window should be business days, calendar days or a range of dates',
  }),
  value: Schema.Number.annotate({
    description: 'How many calendar days into the future can this event be booked',
    jsonSchemaExamples: [5],
  }),
  rolling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
      jsonSchemaExamples: [true],
    }),
  ),
})

export type CalendarDaysWindow20240614 = Schema.Schema.Type<typeof CalendarDaysWindow20240614Schema>

export const RangeWindow20240614Schema = Schema.Struct({
  type: Schema.Literals(['businessDays', 'calendarDays', 'range']).annotate({
    description: 'Whether the window should be business days, calendar days or a range of dates',
  }),
  value: Schema.Array(Schema.String).annotate({
    description: 'Date range for when this event can be booked.',
    jsonSchemaExamples: [['2030-09-05', '2030-09-09']],
  }),
})

export type RangeWindow20240614 = Schema.Schema.Type<typeof RangeWindow20240614Schema>

export const BaseBookingLimitsCount20240614Schema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of bookings per day',
      jsonSchemaExamples: [1],
    }),
  ),
  week: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of bookings per week',
      jsonSchemaExamples: [2],
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of bookings per month',
      jsonSchemaExamples: [3],
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of bookings per year',
      jsonSchemaExamples: [4],
    }),
  ),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type BaseBookingLimitsCount20240614 = Schema.Schema.Type<
  typeof BaseBookingLimitsCount20240614Schema
>

export const BookerActiveBookingsLimit20240614Schema = Schema.Struct({
  maximumActiveBookings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum number of active bookings a booker can have for this event type.',
      jsonSchemaExamples: [3],
    }),
  ),
  offerReschedule: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
    }),
  ),
})

export type BookerActiveBookingsLimit20240614 = Schema.Schema.Type<
  typeof BookerActiveBookingsLimit20240614Schema
>

export const Disabled20240614Schema = Schema.Struct({
  disabled: Schema.Boolean.annotate({
    description:
      'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
    jsonSchemaExamples: [true],
  }),
})

export type Disabled20240614 = Schema.Schema.Type<typeof Disabled20240614Schema>

export const BaseBookingLimitsDuration20240614Schema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration of bookings per day (must be a multiple of 15)',
      jsonSchemaExamples: [60],
    }),
  ),
  week: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration of bookings per week (must be a multiple of 15)',
      jsonSchemaExamples: [120],
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration of bookings per month (must be a multiple of 15)',
      jsonSchemaExamples: [180],
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration of bookings per year (must be a multiple of 15)',
      jsonSchemaExamples: [240],
    }),
  ),
})

export type BaseBookingLimitsDuration20240614 = Schema.Schema.Type<
  typeof BaseBookingLimitsDuration20240614Schema
>

export const Recurrence20240614Schema = Schema.Struct({
  interval: Schema.Number.annotate({
    description: 'Repeats every {count} week | month | year',
    jsonSchemaExamples: [10],
  }),
  occurrences: Schema.Number.annotate({
    description: 'Repeats for a maximum of {count} events',
    jsonSchemaExamples: [10],
  }),
  frequency: Schema.Literals(['yearly', 'monthly', 'weekly']),
})

export type Recurrence20240614 = Schema.Schema.Type<typeof Recurrence20240614Schema>

export const NoticeThreshold20240614Schema = Schema.Struct({
  unit: Schema.String.annotate({
    description: 'The unit of time for the notice threshold (e.g., minutes, hours)',
    jsonSchemaExamples: ['minutes'],
  }),
  count: Schema.Number.annotate({
    description: 'The time value for the notice threshold',
    jsonSchemaExamples: [30],
  }),
})

export type NoticeThreshold20240614 = Schema.Schema.Type<typeof NoticeThreshold20240614Schema>

export const BaseConfirmationPolicy20240614Schema = Schema.Struct({
  type: Schema.Literals(['always', 'time']).annotate({
    description: 'The policy that determines when confirmation is required',
    jsonSchemaExamples: ['always'],
  }),
  noticeThreshold: Schema.optionalKey(
    NoticeThreshold20240614Schema.annotate({
      description:
        "The notice threshold required before confirmation is needed. Required when type is 'time'.",
    }),
  ),
  blockUnconfirmedBookingsInBooker: Schema.Boolean.annotate({
    description: 'Unconfirmed bookings still block calendar slots.',
  }),
})

export type BaseConfirmationPolicy20240614 = Schema.Schema.Type<
  typeof BaseConfirmationPolicy20240614Schema
>

export const Seats20240614Schema = Schema.Struct({
  seatsPerTimeSlot: Schema.Number.annotate({
    description: 'Number of seats available per time slot',
    jsonSchemaExamples: [4],
  }),
  showAttendeeInfo: Schema.Boolean.annotate({
    description: 'Show attendee information to other guests',
    jsonSchemaExamples: [true],
  }),
  showAvailabilityCount: Schema.Boolean.annotate({
    description: 'Display the count of available seats',
    jsonSchemaExamples: [true],
  }),
})

export type Seats20240614 = Schema.Schema.Type<typeof Seats20240614Schema>

export const InputAttendeeAddressLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeeAddress`',
    jsonSchemaExamples: ['attendeeAddress'],
  }),
})

export type InputAttendeeAddressLocation20240614 = Schema.Schema.Type<
  typeof InputAttendeeAddressLocation20240614Schema
>

export const InputAttendeePhoneLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeePhone`',
    jsonSchemaExamples: ['attendeePhone'],
  }),
})

export type InputAttendeePhoneLocation20240614 = Schema.Schema.Type<
  typeof InputAttendeePhoneLocation20240614Schema
>

export const InputAttendeeDefinedLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeeDefined`',
    jsonSchemaExamples: ['attendeeDefined'],
  }),
})

export type InputAttendeeDefinedLocation20240614 = Schema.Schema.Type<
  typeof InputAttendeeDefinedLocation20240614Schema
>

export const NameDefaultFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
    jsonSchemaExamples: ['name'],
  }),
  label: Schema.String,
  placeholder: Schema.String,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
    }),
  ),
})

export type NameDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof NameDefaultFieldInput20240614Schema
>

export const EmailDefaultFieldInput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `email`',
    jsonSchemaExamples: ['email'],
  }),
  label: Schema.String,
  required: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Can be set to true only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    }),
  ),
  placeholder: Schema.String,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export type EmailDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof EmailDefaultFieldInput20240614Schema
>

export const TitleDefaultFieldInput20240614Schema = Schema.Struct({
  slug: Schema.String.annotate({
    description: 'only allowed value for type is `title`',
    jsonSchemaExamples: ['title'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=journey`,      the title field will be prefilled with this value and disabled. In case of Booker atom need to pass 'title' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{title: 'very important meeting'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export type TitleDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof TitleDefaultFieldInput20240614Schema
>

export const LocationDefaultFieldInput20240614Schema = Schema.Struct({
  slug: Schema.String.annotate({
    description:
      'only allowed value for type is `location`. This booking field is displayed only when event type has 2 or more locations in order to allow person doing the booking pick the location.',
    jsonSchemaExamples: ['location'],
  }),
  label: Schema.optionalKey(Schema.String),
})

export type LocationDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof LocationDefaultFieldInput20240614Schema
>

export const NotesDefaultFieldInput20240614Schema = Schema.Struct({
  slug: Schema.String.annotate({
    description: 'only allowed value for type is `notes`',
    jsonSchemaExamples: ['notes'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=journey`,      the notes field will be prefilled with this value and disabled. In case of Booker atom need to pass 'notes' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{notes: 'bring notebook and paper'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export type NotesDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof NotesDefaultFieldInput20240614Schema
>

export const GuestsDefaultFieldInput20240614Schema = Schema.Struct({
  slug: Schema.String.annotate({
    description: 'only allowed value for type is `guests`',
    jsonSchemaExamples: ['guests'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=bob@cal.com`,      the guests field will be prefilled with this value and disabled. In case of Booker atom need to pass 'guests' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{guests: ['bob@gmail.com', 'alice@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export type GuestsDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof GuestsDefaultFieldInput20240614Schema
>

export const RescheduleReasonDefaultFieldInput20240614Schema = Schema.Struct({
  slug: Schema.String.annotate({
    description: 'only allowed value for type is `rescheduleReason`',
    jsonSchemaExamples: ['rescheduleReason'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=travel`,      the rescheduleReason field will be prefilled with this value and disabled. In case of Booker atom need to pass 'rescheduleReason' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{rescheduleReason: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export type RescheduleReasonDefaultFieldInput20240614 = Schema.Schema.Type<
  typeof RescheduleReasonDefaultFieldInput20240614Schema
>

export const InputOrganizersDefaultApp20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `organizersDefaultApp`',
    jsonSchemaExamples: ['organizersDefaultApp'],
  }),
})

export type InputOrganizersDefaultApp20240614 = Schema.Schema.Type<
  typeof InputOrganizersDefaultApp20240614Schema
>

export const EmailSettings20240614Schema = Schema.Struct({
  disableEmailsToAttendees: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
    }),
  ),
  disableEmailsToHosts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
    }),
  ),
})

export type EmailSettings20240614 = Schema.Schema.Type<typeof EmailSettings20240614Schema>

export const DisableRescheduling20240614Schema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, rescheduling is always disabled for this event type.',
      jsonSchemaExamples: [true],
    }),
  ),
  minutesBefore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
      jsonSchemaExamples: [60],
    }),
  ),
})

export type DisableRescheduling20240614 = Schema.Schema.Type<
  typeof DisableRescheduling20240614Schema
>

export const DisableCancelling20240614Schema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, cancelling is always disabled for this event type.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DisableCancelling20240614 = Schema.Schema.Type<typeof DisableCancelling20240614Schema>

export const CalVideoSettingsSchema = Schema.Struct({
  disableRecordingForOrganizer: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'If true, the organizer will not be able to record the meeting' }),
  disableRecordingForGuests: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'If true, the guests will not be able to record the meeting' }),
  redirectUrlOnExit: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'URL to which participants are redirected when they exit the call',
    }),
  ),
  enableAutomaticRecordingForOrganizer: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, enables the automatic recording for the event when organizer joins the call',
  }),
  enableAutomaticTranscription: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, enables the automatic transcription for the event whenever someone joins the call',
  }),
  disableTranscriptionForGuests: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the guests will not be able to receive transcription of the meeting',
  }),
  disableTranscriptionForOrganizer: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the organizer will not be able to receive transcription of the meeting',
  }),
  sendTranscriptionEmails: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'Send emails with the transcription of the Cal Video after the meeting ends.',
  }),
})

export type CalVideoSettings = Schema.Schema.Type<typeof CalVideoSettingsSchema>

export const CreateEventTypeInput20240614Schema = Schema.Struct({
  lengthInMinutes: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  lengthInMinutesOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      jsonSchemaExamples: [[15, 30, 60]],
    }),
  ),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Learn the secrets of masterchief!'] }),
  slug: Schema.String.annotate({ jsonSchemaExamples: ['learn-the-secrets-of-masterchief'] }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Discover the culinary wonders of the Argentina by making the best flan ever!',
      ],
    }),
  ),
  bookingFields: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        NameDefaultFieldInput20240614Schema,
        EmailDefaultFieldInput20240614Schema,
        TitleDefaultFieldInput20240614Schema,
        LocationDefaultFieldInput20240614Schema,
        NotesDefaultFieldInput20240614Schema,
        GuestsDefaultFieldInput20240614Schema,
        RescheduleReasonDefaultFieldInput20240614Schema,
        PhoneFieldInput20240614Schema,
        AddressFieldInput20240614Schema,
        TextFieldInput20240614Schema,
        NumberFieldInput20240614Schema,
        TextAreaFieldInput20240614Schema,
        SelectFieldInput20240614Schema,
        MultiSelectFieldInput20240614Schema,
        MultiEmailFieldInput20240614Schema,
        CheckboxGroupFieldInput20240614Schema,
        RadioGroupFieldInput20240614Schema,
        BooleanFieldInput20240614Schema,
        UrlFieldInput20240614Schema,
      ]),
    ).annotate({
      description:
        'Custom fields that can be added to the booking form when the event is booked by someone. By default booking form has name and email field.',
    }),
  ),
  disableGuests: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, person booking this event can't add guests via their emails.",
    }),
  ),
  slotInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
    }),
  ),
  minimumBookingNotice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Minimum number of minutes before the event that a booking can be made.',
    }),
  ),
  beforeEventBuffer: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
    }),
  ),
  afterEventBuffer: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
    }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If you want that this event has different schedule than user's default one you can specify it here.",
    }),
  ),
  bookingLimitsCount: Schema.optionalKey(
    Schema.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Limit how many times this event can be booked',
    }),
  ),
  bookerActiveBookingsLimit: Schema.optionalKey(
    Schema.Union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Limit the number of active bookings a booker can make for this event type.',
    }),
  ),
  onlyShowFirstAvailableSlot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
    }),
  ),
  bookingLimitsDuration: Schema.optionalKey(
    Schema.Union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Limit total amount of time that this event can be booked',
    }),
  ),
  bookingWindow: Schema.optionalKey(
    Schema.Union([
      BusinessDaysWindow20240614Schema,
      CalendarDaysWindow20240614Schema,
      RangeWindow20240614Schema,
      Disabled20240614Schema,
    ]).annotate({ description: 'Limit how far in the future this event can be booked' }),
  ),
  offsetStart: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Offset timeslots shown to bookers by a specified number of minutes',
    }),
  ),
  bookerLayouts: Schema.optionalKey(
    BookerLayouts20240614Schema.annotate({
      description:
        'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
    }),
  ),
  confirmationPolicy: Schema.optionalKey(
    Schema.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema]).annotate({
      description:
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
    }),
  ),
  recurrence: Schema.optionalKey(
    Schema.Union([Recurrence20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Create a recurring event type.',
    }),
  ),
  requiresBookerEmailVerification: Schema.optionalKey(Schema.Boolean),
  hideCalendarNotes: Schema.optionalKey(Schema.Boolean),
  lockTimeZoneToggleOnBookingPage: Schema.optionalKey(Schema.Boolean),
  color: Schema.optionalKey(EventTypeColor20240614Schema),
  seats: Schema.optionalKey(
    Schema.Union([Seats20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Create an event type with multiple seats.',
    }),
  ),
  customName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
      jsonSchemaExamples: ['{Event type title} between {Organiser} and {Scheduler}'],
    }),
  ),
  destinationCalendar: Schema.optionalKey(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: Schema.optionalKey(Schema.Boolean),
  hideCalendarEventDetails: Schema.optionalKey(Schema.Boolean),
  successRedirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
      jsonSchemaExamples: ['https://masterchief.com/argentina/flan/video/9129412'],
    }),
  ),
  hideOrganizerEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: Schema.optionalKey(
    CalVideoSettingsSchema.annotate({
      description:
        "Cal video settings for the event type. Platform customers can't manage this property because currently we have no way of determining if managed user is a host or an attendee.",
    }),
  ),
  hidden: Schema.optionalKey(Schema.Boolean),
  bookingRequiresAuthentication: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  }),
  disableCancelling: Schema.optionalKey(
    DisableCancelling20240614Schema.annotate({
      description: 'Settings for disabling cancelling of this event type.',
      jsonSchemaExamples: [{ disabled: true }],
    }),
  ),
  disableRescheduling: Schema.optionalKey(
    DisableRescheduling20240614Schema.annotate({
      description:
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
      jsonSchemaExamples: [{ disabled: false, minutesBefore: 60 }],
    }),
  ),
  interfaceLanguage: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
    }),
  ),
  allowReschedulingPastBookings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Enabling this option allows for past events to be rescheduled.' }),
  allowReschedulingCancelledBookings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
  }),
  showOptimizedSlots: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Arrange time slots to optimize availability.' }),
  locations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        InputAddressLocation20240614Schema,
        InputLinkLocation20240614Schema,
        InputIntegrationLocation20240614Schema,
        InputPhoneLocation20240614Schema,
        InputAttendeeAddressLocation20240614Schema,
        InputAttendeePhoneLocation20240614Schema,
        InputAttendeeDefinedLocation20240614Schema,
      ]),
    ).annotate({
      description:
        'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
    }),
  ),
})

export type CreateEventTypeInput20240614 = Schema.Schema.Type<
  typeof CreateEventTypeInput20240614Schema
>

export const OutputAddressLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `address`',
    jsonSchemaExamples: ['address'],
  }),
  address: Schema.String.annotate({ jsonSchemaExamples: ['123 Example St, City, Country'] }),
  public: Schema.Boolean,
})

export type OutputAddressLocation20240614 = Schema.Schema.Type<
  typeof OutputAddressLocation20240614Schema
>

export const OutputLinkLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `link`',
    jsonSchemaExamples: ['link'],
  }),
  link: Schema.String.annotate({ jsonSchemaExamples: ['https://customvideo.com/join/123456'] }),
  public: Schema.Boolean,
})

export type OutputLinkLocation20240614 = Schema.Schema.Type<typeof OutputLinkLocation20240614Schema>

export const OutputIntegrationLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'Only allowed value for type is `integration`',
    jsonSchemaExamples: ['integration'],
  }),
  integration: Schema.Literals([
    'cal-video',
    'google-meet',
    'zoom',
    'whereby-video',
    'whatsapp-video',
    'webex-video',
    'telegram-video',
    'tandem',
    'sylaps-video',
    'skype-video',
    'sirius-video',
    'signal-video',
    'shimmer-video',
    'salesroom-video',
    'roam-video',
    'riverside-video',
    'ping-video',
    'office365-video',
    'mirotalk-video',
    'jitsi',
    'jelly-video',
    'jelly-conferencing',
    'huddle',
    'facetime-video',
    'element-call-video',
    'eightxeight-video',
    'discord-video',
    'demodesk-video',
    'campfire-video',
  ]).annotate({ jsonSchemaExamples: ['cal-video'] }),
  link: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] })),
  credentialId: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credential ID associated with the integration' }),
  ),
})

export type OutputIntegrationLocation20240614 = Schema.Schema.Type<
  typeof OutputIntegrationLocation20240614Schema
>

export const OutputPhoneLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `phone`',
    jsonSchemaExamples: ['phone'],
  }),
  phone: Schema.String.annotate({ jsonSchemaExamples: ['+37120993151'] }),
  public: Schema.Boolean,
})

export type OutputPhoneLocation20240614 = Schema.Schema.Type<
  typeof OutputPhoneLocation20240614Schema
>

export const OutputOrganizersDefaultAppLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `organizersDefaultApp`',
    jsonSchemaExamples: ['organizersDefaultApp'],
  }),
})

export type OutputOrganizersDefaultAppLocation20240614 = Schema.Schema.Type<
  typeof OutputOrganizersDefaultAppLocation20240614Schema
>

export const OutputUnknownLocation20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `unknown`',
    jsonSchemaExamples: ['unknown'],
  }),
  location: Schema.String,
})

export type OutputUnknownLocation20240614 = Schema.Schema.Type<
  typeof OutputUnknownLocation20240614Schema
>

export const EmailDefaultFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email'))).annotate({
    description: 'only allowed value for type is `email`',
    jsonSchemaExamples: ['email'],
  }),
  label: Schema.String,
  required: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both. Can only be hidden\n      for organization team event types when also providing attendee phone number booking field.",
    }),
  ),
  placeholder: Schema.String,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email'))),
})

export type EmailDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof EmailDefaultFieldOutput20240614Schema
>

export const NameDefaultFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))).annotate({
    description:
      'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
    jsonSchemaExamples: ['name'],
  }),
  label: Schema.String,
  placeholder: Schema.String,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
    }),
  ),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
  required: Schema.Boolean,
})

export type NameDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof NameDefaultFieldOutput20240614Schema
>

export const LocationDefaultFieldOutput20240614Schema = Schema.Struct({
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('location'))).annotate({
    description:
      'This booking field is returned only if the event type has more than one location. The purpose of this field is to allow the user to select the location where the event will take place.',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('radioInput'))),
  required: Schema.Boolean,
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  label: Schema.String,
})

export type LocationDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof LocationDefaultFieldOutput20240614Schema
>

export const RescheduleReasonDefaultFieldOutput20240614Schema = Schema.Struct({
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('rescheduleReason'))).annotate(
    {
      description: 'only allowed value for type is `rescheduleReason`',
      jsonSchemaExamples: ['rescheduleReason'],
    },
  ),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=busy`,      the reschedule reason field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('textarea'))),
})

export type RescheduleReasonDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof RescheduleReasonDefaultFieldOutput20240614Schema
>

export const TitleDefaultFieldOutput20240614Schema = Schema.Struct({
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('title'))).annotate({
    description: 'only allowed value for type is `title`',
    jsonSchemaExamples: ['title'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=masterclass`,      the title field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
})

export type TitleDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof TitleDefaultFieldOutput20240614Schema
>

export const NotesDefaultFieldOutput20240614Schema = Schema.Struct({
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('notes'))).annotate({
    description: 'only allowed value for type is `notes`',
    jsonSchemaExamples: ['notes'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=hello`,      the notes field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('textarea'))),
})

export type NotesDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof NotesDefaultFieldOutput20240614Schema
>

export const GuestsDefaultFieldOutput20240614Schema = Schema.Struct({
  slug: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('guests'))).annotate({
    description: 'only allowed value for type is `guests`',
    jsonSchemaExamples: ['guests'],
  }),
  required: Schema.optionalKey(Schema.Boolean),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  placeholder: Schema.optionalKey(Schema.String),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=lauris@cal.com`,      the guests field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always true because it's a default field",
    jsonSchemaExamples: [true],
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('multiemail'))),
})

export type GuestsDefaultFieldOutput20240614 = Schema.Schema.Type<
  typeof GuestsDefaultFieldOutput20240614Schema
>

export const AddressFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `address`',
    jsonSchemaExamples: ['address'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter your address'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., 1234 Main St'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type AddressFieldOutput20240614 = Schema.Schema.Type<typeof AddressFieldOutput20240614Schema>

export const BooleanFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `boolean`',
    jsonSchemaExamples: ['boolean'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Agree to terms?'] }),
  required: Schema.Boolean,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type BooleanFieldOutput20240614 = Schema.Schema.Type<typeof BooleanFieldOutput20240614Schema>

export const CheckboxGroupFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `checkbox`',
    jsonSchemaExamples: ['checkbox'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Select all that apply'] }),
  required: Schema.Boolean,
  options: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['Checkbox 1', 'Checkbox 2']],
  }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type CheckboxGroupFieldOutput20240614 = Schema.Schema.Type<
  typeof CheckboxGroupFieldOutput20240614Schema
>

export const MultiEmailFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `multiemail`',
    jsonSchemaExamples: ['multiemail'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter multiple emails'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., example@example.com'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type MultiEmailFieldOutput20240614 = Schema.Schema.Type<
  typeof MultiEmailFieldOutput20240614Schema
>

export const MultiSelectFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `multiselect`',
    jsonSchemaExamples: ['multiselect'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please select multiple options'] }),
  required: Schema.Boolean,
  options: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type MultiSelectFieldOutput20240614 = Schema.Schema.Type<
  typeof MultiSelectFieldOutput20240614Schema
>

export const UrlFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `url`',
    jsonSchemaExamples: ['url'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter your text'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., Enter url here'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type UrlFieldOutput20240614 = Schema.Schema.Type<typeof UrlFieldOutput20240614Schema>

export const NumberFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `number`',
    jsonSchemaExamples: ['number'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter a number'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., 100'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type NumberFieldOutput20240614 = Schema.Schema.Type<typeof NumberFieldOutput20240614Schema>

export const PhoneFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `phone`',
    jsonSchemaExamples: ['phone'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String,
  required: Schema.Boolean,
  placeholder: Schema.String,
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type PhoneFieldOutput20240614 = Schema.Schema.Type<typeof PhoneFieldOutput20240614Schema>

export const RadioGroupFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `radio`',
    jsonSchemaExamples: ['radio'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Select one option'] }),
  required: Schema.Boolean,
  options: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Radio 1', 'Radio 2']] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type RadioGroupFieldOutput20240614 = Schema.Schema.Type<
  typeof RadioGroupFieldOutput20240614Schema
>

export const SelectFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `select`',
    jsonSchemaExamples: ['select'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please select an option'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['Select...'] }),
  options: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type SelectFieldOutput20240614 = Schema.Schema.Type<typeof SelectFieldOutput20240614Schema>

export const TextAreaFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `textarea`',
    jsonSchemaExamples: ['textarea'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter detailed information'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({
    jsonSchemaExamples: ['e.g., Detailed description here...'],
  }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type TextAreaFieldOutput20240614 = Schema.Schema.Type<
  typeof TextAreaFieldOutput20240614Schema
>

export const TextFieldOutput20240614Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `text`',
    jsonSchemaExamples: ['text'],
  }),
  slug: Schema.String.annotate({
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    jsonSchemaExamples: ['some-slug'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['Please enter your text'] }),
  required: Schema.Boolean,
  placeholder: Schema.String.annotate({ jsonSchemaExamples: ['e.g., Enter text here'] }),
  disableOnPrefill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: Schema.Struct({}).annotate({
    description: "This property is always false because it's not default field but custom field",
    jsonSchemaExamples: [false],
  }),
})

export type TextFieldOutput20240614 = Schema.Schema.Type<typeof TextFieldOutput20240614Schema>

export const BookerActiveBookingsLimitOutput20240614Schema = Schema.Struct({
  maximumActiveBookings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum number of active bookings a booker can have for this event type.',
      jsonSchemaExamples: [3],
    }),
  ),
  offerReschedule: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
    }),
  ),
})

export type BookerActiveBookingsLimitOutput20240614 = Schema.Schema.Type<
  typeof BookerActiveBookingsLimitOutput20240614Schema
>

export const DisableCancellingOutput20240614Schema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, cancelling is always disabled for this event type.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DisableCancellingOutput20240614 = Schema.Schema.Type<
  typeof DisableCancellingOutput20240614Schema
>

export const DisableReschedulingOutput20240614Schema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, rescheduling is always disabled for this event type.',
      jsonSchemaExamples: [true],
    }),
  ),
  minutesBefore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
      jsonSchemaExamples: [60],
    }),
  ),
})

export type DisableReschedulingOutput20240614 = Schema.Schema.Type<
  typeof DisableReschedulingOutput20240614Schema
>

export const EventTypeOutput20240614Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  lengthInMinutes: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  lengthInMinutesOptions: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      jsonSchemaExamples: [[15, 30, 60]],
    }),
  ),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Learn the secrets of masterchief!'] }),
  slug: Schema.String.annotate({ jsonSchemaExamples: ['learn-the-secrets-of-masterchief'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: [
      'Discover the culinary wonders of Argentina by making the best flan ever!',
    ],
  }),
  locations: Schema.Array(
    Schema.Union([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: Schema.Array(
    Schema.Union([
      NameDefaultFieldOutput20240614Schema,
      EmailDefaultFieldOutput20240614Schema,
      LocationDefaultFieldOutput20240614Schema,
      RescheduleReasonDefaultFieldOutput20240614Schema,
      TitleDefaultFieldOutput20240614Schema,
      NotesDefaultFieldOutput20240614Schema,
      GuestsDefaultFieldOutput20240614Schema,
      PhoneFieldOutput20240614Schema,
      AddressFieldOutput20240614Schema,
      TextFieldOutput20240614Schema,
      NumberFieldOutput20240614Schema,
      TextAreaFieldOutput20240614Schema,
      SelectFieldOutput20240614Schema,
      MultiSelectFieldOutput20240614Schema,
      MultiEmailFieldOutput20240614Schema,
      CheckboxGroupFieldOutput20240614Schema,
      RadioGroupFieldOutput20240614Schema,
      BooleanFieldOutput20240614Schema,
      UrlFieldOutput20240614Schema,
    ]),
  ),
  disableGuests: Schema.Boolean,
  slotInterval: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaExamples: [60] }),
  ),
  minimumBookingNotice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  beforeEventBuffer: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  afterEventBuffer: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  recurrence: Schema.NullOr(Recurrence20240614Schema),
  metadata: Schema.Struct({}),
  price: Schema.Number,
  currency: Schema.String,
  lockTimeZoneToggleOnBookingPage: Schema.Boolean,
  seatsPerTimeSlot: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  forwardParamsSuccessRedirect: Schema.NullOr(Schema.Struct({})),
  successRedirectUrl: Schema.NullOr(Schema.Struct({})),
  isInstantEvent: Schema.Boolean,
  seatsShowAvailabilityCount: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  scheduleId: Schema.NullOr(Schema.Number),
  bookingLimitsCount: Schema.optionalKey(Schema.Struct({})),
  bookerActiveBookingsLimit: Schema.optionalKey(BookerActiveBookingsLimitOutput20240614Schema),
  onlyShowFirstAvailableSlot: Schema.optionalKey(Schema.Boolean),
  bookingLimitsDuration: Schema.optionalKey(Schema.Struct({})),
  bookingWindow: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
      ]),
    ).annotate({ description: 'Limit how far in the future this event can be booked' }),
  ),
  bookerLayouts: Schema.optionalKey(BookerLayouts20240614Schema),
  confirmationPolicy: Schema.optionalKey(Schema.Struct({})),
  requiresBookerEmailVerification: Schema.optionalKey(Schema.Boolean),
  hideCalendarNotes: Schema.optionalKey(Schema.Boolean),
  color: Schema.optionalKey(EventTypeColor20240614Schema),
  seats: Schema.optionalKey(Seats20240614Schema),
  offsetStart: Schema.optionalKey(Schema.Number),
  customName: Schema.optionalKey(Schema.String),
  destinationCalendar: Schema.optionalKey(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: Schema.optionalKey(Schema.Boolean),
  hideCalendarEventDetails: Schema.optionalKey(Schema.Boolean),
  hideOrganizerEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: Schema.optionalKey(
    CalVideoSettingsSchema.annotate({ description: 'Cal video settings for the event type' }),
  ),
  hidden: Schema.Boolean,
  bookingRequiresAuthentication: Schema.Boolean.annotate({
    description:
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  }),
  disableCancelling: Schema.optionalKey(
    DisableCancellingOutput20240614Schema.annotate({
      description: 'Settings for disabling cancelling of this event type.',
    }),
  ),
  disableRescheduling: Schema.optionalKey(
    DisableReschedulingOutput20240614Schema.annotate({
      description:
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
    }),
  ),
  interfaceLanguage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Set preferred language for the booking interface.',
    }),
  ),
  allowReschedulingPastBookings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enabling this option allows for past events to be rescheduled.',
    }),
  ),
  allowReschedulingCancelledBookings: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    }),
  ),
  showOptimizedSlots: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Arrange time slots to optimize availability.',
    }),
  ),
  ownerId: Schema.Number.annotate({ jsonSchemaExamples: [10] }),
  users: Schema.Array(Schema.String),
  bookingUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Full URL to the booking page for this event type',
    jsonSchemaExamples: ['https://cal.com/john-doe/30min'],
  }),
})

export type EventTypeOutput20240614 = Schema.Schema.Type<typeof EventTypeOutput20240614Schema>

export const CreateEventTypeOutput20240614Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: EventTypeOutput20240614Schema,
})

export type CreateEventTypeOutput20240614 = Schema.Schema.Type<
  typeof CreateEventTypeOutput20240614Schema
>

export const EventTypeTeamSchema = Schema.Struct({
  id: Schema.Number,
  slug: Schema.String,
  bannerUrl: Schema.String,
  name: Schema.String,
  logoUrl: Schema.String,
  weekStart: Schema.String,
  brandColor: Schema.String,
  darkBrandColor: Schema.String,
  theme: Schema.String,
})

export type EventTypeTeam = Schema.Schema.Type<typeof EventTypeTeamSchema>

export const TeamEventTypeOutput20240614Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  lengthInMinutes: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  lengthInMinutesOptions: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      jsonSchemaExamples: [[15, 30, 60]],
    }),
  ),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Learn the secrets of masterchief!'] }),
  slug: Schema.String.annotate({ jsonSchemaExamples: ['learn-the-secrets-of-masterchief'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: [
      'Discover the culinary wonders of Argentina by making the best flan ever!',
    ],
  }),
  locations: Schema.Array(
    Schema.Union([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: Schema.Array(
    Schema.Union([
      NameDefaultFieldOutput20240614Schema,
      EmailDefaultFieldOutput20240614Schema,
      LocationDefaultFieldOutput20240614Schema,
      RescheduleReasonDefaultFieldOutput20240614Schema,
      TitleDefaultFieldOutput20240614Schema,
      NotesDefaultFieldOutput20240614Schema,
      GuestsDefaultFieldOutput20240614Schema,
      PhoneFieldOutput20240614Schema,
      AddressFieldOutput20240614Schema,
      TextFieldOutput20240614Schema,
      NumberFieldOutput20240614Schema,
      TextAreaFieldOutput20240614Schema,
      SelectFieldOutput20240614Schema,
      MultiSelectFieldOutput20240614Schema,
      MultiEmailFieldOutput20240614Schema,
      CheckboxGroupFieldOutput20240614Schema,
      RadioGroupFieldOutput20240614Schema,
      BooleanFieldOutput20240614Schema,
      UrlFieldOutput20240614Schema,
    ]),
  ),
  disableGuests: Schema.Boolean,
  slotInterval: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaExamples: [60] }),
  ),
  minimumBookingNotice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  beforeEventBuffer: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  afterEventBuffer: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  recurrence: Schema.NullOr(Recurrence20240614Schema),
  metadata: Schema.Struct({}),
  price: Schema.Number,
  currency: Schema.String,
  lockTimeZoneToggleOnBookingPage: Schema.Boolean,
  seatsPerTimeSlot: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  forwardParamsSuccessRedirect: Schema.NullOr(Schema.Struct({})),
  successRedirectUrl: Schema.NullOr(Schema.Struct({})),
  isInstantEvent: Schema.Boolean,
  seatsShowAvailabilityCount: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  scheduleId: Schema.NullOr(Schema.Number),
  bookingLimitsCount: Schema.optionalKey(Schema.Struct({})),
  bookerActiveBookingsLimit: Schema.optionalKey(BookerActiveBookingsLimitOutput20240614Schema),
  onlyShowFirstAvailableSlot: Schema.optionalKey(Schema.Boolean),
  bookingLimitsDuration: Schema.optionalKey(Schema.Struct({})),
  bookingWindow: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
      ]),
    ).annotate({ description: 'Limit how far in the future this event can be booked' }),
  ),
  bookerLayouts: Schema.optionalKey(BookerLayouts20240614Schema),
  confirmationPolicy: Schema.optionalKey(Schema.Struct({})),
  requiresBookerEmailVerification: Schema.optionalKey(Schema.Boolean),
  hideCalendarNotes: Schema.optionalKey(Schema.Boolean),
  color: Schema.optionalKey(EventTypeColor20240614Schema),
  seats: Schema.optionalKey(Seats20240614Schema),
  offsetStart: Schema.optionalKey(Schema.Number),
  customName: Schema.optionalKey(Schema.String),
  destinationCalendar: Schema.optionalKey(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: Schema.optionalKey(Schema.Boolean),
  hideCalendarEventDetails: Schema.optionalKey(Schema.Boolean),
  hideOrganizerEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: Schema.optionalKey(
    CalVideoSettingsSchema.annotate({ description: 'Cal video settings for the event type' }),
  ),
  hidden: Schema.Boolean,
  bookingRequiresAuthentication: Schema.Boolean.annotate({
    description:
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  }),
  disableCancelling: Schema.optionalKey(
    DisableCancellingOutput20240614Schema.annotate({
      description: 'Settings for disabling cancelling of this event type.',
    }),
  ),
  disableRescheduling: Schema.optionalKey(
    DisableReschedulingOutput20240614Schema.annotate({
      description:
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
    }),
  ),
  interfaceLanguage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Set preferred language for the booking interface.',
    }),
  ),
  allowReschedulingPastBookings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enabling this option allows for past events to be rescheduled.',
    }),
  ),
  allowReschedulingCancelledBookings: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    }),
  ),
  showOptimizedSlots: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Arrange time slots to optimize availability.',
    }),
  ),
  teamId: Schema.Number,
  ownerId: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  parentEventTypeId: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'For managed event types, parent event type is the event type that this event type is based on',
    }),
  ),
  hosts: Schema.Array(Schema.String),
  assignAllTeamMembers: Schema.optionalKey(Schema.Boolean),
  schedulingType: Schema.Literals(['roundRobin', 'collective', 'managed']),
  team: EventTypeTeamSchema,
  emailSettings: Schema.optionalKey(
    EmailSettings20240614Schema.annotate({
      description:
        'Email settings for this event type. Only available for organization team event types.',
    }),
  ),
  rescheduleWithSameRoundRobinHost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Rescheduled events will be assigned to the same host as initially scheduled.',
    }),
  ),
})

export type TeamEventTypeOutput20240614 = Schema.Schema.Type<
  typeof TeamEventTypeOutput20240614Schema
>

export const GetEventTypeOutput20240614Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([EventTypeOutput20240614Schema, TeamEventTypeOutput20240614Schema]),
})

export type GetEventTypeOutput20240614 = Schema.Schema.Type<typeof GetEventTypeOutput20240614Schema>

export const GetEventTypesOutput20240614Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(EventTypeOutput20240614Schema),
})

export type GetEventTypesOutput20240614 = Schema.Schema.Type<
  typeof GetEventTypesOutput20240614Schema
>

export const UpdateEventTypeInput20240614Schema = Schema.Struct({
  lengthInMinutes: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [60] })),
  lengthInMinutesOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      jsonSchemaExamples: [[15, 30, 60]],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Learn the secrets of masterchief!'] }),
  ),
  slug: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['learn-the-secrets-of-masterchief'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Discover the culinary wonders of the Argentina by making the best flan ever!',
      ],
    }),
  ),
  bookingFields: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        NameDefaultFieldInput20240614Schema,
        EmailDefaultFieldInput20240614Schema,
        TitleDefaultFieldInput20240614Schema,
        LocationDefaultFieldInput20240614Schema,
        NotesDefaultFieldInput20240614Schema,
        GuestsDefaultFieldInput20240614Schema,
        RescheduleReasonDefaultFieldInput20240614Schema,
        PhoneFieldInput20240614Schema,
        AddressFieldInput20240614Schema,
        TextFieldInput20240614Schema,
        NumberFieldInput20240614Schema,
        TextAreaFieldInput20240614Schema,
        SelectFieldInput20240614Schema,
        MultiSelectFieldInput20240614Schema,
        MultiEmailFieldInput20240614Schema,
        CheckboxGroupFieldInput20240614Schema,
        RadioGroupFieldInput20240614Schema,
        BooleanFieldInput20240614Schema,
      ]),
    ).annotate({
      description:
        'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
    }),
  ),
  disableGuests: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, person booking this event can't add guests via their emails.",
    }),
  ),
  slotInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
    }),
  ),
  minimumBookingNotice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Minimum number of minutes before the event that a booking can be made.',
    }),
  ),
  beforeEventBuffer: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
    }),
  ),
  afterEventBuffer: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
    }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If you want that this event has different schedule than user's default one you can specify it here.",
    }),
  ),
  bookingLimitsCount: Schema.optionalKey(
    Schema.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Limit how many times this event can be booked',
    }),
  ),
  bookerActiveBookingsLimit: Schema.optionalKey(
    Schema.Union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Limit the number of active bookings a booker can make for this event type.',
    }),
  ),
  onlyShowFirstAvailableSlot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
    }),
  ),
  bookingLimitsDuration: Schema.optionalKey(
    Schema.Union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Limit total amount of time that this event can be booked',
    }),
  ),
  bookingWindow: Schema.optionalKey(
    Schema.Union([
      BusinessDaysWindow20240614Schema,
      CalendarDaysWindow20240614Schema,
      RangeWindow20240614Schema,
      Disabled20240614Schema,
    ]).annotate({ description: 'Limit how far in the future this event can be booked' }),
  ),
  offsetStart: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Offset timeslots shown to bookers by a specified number of minutes',
    }),
  ),
  bookerLayouts: Schema.optionalKey(
    BookerLayouts20240614Schema.annotate({
      description:
        'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
    }),
  ),
  confirmationPolicy: Schema.optionalKey(
    Schema.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema]).annotate({
      description:
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
    }),
  ),
  recurrence: Schema.optionalKey(
    Schema.Union([Recurrence20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Create a recurring event type.',
    }),
  ),
  requiresBookerEmailVerification: Schema.optionalKey(Schema.Boolean),
  hideCalendarNotes: Schema.optionalKey(Schema.Boolean),
  lockTimeZoneToggleOnBookingPage: Schema.optionalKey(Schema.Boolean),
  color: Schema.optionalKey(EventTypeColor20240614Schema),
  seats: Schema.optionalKey(
    Schema.Union([Seats20240614Schema, Disabled20240614Schema]).annotate({
      description: 'Create an event type with multiple seats.',
    }),
  ),
  customName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
      jsonSchemaExamples: ['{Event type title} between {Organiser} and {Scheduler}'],
    }),
  ),
  destinationCalendar: Schema.optionalKey(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: Schema.optionalKey(Schema.Boolean),
  hideCalendarEventDetails: Schema.optionalKey(Schema.Boolean),
  successRedirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
      jsonSchemaExamples: ['https://masterchief.com/argentina/flan/video/9129412'],
    }),
  ),
  hideOrganizerEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: Schema.optionalKey(
    CalVideoSettingsSchema.annotate({ description: 'Cal video settings for the event type' }),
  ),
  hidden: Schema.optionalKey(Schema.Boolean),
  bookingRequiresAuthentication: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  }),
  disableCancelling: Schema.optionalKey(
    DisableCancelling20240614Schema.annotate({
      description: 'Settings for disabling cancelling of this event type.',
      jsonSchemaExamples: [{ disabled: true }],
    }),
  ),
  disableRescheduling: Schema.optionalKey(
    DisableRescheduling20240614Schema.annotate({
      description:
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
      jsonSchemaExamples: [{ disabled: false, minutesBefore: 60 }],
    }),
  ),
  interfaceLanguage: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
    }),
  ),
  allowReschedulingPastBookings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Enabling this option allows for past events to be rescheduled.' }),
  allowReschedulingCancelledBookings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
  }),
  showOptimizedSlots: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Arrange time slots to optimize availability.' }),
  locations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        InputAddressLocation20240614Schema,
        InputLinkLocation20240614Schema,
        InputIntegrationLocation20240614Schema,
        InputPhoneLocation20240614Schema,
        InputAttendeeAddressLocation20240614Schema,
        InputAttendeePhoneLocation20240614Schema,
        InputAttendeeDefinedLocation20240614Schema,
      ]),
    ).annotate({
      description:
        'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
    }),
  ),
})

export type UpdateEventTypeInput20240614 = Schema.Schema.Type<
  typeof UpdateEventTypeInput20240614Schema
>

export const UpdateEventTypeOutput20240614Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: EventTypeOutput20240614Schema,
})

export type UpdateEventTypeOutput20240614 = Schema.Schema.Type<
  typeof UpdateEventTypeOutput20240614Schema
>

export const DeleteData20240614Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  lengthInMinutes: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Learn the secrets of masterchief!'] }),
  slug: Schema.String,
})

export type DeleteData20240614 = Schema.Schema.Type<typeof DeleteData20240614Schema>

export const DeleteEventTypeOutput20240614Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: DeleteData20240614Schema,
})

export type DeleteEventTypeOutput20240614 = Schema.Schema.Type<
  typeof DeleteEventTypeOutput20240614Schema
>

export const SelectedCalendarsInputDtoSchema = Schema.Struct({
  integration: Schema.String,
  externalId: Schema.String,
  credentialId: Schema.Number,
  delegationCredentialId: Schema.optionalKey(Schema.String),
})

export type SelectedCalendarsInputDto = Schema.Schema.Type<typeof SelectedCalendarsInputDtoSchema>

export const SelectedCalendarOutputDtoSchema = Schema.Struct({
  userId: Schema.Number,
  integration: Schema.String,
  externalId: Schema.String,
  credentialId: Schema.NullOr(Schema.Number),
})

export type SelectedCalendarOutputDto = Schema.Schema.Type<typeof SelectedCalendarOutputDtoSchema>

export const SelectedCalendarOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: SelectedCalendarOutputDtoSchema,
})

export type SelectedCalendarOutputResponseDto = Schema.Schema.Type<
  typeof SelectedCalendarOutputResponseDtoSchema
>

export const StripConnectOutputDtoSchema = Schema.Struct({ authUrl: Schema.String })

export type StripConnectOutputDto = Schema.Schema.Type<typeof StripConnectOutputDtoSchema>

export const StripConnectOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: StripConnectOutputDtoSchema,
})

export type StripConnectOutputResponseDto = Schema.Schema.Type<
  typeof StripConnectOutputResponseDtoSchema
>

export const StripCredentialsSaveOutputResponseDtoSchema = Schema.Struct({ url: Schema.String })

export type StripCredentialsSaveOutputResponseDto = Schema.Schema.Type<
  typeof StripCredentialsSaveOutputResponseDtoSchema
>

export const StripCredentialsCheckOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Struct({}).annotate({ jsonSchemaExamples: ['success'] }),
})

export type StripCredentialsCheckOutputResponseDto = Schema.Schema.Type<
  typeof StripCredentialsCheckOutputResponseDtoSchema
>

export const ScheduleAvailabilityInput20240611Schema = Schema.Struct({
  days: Schema.Array(
    Schema.Literals(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
  ).annotate({
    description: 'Array of days when schedule is active.',
    jsonSchemaExamples: [['Monday', 'Tuesday']],
  }),
  startTime: Schema.String.annotate({
    description: 'startTime must be a valid time in format HH:MM e.g. 08:00',
    jsonSchemaExamples: ['08:00'],
  }),
  endTime: Schema.String.annotate({
    description: 'endTime must be a valid time in format HH:MM e.g. 15:00',
    jsonSchemaExamples: ['15:00'],
  }),
})

export type ScheduleAvailabilityInput20240611 = Schema.Schema.Type<
  typeof ScheduleAvailabilityInput20240611Schema
>

export const ScheduleOverrideInput20240611Schema = Schema.Struct({
  date: Schema.String.annotate({ jsonSchemaExamples: ['2024-05-20'] }),
  startTime: Schema.String.annotate({
    description: 'startTime must be a valid time in format HH:MM e.g. 12:00',
    jsonSchemaExamples: ['12:00'],
  }),
  endTime: Schema.String.annotate({
    description: 'endTime must be a valid time in format HH:MM e.g. 13:00',
    jsonSchemaExamples: ['13:00'],
  }),
})

export type ScheduleOverrideInput20240611 = Schema.Schema.Type<
  typeof ScheduleOverrideInput20240611Schema
>

export const CreateScheduleInput20240611Schema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Catch up hours'] }),
  timeZone: Schema.String.annotate({
    description:
      'Timezone is used to calculate available times when an event using the schedule is booked.',
    jsonSchemaExamples: ['Europe/Rome'],
  }),
  availability: Schema.optionalKey(
    Schema.Array(ScheduleAvailabilityInput20240611Schema).annotate({
      description:
        'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
      jsonSchemaExamples: [
        [
          { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
          { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
        ],
      ],
    }),
  ),
  isDefault: Schema.Boolean.annotate({
    description:
      'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone.\n    Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
    jsonSchemaExamples: [true],
  }),
  overrides: Schema.optionalKey(
    Schema.Array(ScheduleOverrideInput20240611Schema).annotate({
      description: 'Need to change availability for a specific date? Add an override.',
      jsonSchemaExamples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]],
    }),
  ),
})

export type CreateScheduleInput20240611 = Schema.Schema.Type<
  typeof CreateScheduleInput20240611Schema
>

export const ScheduleOutput20240611Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [254] }),
  ownerId: Schema.Number.annotate({ jsonSchemaExamples: [478] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Catch up hours'] }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['Europe/Rome'] }),
  availability: Schema.Array(ScheduleAvailabilityInput20240611Schema).annotate({
    jsonSchemaExamples: [
      [
        { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
        { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
      ],
    ],
  }),
  isDefault: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  overrides: Schema.Array(ScheduleOverrideInput20240611Schema).annotate({
    jsonSchemaExamples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]],
  }),
})

export type ScheduleOutput20240611 = Schema.Schema.Type<typeof ScheduleOutput20240611Schema>

export const CreateScheduleOutput20240611Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ScheduleOutput20240611Schema,
})

export type CreateScheduleOutput20240611 = Schema.Schema.Type<
  typeof CreateScheduleOutput20240611Schema
>

export const GetDefaultScheduleOutput20240611Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ScheduleOutput20240611Schema,
})

export type GetDefaultScheduleOutput20240611 = Schema.Schema.Type<
  typeof GetDefaultScheduleOutput20240611Schema
>

export const GetScheduleOutput20240611Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.NullOr(ScheduleOutput20240611Schema),
  error: Schema.optionalKey(Schema.Struct({})),
})

export type GetScheduleOutput20240611 = Schema.Schema.Type<typeof GetScheduleOutput20240611Schema>

export const GetSchedulesOutput20240611Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(ScheduleOutput20240611Schema),
  error: Schema.optionalKey(Schema.Struct({})),
})

export type GetSchedulesOutput20240611 = Schema.Schema.Type<typeof GetSchedulesOutput20240611Schema>

export const UpdateScheduleInput20240611Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['One-on-one coaching'] })),
  timeZone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Europe/Rome'] })),
  availability: Schema.optionalKey(
    Schema.Array(ScheduleAvailabilityInput20240611Schema).annotate({
      jsonSchemaExamples: [[{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }]],
    }),
  ),
  isDefault: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  overrides: Schema.optionalKey(
    Schema.Array(ScheduleOverrideInput20240611Schema).annotate({
      jsonSchemaExamples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]],
    }),
  ),
})

export type UpdateScheduleInput20240611 = Schema.Schema.Type<
  typeof UpdateScheduleInput20240611Schema
>

export const UpdateScheduleOutput20240611Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ScheduleOutput20240611Schema,
  error: Schema.optionalKey(Schema.Struct({})),
})

export type UpdateScheduleOutput20240611 = Schema.Schema.Type<
  typeof UpdateScheduleOutput20240611Schema
>

export const DeleteScheduleOutput20240611Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
})

export type DeleteScheduleOutput20240611 = Schema.Schema.Type<
  typeof DeleteScheduleOutput20240611Schema
>

export const CreatePrivateLinkInputSchema = Schema.Struct({
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Expiration date for time-based links',
      jsonSchemaExamples: ['2024-12-31T23:59:59.000Z'],
    }),
  ),
  maxUsageCount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
      jsonSchemaExamples: [10],
    }),
})

export type CreatePrivateLinkInput = Schema.Schema.Type<typeof CreatePrivateLinkInputSchema>

export const TimeBasedPrivateLinkOutputSchema = Schema.Struct({
  linkId: Schema.String.annotate({
    description: 'The private link ID',
    jsonSchemaExamples: ['abc123def456'],
  }),
  eventTypeId: Schema.Number.annotate({
    description: 'Event type ID this link belongs to',
    jsonSchemaExamples: [123],
  }),
  isExpired: Schema.Boolean.annotate({
    description: 'Whether the link is currently expired',
    jsonSchemaExamples: [false],
  }),
  bookingUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Full booking URL for this private link',
    jsonSchemaExamples: ['https://cal.com/d/abc123def456/30min'],
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Expiration date for this time-based link',
    jsonSchemaExamples: ['2025-12-31T23:59:59.000Z'],
  }),
})

export type TimeBasedPrivateLinkOutput = Schema.Schema.Type<typeof TimeBasedPrivateLinkOutputSchema>

export const UsageBasedPrivateLinkOutputSchema = Schema.Struct({
  linkId: Schema.String.annotate({
    description: 'The private link ID',
    jsonSchemaExamples: ['abc123def456'],
  }),
  eventTypeId: Schema.Number.annotate({
    description: 'Event type ID this link belongs to',
    jsonSchemaExamples: [123],
  }),
  isExpired: Schema.Boolean.annotate({
    description: 'Whether the link is currently expired',
    jsonSchemaExamples: [false],
  }),
  bookingUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Full booking URL for this private link',
    jsonSchemaExamples: ['https://cal.com/d/abc123def456/30min'],
  }),
  maxUsageCount: Schema.Number.annotate({
    description: 'Maximum number of times this link can be used',
    jsonSchemaExamples: [10],
  }),
  usageCount: Schema.Number.annotate({
    description: 'Current usage count for this link',
    jsonSchemaExamples: [3],
  }),
})

export type UsageBasedPrivateLinkOutput = Schema.Schema.Type<
  typeof UsageBasedPrivateLinkOutputSchema
>

export const CreatePrivateLinkOutputSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Response status',
    jsonSchemaExamples: ['success'],
  }),
  data: Schema.Union([
    TimeBasedPrivateLinkOutputSchema,
    UsageBasedPrivateLinkOutputSchema,
  ]).annotate({ description: 'Created private link data (either time-based or usage-based)' }),
})

export type CreatePrivateLinkOutput = Schema.Schema.Type<typeof CreatePrivateLinkOutputSchema>

export const GetPrivateLinksOutputSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Response status',
    jsonSchemaExamples: ['success'],
  }),
  data: Schema.Array(
    Schema.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema]),
  ).annotate({
    description: 'Array of private links for the event type (mix of time-based and usage-based)',
  }),
})

export type GetPrivateLinksOutput = Schema.Schema.Type<typeof GetPrivateLinksOutputSchema>

export const UpdatePrivateLinkBodySchema = Schema.Struct({
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'New expiration date for time-based links',
      jsonSchemaExamples: ['2024-12-31T23:59:59.000Z'],
    }),
  ),
  maxUsageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'New maximum number of times the link can be used',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type UpdatePrivateLinkBody = Schema.Schema.Type<typeof UpdatePrivateLinkBodySchema>

export const UpdatePrivateLinkOutputSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Response status',
    jsonSchemaExamples: ['success'],
  }),
  data: Schema.Union([
    TimeBasedPrivateLinkOutputSchema,
    UsageBasedPrivateLinkOutputSchema,
  ]).annotate({ description: 'Updated private link data (either time-based or usage-based)' }),
})

export type UpdatePrivateLinkOutput = Schema.Schema.Type<typeof UpdatePrivateLinkOutputSchema>

export const DeletePrivateLinkOutputSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Response status',
    jsonSchemaExamples: ['success'],
  }),
  data: Schema.Struct({
    linkId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123def456'] })),
    message: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Private link deleted successfully'] }),
    ),
  }).annotate({ description: 'Deleted link information' }),
})

export type DeletePrivateLinkOutput = Schema.Schema.Type<typeof DeletePrivateLinkOutputSchema>

export const MeOrgOutputSchema = Schema.Struct({ isPlatform: Schema.Boolean, id: Schema.Number })

export type MeOrgOutput = Schema.Schema.Type<typeof MeOrgOutputSchema>

export const MeOutputSchema = Schema.Struct({
  id: Schema.Number,
  username: Schema.String,
  email: Schema.String,
  name: Schema.NullOr(Schema.String),
  avatarUrl: Schema.NullOr(Schema.String),
  bio: Schema.NullOr(Schema.String),
  timeFormat: Schema.Number,
  defaultScheduleId: Schema.NullOr(Schema.Number),
  weekStart: Schema.String,
  timeZone: Schema.String,
  organizationId: Schema.NullOr(Schema.Number),
  organization: Schema.optionalKey(MeOrgOutputSchema),
})

export type MeOutput = Schema.Schema.Type<typeof MeOutputSchema>

export const GetMeOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: MeOutputSchema,
})

export type GetMeOutput = Schema.Schema.Type<typeof GetMeOutputSchema>

export const UpdateMeOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: MeOutputSchema,
})

export type UpdateMeOutput = Schema.Schema.Type<typeof UpdateMeOutputSchema>

export const CreateIcsFeedInputDtoSchema = Schema.Struct({
  urls: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['https://cal.com/ics/feed.ics'] }),
  ).annotate({
    description: 'An array of ICS URLs',
    jsonSchemaExamples: [['https://cal.com/ics/feed.ics', 'http://cal.com/ics/feed.ics']],
  }),
  readOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to allowing writing to the calendar or not',
    jsonSchemaExamples: [false],
  }),
})

export type CreateIcsFeedInputDto = Schema.Schema.Type<typeof CreateIcsFeedInputDtoSchema>

export const CreateIcsFeedOutputSchema = Schema.Struct({
  id: Schema.Number.annotate({
    description: 'The id of the calendar credential',
    jsonSchemaExamples: [1234567890],
  }),
  type: Schema.String.annotate({
    description: 'The type of the calendar',
    jsonSchemaExamples: ['ics-feed_calendar'],
  }),
  userId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The user id of the user that created the calendar',
    jsonSchemaExamples: [1234567890],
  }),
  teamId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The team id of the user that created the calendar',
    jsonSchemaExamples: [1234567890],
  }),
  appId: Schema.NullOr(Schema.String).annotate({
    description: 'The slug of the calendar',
    jsonSchemaExamples: ['ics-feed'],
  }),
  invalid: Schema.NullOr(Schema.Boolean).annotate({
    description: 'Whether the calendar credentials are valid or not',
    jsonSchemaExamples: [false],
  }),
})

export type CreateIcsFeedOutput = Schema.Schema.Type<typeof CreateIcsFeedOutputSchema>

export const CreateIcsFeedOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: CreateIcsFeedOutputSchema,
})

export type CreateIcsFeedOutputResponseDto = Schema.Schema.Type<
  typeof CreateIcsFeedOutputResponseDtoSchema
>

export const BusyTimesOutputSchema = Schema.Struct({
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type BusyTimesOutput = Schema.Schema.Type<typeof BusyTimesOutputSchema>

export const GetBusyTimesOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(BusyTimesOutputSchema),
})

export type GetBusyTimesOutput = Schema.Schema.Type<typeof GetBusyTimesOutputSchema>

export const IntegrationSchema = Schema.Struct({
  appData: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  dirName: Schema.optionalKey(Schema.String),
  __template: Schema.optionalKey(Schema.String),
  name: Schema.String,
  description: Schema.String,
  installed: Schema.optionalKey(Schema.Boolean),
  type: Schema.String,
  title: Schema.optionalKey(Schema.String),
  variant: Schema.String,
  category: Schema.optionalKey(Schema.String),
  categories: Schema.Array(Schema.String),
  logo: Schema.String,
  publisher: Schema.String,
  slug: Schema.String,
  url: Schema.String,
  email: Schema.String,
  locationOption: Schema.NullOr(Schema.Struct({})),
})

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const PrimarySchema = Schema.Struct({
  externalId: Schema.String,
  integration: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  primary: Schema.NullOr(Schema.Boolean),
  readOnly: Schema.Boolean,
  email: Schema.optionalKey(Schema.String),
  isSelected: Schema.Boolean,
  credentialId: Schema.Number,
  delegationCredentialId: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Primary = Schema.Schema.Type<typeof PrimarySchema>

export const CalendarSchema = Schema.Struct({
  externalId: Schema.String,
  integration: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  primary: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  readOnly: Schema.Boolean,
  email: Schema.optionalKey(Schema.String),
  isSelected: Schema.Boolean,
  credentialId: Schema.Number,
  delegationCredentialId: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Calendar = Schema.Schema.Type<typeof CalendarSchema>

export const ConnectedCalendarSchema = Schema.Struct({
  integration: IntegrationSchema,
  credentialId: Schema.Number,
  delegationCredentialId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  primary: Schema.optionalKey(PrimarySchema),
  calendars: Schema.optionalKey(Schema.Array(CalendarSchema)),
})

export type ConnectedCalendar = Schema.Schema.Type<typeof ConnectedCalendarSchema>

export const DestinationCalendarSchema = Schema.Struct({
  id: Schema.Struct({}),
  integration: Schema.String,
  externalId: Schema.String,
  primaryEmail: Schema.NullOr(Schema.String),
  userId: Schema.NullOr(Schema.Number),
  eventTypeId: Schema.NullOr(Schema.Number),
  credentialId: Schema.NullOr(Schema.Number),
  delegationCredentialId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  primary: Schema.optionalKey(Schema.Boolean),
  readOnly: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(Schema.String),
  integrationTitle: Schema.optionalKey(Schema.String),
})

export type DestinationCalendar = Schema.Schema.Type<typeof DestinationCalendarSchema>

export const ConnectedCalendarsDataSchema = Schema.Struct({
  connectedCalendars: Schema.Array(ConnectedCalendarSchema),
  destinationCalendar: DestinationCalendarSchema,
})

export type ConnectedCalendarsData = Schema.Schema.Type<typeof ConnectedCalendarsDataSchema>

export const ConnectedCalendarsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ConnectedCalendarsDataSchema,
})

export type ConnectedCalendarsOutput = Schema.Schema.Type<typeof ConnectedCalendarsOutputSchema>

export const CreateCalendarCredentialsInputSchema = Schema.Struct({
  username: Schema.String,
  password: Schema.String,
})

export type CreateCalendarCredentialsInput = Schema.Schema.Type<
  typeof CreateCalendarCredentialsInputSchema
>

export const DeleteCalendarCredentialsInputBodyDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
    jsonSchemaExamples: [10],
  }),
})

export type DeleteCalendarCredentialsInputBodyDto = Schema.Schema.Type<
  typeof DeleteCalendarCredentialsInputBodyDtoSchema
>

export const DeletedCalendarCredentialsOutputDtoSchema = Schema.Struct({
  id: Schema.Number,
  type: Schema.String,
  userId: Schema.NullOr(Schema.Number),
  teamId: Schema.NullOr(Schema.Number),
  appId: Schema.NullOr(Schema.String),
  invalid: Schema.NullOr(Schema.Boolean),
})

export type DeletedCalendarCredentialsOutputDto = Schema.Schema.Type<
  typeof DeletedCalendarCredentialsOutputDtoSchema
>

export const DeletedCalendarCredentialsOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: DeletedCalendarCredentialsOutputDtoSchema,
})

export type DeletedCalendarCredentialsOutputResponseDto = Schema.Schema.Type<
  typeof DeletedCalendarCredentialsOutputResponseDtoSchema
>

export const BookingInputAddressLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `address` - it refers to address defined by the organizer.',
    jsonSchemaExamples: ['address'],
  }),
})

export type BookingInputAddressLocation20240813 = Schema.Schema.Type<
  typeof BookingInputAddressLocation20240813Schema
>

export const BookingInputAttendeeAddressLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeeAddress`',
    jsonSchemaExamples: ['attendeeAddress'],
  }),
  address: Schema.String.annotate({ jsonSchemaExamples: ['123 Example St, City, Country'] }),
})

export type BookingInputAttendeeAddressLocation20240813 = Schema.Schema.Type<
  typeof BookingInputAttendeeAddressLocation20240813Schema
>

export const BookingInputAttendeeDefinedLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeeDefined`',
    jsonSchemaExamples: ['attendeeDefined'],
  }),
  location: Schema.String.annotate({ jsonSchemaExamples: ['321 Example St, City, Country'] }),
})

export type BookingInputAttendeeDefinedLocation20240813 = Schema.Schema.Type<
  typeof BookingInputAttendeeDefinedLocation20240813Schema
>

export const BookingInputAttendeePhoneLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeePhone`',
    jsonSchemaExamples: ['attendeePhone'],
  }),
  phone: Schema.String.annotate({ jsonSchemaExamples: ['+37120993151'] }),
})

export type BookingInputAttendeePhoneLocation20240813 = Schema.Schema.Type<
  typeof BookingInputAttendeePhoneLocation20240813Schema
>

export const BookingInputIntegrationLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `integration`',
    jsonSchemaExamples: ['integration'],
  }),
  integration: Schema.Literals([
    'cal-video',
    'google-meet',
    'zoom',
    'whereby-video',
    'whatsapp-video',
    'webex-video',
    'telegram-video',
    'tandem',
    'sylaps-video',
    'skype-video',
    'sirius-video',
    'signal-video',
    'shimmer-video',
    'salesroom-video',
    'roam-video',
    'riverside-video',
    'ping-video',
    'office365-video',
    'mirotalk-video',
    'jitsi',
    'jelly-video',
    'jelly-conferencing',
    'huddle',
    'facetime-video',
    'element-call-video',
    'eightxeight-video',
    'discord-video',
    'demodesk-video',
    'campfire-video',
  ]).annotate({ jsonSchemaExamples: ['cal-video'] }),
})

export type BookingInputIntegrationLocation20240813 = Schema.Schema.Type<
  typeof BookingInputIntegrationLocation20240813Schema
>

export const BookingInputLinkLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `link` - it refers to link defined by the organizer.',
    jsonSchemaExamples: ['link'],
  }),
})

export type BookingInputLinkLocation20240813 = Schema.Schema.Type<
  typeof BookingInputLinkLocation20240813Schema
>

export const BookingInputPhoneLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
    jsonSchemaExamples: ['phone'],
  }),
})

export type BookingInputPhoneLocation20240813 = Schema.Schema.Type<
  typeof BookingInputPhoneLocation20240813Schema
>

export const BookingInputOrganizersDefaultAppLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only available for team event types and the only allowed value for type is `organizersDefaultApp` - it refers to the default app defined by the organizer.',
    jsonSchemaExamples: ['organizersDefaultApp'],
  }),
})

export type BookingInputOrganizersDefaultAppLocation20240813 = Schema.Schema.Type<
  typeof BookingInputOrganizersDefaultAppLocation20240813Schema
>

export const ValidateBookingLocation20240813Schema = Schema.Struct({})

export type ValidateBookingLocation20240813 = Schema.Schema.Type<
  typeof ValidateBookingLocation20240813Schema
>

export const CreateBookingAttendeeSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the attendee.',
    jsonSchemaExamples: ['John Doe'],
  }),
  timeZone: Schema.String.annotate({
    description: 'The time zone of the attendee.',
    jsonSchemaExamples: ['America/New_York'],
  }),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the attendee in international format.',
      jsonSchemaExamples: ['+919876543210'],
    }),
  ),
  language: Schema.Literals([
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
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('en')))
    .annotate({
      description: 'The preferred language of the attendee. Used for booking confirmation.',
      jsonSchemaExamples: ['it'],
    }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the attendee.',
      jsonSchemaExamples: ['john.doe@example.com'],
    }),
  ),
})

export type CreateBookingAttendee = Schema.Schema.Type<typeof CreateBookingAttendeeSchema>

export const RoutingSchema = Schema.Struct({
  responseId: Schema.Number.annotate({
    description: 'The ID of the routing form response that determined this booking assignment.',
    jsonSchemaExamples: [123],
  }),
  teamMemberIds: Schema.Array(Schema.Number).annotate({
    description: 'Array of team member IDs that were routed to handle this booking.',
    jsonSchemaExamples: [[101, 102]],
  }),
  teamMemberEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the team member assigned to handle this booking.',
      jsonSchemaExamples: ['john.doe@example.com'],
    }),
  ),
  skipContactOwner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to skip contact owner assignment from CRM integration.',
      jsonSchemaExamples: [true],
    }),
  ),
  crmAppSlug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CRM application slug for integration.',
      jsonSchemaExamples: ['salesforce'],
    }),
  ),
  crmOwnerRecordType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CRM owner record type for contact assignment.',
      jsonSchemaExamples: ['Account'],
    }),
  ),
})

export type Routing = Schema.Schema.Type<typeof RoutingSchema>

export const CreateBookingInput20240813Schema = Schema.Struct({
  start: Schema.String.annotate({
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
    jsonSchemaExamples: ['2024-08-13T09:00:00Z'],
  }),
  attendee: CreateBookingAttendeeSchema.annotate({ description: "The attendee's details." }),
  bookingFieldsResponses: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      jsonSchemaExamples: [{ customField: 'customValue' }],
    }),
  ),
  eventTypeId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
      jsonSchemaExamples: [123],
    }),
  ),
  eventTypeSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
      jsonSchemaExamples: ['my-event-type'],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
      jsonSchemaExamples: ['john-doe'],
    }),
  ),
  teamSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
      jsonSchemaExamples: ['john-doe'],
    }),
  ),
  organizationSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
      jsonSchemaExamples: ['acme-corp'],
    }),
  ),
  guests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An optional list of guest emails attending the event.',
      jsonSchemaExamples: [['guest1@example.com', 'guest2@example.com']],
    }),
  ),
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      jsonSchemaExamples: ['https://example.com/meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.optionalKey(
    Schema.Union([
      BookingInputAddressLocation20240813Schema,
      BookingInputAttendeeAddressLocation20240813Schema,
      BookingInputAttendeeDefinedLocation20240813Schema,
      BookingInputAttendeePhoneLocation20240813Schema,
      BookingInputIntegrationLocation20240813Schema,
      BookingInputLinkLocation20240813Schema,
      BookingInputPhoneLocation20240813Schema,
      BookingInputOrganizersDefaultAppLocation20240813Schema,
    ]).annotate({
      description:
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  lengthInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
      jsonSchemaExamples: [30],
    }),
  ),
  routing: Schema.optionalKey(
    RoutingSchema.annotate({
      description:
        'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
      jsonSchemaExamples: [{ responseId: 123, teamMemberIds: [101, 102] }],
    }),
  ),
  emailVerificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email verification code required when event type has email verification enabled.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
})

export type CreateBookingInput20240813 = Schema.Schema.Type<typeof CreateBookingInput20240813Schema>

export const CreateRecurringBookingInput20240813Schema = Schema.Struct({
  start: Schema.String.annotate({
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
    jsonSchemaExamples: ['2024-08-13T09:00:00Z'],
  }),
  attendee: CreateBookingAttendeeSchema.annotate({ description: "The attendee's details." }),
  bookingFieldsResponses: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      jsonSchemaExamples: [{ customField: 'customValue' }],
    }),
  ),
  eventTypeId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
      jsonSchemaExamples: [123],
    }),
  ),
  eventTypeSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
      jsonSchemaExamples: ['my-event-type'],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
      jsonSchemaExamples: ['john-doe'],
    }),
  ),
  teamSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
      jsonSchemaExamples: ['john-doe'],
    }),
  ),
  organizationSlug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
      jsonSchemaExamples: ['acme-corp'],
    }),
  ),
  guests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An optional list of guest emails attending the event.',
      jsonSchemaExamples: [['guest1@example.com', 'guest2@example.com']],
    }),
  ),
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      jsonSchemaExamples: ['https://example.com/meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.optionalKey(
    Schema.Union([
      BookingInputAddressLocation20240813Schema,
      BookingInputAttendeeAddressLocation20240813Schema,
      BookingInputAttendeeDefinedLocation20240813Schema,
      BookingInputAttendeePhoneLocation20240813Schema,
      BookingInputIntegrationLocation20240813Schema,
      BookingInputLinkLocation20240813Schema,
      BookingInputPhoneLocation20240813Schema,
      BookingInputOrganizersDefaultAppLocation20240813Schema,
    ]).annotate({
      description:
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  lengthInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
      jsonSchemaExamples: [30],
    }),
  ),
  routing: Schema.optionalKey(
    RoutingSchema.annotate({
      description:
        'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
      jsonSchemaExamples: [{ responseId: 123, teamMemberIds: [101, 102] }],
    }),
  ),
  emailVerificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email verification code required when event type has email verification enabled.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  recurrenceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than\n    event type recurrence count",
      jsonSchemaExamples: [5],
    }),
  ),
})

export type CreateRecurringBookingInput20240813 = Schema.Schema.Type<
  typeof CreateRecurringBookingInput20240813Schema
>

export const BookingHostSchema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['jane100@example.com'] }),
  displayEmail: Schema.String.annotate({
    description: 'Clean email for display purposes',
    jsonSchemaExamples: ['jane100@example.com'],
  }),
  username: Schema.String.annotate({ jsonSchemaExamples: ['jane100'] }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['America/Los_Angeles'] }),
})

export type BookingHost = Schema.Schema.Type<typeof BookingHostSchema>

export const EventTypeSchema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  slug: Schema.String.annotate({ jsonSchemaExamples: ['some-event'] }),
})

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const BookingAttendeeSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['john@example.com'] }),
  displayEmail: Schema.String.annotate({
    description: 'Clean email for display purposes',
    jsonSchemaExamples: ['john@example.com'],
  }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
  language: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  absent: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+1234567890'] })),
})

export type BookingAttendee = Schema.Schema.Type<typeof BookingAttendeeSchema>

export const BookingOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  uid: Schema.String.annotate({ jsonSchemaExamples: ['booking_uid_123'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Consultation'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: ['Learn how to integrate scheduling into marketplace.'],
  }),
  hosts: Schema.Array(BookingHostSchema),
  status: Schema.Literals(['cancelled', 'accepted', 'rejected', 'pending']).annotate({
    jsonSchemaExamples: ['accepted'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['canceller@example.com'] }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User rescheduled the event'] }),
  ),
  rescheduledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rescheduler@example.com'] }),
  ),
  rescheduledFromUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      jsonSchemaExamples: ['previous_uid_123'],
    }),
  ),
  rescheduledToUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the new booking to which this booking was rescheduled.',
      jsonSchemaExamples: ['new_uid_456'],
    }),
  ),
  start: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  end: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T16:30:00Z'] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  eventTypeId: Schema.Number.annotate({
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    jsonSchemaExamples: [50],
    jsonSchemaDeprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated - rely on 'location' field instead.",
      jsonSchemaExamples: ['https://example.com/recurring-meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/meeting'] }),
  absentHost: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
  icsUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of ICS event.',
      jsonSchemaExamples: ['ics_uid_123'],
    }),
  ),
  attendees: Schema.Array(BookingAttendeeSchema),
  guests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['guest1@example.com', 'guest2@example.com']],
    }),
  ),
  bookingFieldsResponses: Schema.Struct({}).annotate({
    description:
      'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    jsonSchemaExamples: [{ customField: 'customValue' }],
  }),
})

export type BookingOutput20240813 = Schema.Schema.Type<typeof BookingOutput20240813Schema>

export const RecurringBookingOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  uid: Schema.String.annotate({ jsonSchemaExamples: ['booking_uid_123'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Consultation'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: ['Learn how to integrate scheduling into marketplace.'],
  }),
  hosts: Schema.Array(BookingHostSchema),
  status: Schema.Literals(['cancelled', 'accepted', 'rejected', 'pending']).annotate({
    jsonSchemaExamples: ['accepted'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['canceller@example.com'] }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User rescheduled the event'] }),
  ),
  rescheduledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rescheduler@example.com'] }),
  ),
  rescheduledFromUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      jsonSchemaExamples: ['previous_uid_123'],
    }),
  ),
  rescheduledToUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the new booking to which this booking was rescheduled.',
      jsonSchemaExamples: ['new_uid_456'],
    }),
  ),
  start: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  end: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T16:30:00Z'] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  eventTypeId: Schema.Number.annotate({
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    jsonSchemaExamples: [50],
    jsonSchemaDeprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated - rely on 'location' field instead.",
      jsonSchemaExamples: ['https://example.com/recurring-meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/meeting'] }),
  absentHost: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
  icsUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of ICS event.',
      jsonSchemaExamples: ['ics_uid_123'],
    }),
  ),
  attendees: Schema.Array(BookingAttendeeSchema),
  guests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['guest1@example.com', 'guest2@example.com']],
    }),
  ),
  bookingFieldsResponses: Schema.Struct({}).annotate({
    description:
      'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    jsonSchemaExamples: [{ customField: 'customValue' }],
  }),
  recurringBookingUid: Schema.String.annotate({ jsonSchemaExamples: ['recurring_uid_987'] }),
})

export type RecurringBookingOutput20240813 = Schema.Schema.Type<
  typeof RecurringBookingOutput20240813Schema
>

export const SeatedAttendeeSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['john@example.com'] }),
  displayEmail: Schema.String.annotate({
    description: 'Clean email for display purposes',
    jsonSchemaExamples: ['john@example.com'],
  }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
  language: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  absent: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+1234567890'] })),
  seatUid: Schema.String.annotate({ jsonSchemaExamples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  bookingFieldsResponses: Schema.Struct({}).annotate({
    description:
      'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    jsonSchemaExamples: [{ customField: 'customValue' }],
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
})

export type SeatedAttendee = Schema.Schema.Type<typeof SeatedAttendeeSchema>

export const CreateSeatedBookingOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  uid: Schema.String.annotate({ jsonSchemaExamples: ['booking_uid_123'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Consultation'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: ['Learn how to integrate scheduling into marketplace.'],
  }),
  hosts: Schema.Array(BookingHostSchema),
  status: Schema.Literals(['cancelled', 'accepted', 'rejected', 'pending']).annotate({
    jsonSchemaExamples: ['accepted'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['canceller@example.com'] }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User rescheduled the event'] }),
  ),
  rescheduledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rescheduler@example.com'] }),
  ),
  rescheduledFromUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      jsonSchemaExamples: ['previous_uid_123'],
    }),
  ),
  rescheduledToUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the new booking to which this booking was rescheduled.',
      jsonSchemaExamples: ['new_uid_456'],
    }),
  ),
  start: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  end: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T16:30:00Z'] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  eventTypeId: Schema.Number.annotate({
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    jsonSchemaExamples: [50],
    jsonSchemaDeprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated - rely on 'location' field instead.",
      jsonSchemaExamples: ['https://example.com/recurring-meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/meeting'] }),
  absentHost: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
  icsUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of ICS event.',
      jsonSchemaExamples: ['ics_uid_123'],
    }),
  ),
  seatUid: Schema.String.annotate({ jsonSchemaExamples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  attendees: Schema.Array(SeatedAttendeeSchema),
})

export type CreateSeatedBookingOutput20240813 = Schema.Schema.Type<
  typeof CreateSeatedBookingOutput20240813Schema
>

export const CreateRecurringSeatedBookingOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  uid: Schema.String.annotate({ jsonSchemaExamples: ['booking_uid_123'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Consultation'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: ['Learn how to integrate scheduling into marketplace.'],
  }),
  hosts: Schema.Array(BookingHostSchema),
  status: Schema.Literals(['cancelled', 'accepted', 'rejected', 'pending']).annotate({
    jsonSchemaExamples: ['accepted'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['canceller@example.com'] }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User rescheduled the event'] }),
  ),
  rescheduledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rescheduler@example.com'] }),
  ),
  rescheduledFromUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      jsonSchemaExamples: ['previous_uid_123'],
    }),
  ),
  rescheduledToUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the new booking to which this booking was rescheduled.',
      jsonSchemaExamples: ['new_uid_456'],
    }),
  ),
  start: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  end: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T16:30:00Z'] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  eventTypeId: Schema.Number.annotate({
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    jsonSchemaExamples: [50],
    jsonSchemaDeprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated - rely on 'location' field instead.",
      jsonSchemaExamples: ['https://example.com/recurring-meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/meeting'] }),
  absentHost: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
  icsUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of ICS event.',
      jsonSchemaExamples: ['ics_uid_123'],
    }),
  ),
  seatUid: Schema.String.annotate({ jsonSchemaExamples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  attendees: Schema.Array(SeatedAttendeeSchema),
  recurringBookingUid: Schema.String.annotate({ jsonSchemaExamples: ['recurring_uid_987'] }),
})

export type CreateRecurringSeatedBookingOutput20240813 = Schema.Schema.Type<
  typeof CreateRecurringSeatedBookingOutput20240813Schema
>

export const CreateBookingOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([
    BookingOutput20240813Schema,
    Schema.Array(RecurringBookingOutput20240813Schema),
    CreateSeatedBookingOutput20240813Schema,
    Schema.Array(CreateRecurringSeatedBookingOutput20240813Schema),
  ]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object or an array of RecurringBookingOutput objects',
  }),
})

export type CreateBookingOutput20240813 = Schema.Schema.Type<
  typeof CreateBookingOutput20240813Schema
>

export const GetSeatedBookingOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  uid: Schema.String.annotate({ jsonSchemaExamples: ['booking_uid_123'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Consultation'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: ['Learn how to integrate scheduling into marketplace.'],
  }),
  hosts: Schema.Array(BookingHostSchema),
  status: Schema.Literals(['cancelled', 'accepted', 'rejected', 'pending']).annotate({
    jsonSchemaExamples: ['accepted'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['canceller@example.com'] }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User rescheduled the event'] }),
  ),
  rescheduledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rescheduler@example.com'] }),
  ),
  rescheduledFromUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      jsonSchemaExamples: ['previous_uid_123'],
    }),
  ),
  rescheduledToUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the new booking to which this booking was rescheduled.',
      jsonSchemaExamples: ['new_uid_456'],
    }),
  ),
  start: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  end: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T16:30:00Z'] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  eventTypeId: Schema.Number.annotate({
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    jsonSchemaExamples: [50],
    jsonSchemaDeprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated - rely on 'location' field instead.",
      jsonSchemaExamples: ['https://example.com/recurring-meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/meeting'] }),
  absentHost: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
  icsUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of ICS event.',
      jsonSchemaExamples: ['ics_uid_123'],
    }),
  ),
  attendees: Schema.Array(SeatedAttendeeSchema),
})

export type GetSeatedBookingOutput20240813 = Schema.Schema.Type<
  typeof GetSeatedBookingOutput20240813Schema
>

export const GetRecurringSeatedBookingOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  uid: Schema.String.annotate({ jsonSchemaExamples: ['booking_uid_123'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Consultation'] }),
  description: Schema.String.annotate({
    jsonSchemaExamples: ['Learn how to integrate scheduling into marketplace.'],
  }),
  hosts: Schema.Array(BookingHostSchema),
  status: Schema.Literals(['cancelled', 'accepted', 'rejected', 'pending']).annotate({
    jsonSchemaExamples: ['accepted'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['canceller@example.com'] }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User rescheduled the event'] }),
  ),
  rescheduledByEmail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rescheduler@example.com'] }),
  ),
  rescheduledFromUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      jsonSchemaExamples: ['previous_uid_123'],
    }),
  ),
  rescheduledToUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of the new booking to which this booking was rescheduled.',
      jsonSchemaExamples: ['new_uid_456'],
    }),
  ),
  start: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  end: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T16:30:00Z'] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [60] }),
  eventTypeId: Schema.Number.annotate({
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    jsonSchemaExamples: [50],
    jsonSchemaDeprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated - rely on 'location' field instead.",
      jsonSchemaExamples: ['https://example.com/recurring-meeting'],
      jsonSchemaDeprecated: true,
    }),
  ),
  location: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/meeting'] }),
  absentHost: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: Schema.String.annotate({ jsonSchemaExamples: ['2024-08-13T15:30:00Z'] }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ key: 'value' }] }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
  icsUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UID of ICS event.',
      jsonSchemaExamples: ['ics_uid_123'],
    }),
  ),
  attendees: Schema.Array(SeatedAttendeeSchema),
  recurringBookingUid: Schema.String.annotate({ jsonSchemaExamples: ['recurring_uid_987'] }),
})

export type GetRecurringSeatedBookingOutput20240813 = Schema.Schema.Type<
  typeof GetRecurringSeatedBookingOutput20240813Schema
>

export const GetBookingOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([
    BookingOutput20240813Schema,
    RecurringBookingOutput20240813Schema,
    Schema.Array(RecurringBookingOutput20240813Schema),
    GetSeatedBookingOutput20240813Schema,
    GetRecurringSeatedBookingOutput20240813Schema,
    Schema.Array(GetRecurringSeatedBookingOutput20240813Schema),
  ]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
  }),
  error: Schema.optionalKey(Schema.Struct({})),
})

export type GetBookingOutput20240813 = Schema.Schema.Type<typeof GetBookingOutput20240813Schema>

export const RecordingItemSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
  roomName: Schema.String.annotate({ jsonSchemaExamples: ['daily-video-room-123'] }),
  startTs: Schema.Number.annotate({ jsonSchemaExamples: [1678901234] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['completed'] }),
  maxParticipants: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [3600] }),
  shareToken: Schema.String.annotate({ jsonSchemaExamples: ['share-token-123'] }),
  downloadLink: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['https://cal-video-recordings.s3.us-east-2.amazonaws.com/meetco/123s'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Error message'] }),
  ),
})

export type RecordingItem = Schema.Schema.Type<typeof RecordingItemSchema>

export const GetBookingRecordingsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  error: Schema.optionalKey(Schema.Struct({})),
  data: Schema.Array(RecordingItemSchema),
})

export type GetBookingRecordingsOutput = Schema.Schema.Type<typeof GetBookingRecordingsOutputSchema>

export const GetBookingTranscriptsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['https://transcript1.com', 'https://transcript2.com']],
  }),
  error: Schema.optionalKey(Schema.Struct({})),
})

export type GetBookingTranscriptsOutput = Schema.Schema.Type<
  typeof GetBookingTranscriptsOutputSchema
>

export const PaginationMetaDtoSchema = Schema.Struct({
  totalItems: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'The total number of items available across all pages, matching the query criteria.',
    jsonSchemaExamples: [123],
  }),
  remainingItems: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
    jsonSchemaExamples: [103],
  }),
  returnedItems: Schema.Number.annotate({
    description: 'The number of items returned in the current page.',
    jsonSchemaExamples: [10],
  }),
  itemsPerPage: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The maximum number of items requested per page.',
    jsonSchemaExamples: [10],
  }),
  currentPage: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The current page number being returned.',
    jsonSchemaExamples: [2],
  }),
  totalPages: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The total number of pages available.',
    jsonSchemaExamples: [13],
  }),
  hasNextPage: Schema.Boolean.annotate({
    description: 'Indicates if there is a subsequent page available after the current one.',
    jsonSchemaExamples: [true],
  }),
  hasPreviousPage: Schema.Boolean.annotate({
    description: 'Indicates if there is a preceding page available before the current one.',
    jsonSchemaExamples: [true],
  }),
})

export type PaginationMetaDto = Schema.Schema.Type<typeof PaginationMetaDtoSchema>

export const GetBookingsOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(
    Schema.Union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
    ]),
  ).annotate({
    description:
      'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
  }),
  pagination: PaginationMetaDtoSchema,
  error: Schema.optionalKey(Schema.Struct({})),
})

export type GetBookingsOutput20240813 = Schema.Schema.Type<typeof GetBookingsOutput20240813Schema>

export const RescheduleBookingInput20240813Schema = Schema.Struct({
  start: Schema.String.annotate({
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
    jsonSchemaExamples: ['2024-08-13T09:00:00Z'],
  }),
  rescheduledBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
    }),
  ),
  reschedulingReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason for rescheduling the booking',
      jsonSchemaExamples: ['User requested reschedule'],
    }),
  ),
  emailVerificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email verification code required when event type has email verification enabled.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
})

export type RescheduleBookingInput20240813 = Schema.Schema.Type<
  typeof RescheduleBookingInput20240813Schema
>

export const RescheduleSeatedBookingInput20240813Schema = Schema.Struct({
  start: Schema.String.annotate({
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
    jsonSchemaExamples: ['2024-08-13T09:00:00Z'],
  }),
  rescheduledBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
    }),
  ),
  seatUid: Schema.String.annotate({
    description: 'Uid of the specific seat within booking.',
    jsonSchemaExamples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'],
  }),
  emailVerificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email verification code required when event type has email verification enabled.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
})

export type RescheduleSeatedBookingInput20240813 = Schema.Schema.Type<
  typeof RescheduleSeatedBookingInput20240813Schema
>

export const RescheduleBookingOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([
    BookingOutput20240813Schema,
    RecurringBookingOutput20240813Schema,
    CreateSeatedBookingOutput20240813Schema,
    CreateRecurringSeatedBookingOutput20240813Schema,
  ]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
  }),
})

export type RescheduleBookingOutput20240813 = Schema.Schema.Type<
  typeof RescheduleBookingOutput20240813Schema
>

export const CancelBookingInput20240813Schema = Schema.Struct({
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
  cancelSubsequentBookings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
    }),
  ),
})

export type CancelBookingInput20240813 = Schema.Schema.Type<typeof CancelBookingInput20240813Schema>

export const CancelSeatedBookingInput20240813Schema = Schema.Struct({
  seatUid: Schema.String.annotate({
    description: 'Uid of the specific seat within booking.',
    jsonSchemaExamples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'],
  }),
  cancellationReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['User requested cancellation'] }),
  ),
})

export type CancelSeatedBookingInput20240813 = Schema.Schema.Type<
  typeof CancelSeatedBookingInput20240813Schema
>

export const CancelBookingOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([
    BookingOutput20240813Schema,
    RecurringBookingOutput20240813Schema,
    Schema.Array(RecurringBookingOutput20240813Schema),
    GetSeatedBookingOutput20240813Schema,
    GetRecurringSeatedBookingOutput20240813Schema,
    Schema.Array(GetRecurringSeatedBookingOutput20240813Schema),
  ]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
  }),
})

export type CancelBookingOutput20240813 = Schema.Schema.Type<
  typeof CancelBookingOutput20240813Schema
>

export const MarkAbsentAttendeeSchema = Schema.Struct({
  email: Schema.String,
  absent: Schema.Boolean,
})

export type MarkAbsentAttendee = Schema.Schema.Type<typeof MarkAbsentAttendeeSchema>

export const MarkAbsentBookingInput20240813Schema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the host was absent',
      jsonSchemaExamples: [false],
    }),
  ),
  attendees: Schema.optionalKey(Schema.Array(MarkAbsentAttendeeSchema)),
})

export type MarkAbsentBookingInput20240813 = Schema.Schema.Type<
  typeof MarkAbsentBookingInput20240813Schema
>

export const MarkAbsentBookingOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([BookingOutput20240813Schema, RecurringBookingOutput20240813Schema]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
  }),
})

export type MarkAbsentBookingOutput20240813 = Schema.Schema.Type<
  typeof MarkAbsentBookingOutput20240813Schema
>

export const ReassignedToDtoSchema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['john.doe@example.com'] }),
  displayEmail: Schema.String.annotate({
    description: 'Clean email for display purposes',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
})

export type ReassignedToDto = Schema.Schema.Type<typeof ReassignedToDtoSchema>

type ReassignBookingOutput20240813Type = {
  status: 'success' | 'error'
  data: ReassignBookingOutput20240813Type
}

export const ReassignBookingOutput20240813Schema: Schema.Codec<
  ReassignBookingOutput20240813Type,
  unknown
> = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([Schema.suspend(() => ReassignBookingOutput20240813Schema)]).annotate({
    description:
      'Booking data, which can be either a ReassignAutoBookingOutput object or a ReassignManualBookingOutput object',
  }),
})

export type ReassignBookingOutput20240813 = Schema.Schema.Type<
  typeof ReassignBookingOutput20240813Schema
>

export const ReassignToUserBookingInput20240813Schema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason for reassigning the booking',
      jsonSchemaExamples: ['Host has to take another call'],
    }),
  ),
})

export type ReassignToUserBookingInput20240813 = Schema.Schema.Type<
  typeof ReassignToUserBookingInput20240813Schema
>

export const DeclineBookingInput20240813Schema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason for declining a booking that requires a confirmation',
      jsonSchemaExamples: ['Host has to take another call'],
    }),
  ),
})

export type DeclineBookingInput20240813 = Schema.Schema.Type<
  typeof DeclineBookingInput20240813Schema
>

export const CalendarLinkSchema = Schema.Struct({
  label: Schema.String.annotate({ description: 'The label of the calendar link' }),
  link: Schema.String.annotate({ description: 'The link to the calendar' }),
})

export type CalendarLink = Schema.Schema.Type<typeof CalendarLinkSchema>

export const CalendarLinksOutput20240813Schema = Schema.Struct({
  status: Schema.Struct({}).annotate({
    description: "The status of the request, always 'success' for successful responses",
    jsonSchemaExamples: ['success'],
  }),
  data: Schema.Array(CalendarLinkSchema).annotate({
    description: 'Calendar links for the booking',
  }),
})

export type CalendarLinksOutput20240813 = Schema.Schema.Type<
  typeof CalendarLinksOutput20240813Schema
>

export const BookingReferenceSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'The type of the booking reference' }),
  eventUid: Schema.String.annotate({ description: 'The event uid of the booking' }),
  destinationCalendarId: Schema.NullOr(Schema.String).annotate({
    description: 'The id of the calendar the event is created in',
  }),
  id: Schema.Number.annotate({ description: 'The id of the booking reference' }),
})

export type BookingReference = Schema.Schema.Type<typeof BookingReferenceSchema>

export const BookingReferencesOutput20240813Schema = Schema.Struct({
  status: Schema.Struct({}).annotate({
    description: "The status of the request, always 'success' for successful responses",
    jsonSchemaExamples: ['success'],
  }),
  data: Schema.Array(BookingReferenceSchema).annotate({ description: 'Booking References' }),
})

export type BookingReferencesOutput20240813 = Schema.Schema.Type<
  typeof BookingReferencesOutput20240813Schema
>

export const CalMeetingParticipantSchema = Schema.Struct({
  userId: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['user123'] }),
  userName: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['John Doe'] }),
  joinTime: Schema.Number.annotate({ jsonSchemaExamples: [1678901234] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [3600] }),
})

export type CalMeetingParticipant = Schema.Schema.Type<typeof CalMeetingParticipantSchema>

export const CalMeetingSessionSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['session123'] }),
  room: Schema.String.annotate({ jsonSchemaExamples: ['daily-video-room-123'] }),
  startTime: Schema.Number.annotate({ jsonSchemaExamples: [1678901234] }),
  duration: Schema.Number.annotate({ jsonSchemaExamples: [3600] }),
  ongoing: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  maxParticipants: Schema.Number.annotate({ jsonSchemaExamples: [10] }),
  participants: Schema.Array(CalMeetingParticipantSchema),
})

export type CalMeetingSession = Schema.Schema.Type<typeof CalMeetingSessionSchema>

export const GetBookingVideoSessionsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(CalMeetingSessionSchema),
  error: Schema.optionalKey(Schema.Struct({})),
})

export type GetBookingVideoSessionsOutput = Schema.Schema.Type<
  typeof GetBookingVideoSessionsOutputSchema
>

export const BookingAttendeeWithId20240813Schema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['john@example.com'] }),
  displayEmail: Schema.String.annotate({
    description: 'Clean email for display purposes',
    jsonSchemaExamples: ['john@example.com'],
  }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
  language: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  absent: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+1234567890'] })),
  id: Schema.Number.annotate({ jsonSchemaExamples: [251] }),
})

export type BookingAttendeeWithId20240813 = Schema.Schema.Type<
  typeof BookingAttendeeWithId20240813Schema
>

export const GetBookingAttendeesOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(BookingAttendeeWithId20240813Schema),
})

export type GetBookingAttendeesOutput20240813 = Schema.Schema.Type<
  typeof GetBookingAttendeesOutput20240813Schema
>

export const GetBookingAttendeeOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: BookingAttendeeWithId20240813Schema,
})

export type GetBookingAttendeeOutput20240813 = Schema.Schema.Type<
  typeof GetBookingAttendeeOutput20240813Schema
>

export const AddAttendeeInput20240813Schema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the attendee.',
    jsonSchemaExamples: ['John Doe'],
  }),
  timeZone: Schema.String.annotate({
    description: 'The time zone of the attendee.',
    jsonSchemaExamples: ['America/New_York'],
  }),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the attendee in international format.',
      jsonSchemaExamples: ['+919876543210'],
    }),
  ),
  language: Schema.Literals([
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
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('en')))
    .annotate({
      description: 'The preferred language of the attendee. Used for booking confirmation.',
      jsonSchemaExamples: ['it'],
    }),
  email: Schema.String.annotate({
    description: 'The email of the attendee.',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
})

export type AddAttendeeInput20240813 = Schema.Schema.Type<typeof AddAttendeeInput20240813Schema>

export const BookingAttendeeOutput20240813Schema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['john@example.com'] }),
  displayEmail: Schema.String.annotate({
    description: 'Clean email for display purposes',
    jsonSchemaExamples: ['john@example.com'],
  }),
  timeZone: Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
  language: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['en'] }),
  ),
  absent: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+1234567890'] })),
  id: Schema.Number.annotate({ jsonSchemaExamples: [251] }),
  bookingId: Schema.Number.annotate({ jsonSchemaExamples: [313] }),
})

export type BookingAttendeeOutput20240813 = Schema.Schema.Type<
  typeof BookingAttendeeOutput20240813Schema
>

export const AddAttendeeOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: BookingAttendeeOutput20240813Schema,
})

export type AddAttendeeOutput20240813 = Schema.Schema.Type<typeof AddAttendeeOutput20240813Schema>

export const RemovedAttendeeOutput20240813Schema = Schema.Struct({
  id: Schema.Number.annotate({ description: 'The ID of the attendee.', jsonSchemaExamples: [123] }),
  bookingId: Schema.Number.annotate({
    description: 'The ID of the booking.',
    jsonSchemaExamples: [456],
  }),
  name: Schema.String.annotate({
    description: 'The name of the attendee.',
    jsonSchemaExamples: ['John Doe'],
  }),
  email: Schema.String.annotate({
    description: 'The email of the attendee.',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  timeZone: Schema.String.annotate({
    description: 'The time zone of the attendee.',
    jsonSchemaExamples: ['America/New_York'],
  }),
})

export type RemovedAttendeeOutput20240813 = Schema.Schema.Type<
  typeof RemovedAttendeeOutput20240813Schema
>

export const RemoveAttendeeOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: RemovedAttendeeOutput20240813Schema,
})

export type RemoveAttendeeOutput20240813 = Schema.Schema.Type<
  typeof RemoveAttendeeOutput20240813Schema
>

export const GuestSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email of the guest.',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the guest.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time zone of the guest.',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the guest in international format.',
      jsonSchemaExamples: ['+919876543210'],
    }),
  ),
  language: Schema.Literals([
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
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('en')))
    .annotate({
      description: 'The preferred language of the guest. Used for booking confirmation.',
      jsonSchemaExamples: ['it'],
    }),
})

export type Guest = Schema.Schema.Type<typeof GuestSchema>

export const AddGuestsInput20240813Schema = Schema.Struct({
  guests: Schema.Array(GuestSchema).annotate({
    description: 'Array of guests to add to the booking. Maximum 10 guests per request.',
    jsonSchemaExamples: [
      [
        { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
        { email: 'jane.smith@example.com', name: 'Jane Smith' },
      ],
    ],
  }),
})

export type AddGuestsInput20240813 = Schema.Schema.Type<typeof AddGuestsInput20240813Schema>

export const AddGuestsOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([
    BookingOutput20240813Schema,
    RecurringBookingOutput20240813Schema,
    Schema.Array(RecurringBookingOutput20240813Schema),
    GetSeatedBookingOutput20240813Schema,
    GetRecurringSeatedBookingOutput20240813Schema,
    Schema.Array(GetRecurringSeatedBookingOutput20240813Schema),
  ]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
  }),
})

export type AddGuestsOutput20240813 = Schema.Schema.Type<typeof AddGuestsOutput20240813Schema>

export const UpdateInputAddressLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `address` - it refers to address defined by the organizer.',
    jsonSchemaExamples: ['address'],
  }),
  address: Schema.String.annotate({ jsonSchemaExamples: ['123 Example St, City, Country'] }),
})

export type UpdateInputAddressLocation20240813 = Schema.Schema.Type<
  typeof UpdateInputAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeAddressLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeeAddress`',
    jsonSchemaExamples: ['attendeeAddress'],
  }),
  address: Schema.String.annotate({ jsonSchemaExamples: ['123 Example St, City, Country'] }),
})

export type UpdateBookingInputAttendeeAddressLocation20240813 = Schema.Schema.Type<
  typeof UpdateBookingInputAttendeeAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeDefinedLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeeDefined`',
    jsonSchemaExamples: ['attendeeDefined'],
  }),
  location: Schema.String.annotate({ jsonSchemaExamples: ['321 Example St, City, Country'] }),
})

export type UpdateBookingInputAttendeeDefinedLocation20240813 = Schema.Schema.Type<
  typeof UpdateBookingInputAttendeeDefinedLocation20240813Schema
>

export const UpdateBookingInputAttendeePhoneLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `attendeePhone`',
    jsonSchemaExamples: ['attendeePhone'],
  }),
  phone: Schema.String.annotate({ jsonSchemaExamples: ['+37120993151'] }),
})

export type UpdateBookingInputAttendeePhoneLocation20240813 = Schema.Schema.Type<
  typeof UpdateBookingInputAttendeePhoneLocation20240813Schema
>

export const UpdateBookingInputLinkLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `link` - it refers to link defined by the organizer.',
    jsonSchemaExamples: ['link'],
  }),
  link: Schema.String.annotate({ jsonSchemaExamples: ['https://meet.google.com/txi-fein-xyz'] }),
})

export type UpdateBookingInputLinkLocation20240813 = Schema.Schema.Type<
  typeof UpdateBookingInputLinkLocation20240813Schema
>

export const UpdateBookingInputPhoneLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
    jsonSchemaExamples: ['phone'],
  }),
  phone: Schema.String.annotate({ jsonSchemaExamples: ['+37120993151'] }),
})

export type UpdateBookingInputPhoneLocation20240813 = Schema.Schema.Type<
  typeof UpdateBookingInputPhoneLocation20240813Schema
>

export const UpdateBookingInputIntegrationLocation20240813Schema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'only allowed value for type is `integration`',
    jsonSchemaExamples: ['integration'],
  }),
  integration: Schema.Literals([
    'cal-video',
    'google-meet',
    'zoom',
    'whereby-video',
    'whatsapp-video',
    'webex-video',
    'telegram-video',
    'tandem',
    'sylaps-video',
    'skype-video',
    'sirius-video',
    'signal-video',
    'shimmer-video',
    'salesroom-video',
    'roam-video',
    'riverside-video',
    'ping-video',
    'office365-video',
    'mirotalk-video',
    'jitsi',
    'jelly-video',
    'jelly-conferencing',
    'huddle',
    'facetime-video',
    'element-call-video',
    'eightxeight-video',
    'discord-video',
    'demodesk-video',
    'campfire-video',
  ]).annotate({ jsonSchemaExamples: ['cal-video'] }),
})

export type UpdateBookingInputIntegrationLocation20240813 = Schema.Schema.Type<
  typeof UpdateBookingInputIntegrationLocation20240813Schema
>

export const UpdateBookingLocationInput20240813Schema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.Union([
      UpdateInputAddressLocation20240813Schema,
      UpdateBookingInputAttendeeAddressLocation20240813Schema,
      UpdateBookingInputAttendeeDefinedLocation20240813Schema,
      UpdateBookingInputAttendeePhoneLocation20240813Schema,
      UpdateBookingInputLinkLocation20240813Schema,
      UpdateBookingInputPhoneLocation20240813Schema,
      UpdateBookingInputIntegrationLocation20240813Schema,
    ]).annotate({
      description:
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    }),
  ),
})

export type UpdateBookingLocationInput20240813 = Schema.Schema.Type<
  typeof UpdateBookingLocationInput20240813Schema
>

export const UpdateBookingLocationOutput20240813Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Union([
    BookingOutput20240813Schema,
    RecurringBookingOutput20240813Schema,
    Schema.Array(RecurringBookingOutput20240813Schema),
    GetSeatedBookingOutput20240813Schema,
    GetRecurringSeatedBookingOutput20240813Schema,
    Schema.Array(GetRecurringSeatedBookingOutput20240813Schema),
  ]).annotate({
    description:
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
  }),
})

export type UpdateBookingLocationOutput20240813 = Schema.Schema.Type<
  typeof UpdateBookingLocationOutput20240813Schema
>

export const ReserveSlotInput20240904Schema = Schema.Struct({
  eventTypeId: Schema.Number.annotate({
    description: 'The ID of the event type for which slot should be reserved.',
    jsonSchemaExamples: [1],
  }),
  slotStart: Schema.String.annotate({
    description: 'ISO 8601 datestring in UTC timezone representing available slot.',
    jsonSchemaExamples: ['2024-09-04T09:00:00Z'],
  }),
  slotDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
      jsonSchemaExamples: ['30'],
    }),
  ),
  reservationDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
      jsonSchemaExamples: [5],
    }),
  ),
})

export type ReserveSlotInput20240904 = Schema.Schema.Type<typeof ReserveSlotInput20240904Schema>

export const ReserveSlotOutput20240904Schema = Schema.Struct({
  eventTypeId: Schema.Number.annotate({
    description: 'The ID of the event type for which slot was reserved.',
    jsonSchemaExamples: [1],
  }),
  slotStart: Schema.String.annotate({
    description: 'ISO 8601 datestring in UTC timezone representing available slot.',
    jsonSchemaExamples: ['2024-09-04T09:00:00Z'],
  }),
  slotEnd: Schema.String.annotate({
    description: 'ISO 8601 datestring in UTC timezone representing slot end.',
    jsonSchemaExamples: ['2024-09-04T10:00:00Z'],
  }),
  slotDuration: Schema.Number.annotate({
    description:
      "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
    jsonSchemaExamples: ['30'],
  }),
  reservationUid: Schema.String.annotate({
    description:
      'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
    jsonSchemaExamples: ['e84be5a3-4696-49e3-acc7-b2f3999c3b94'],
  }),
  reservationDuration: Schema.Number.annotate({
    description:
      'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
    jsonSchemaExamples: [5],
  }),
  reservationUntil: Schema.String.annotate({
    description:
      'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
    jsonSchemaExamples: ['2023-09-04T10:00:00Z'],
  }),
})

export type ReserveSlotOutput20240904 = Schema.Schema.Type<typeof ReserveSlotOutput20240904Schema>

export const ReserveSlotOutputResponse20240904Schema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ReserveSlotOutput20240904Schema,
})

export type ReserveSlotOutputResponse20240904 = Schema.Schema.Type<
  typeof ReserveSlotOutputResponse20240904Schema
>

type GetReservedSlotOutput20240904Type = {
  status: 'success' | 'error'
  data: GetReservedSlotOutput20240904Type
}

export const GetReservedSlotOutput20240904Schema: Schema.Codec<
  GetReservedSlotOutput20240904Type,
  unknown
> = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.NullOr(Schema.suspend(() => GetReservedSlotOutput20240904Schema)),
})

export type GetReservedSlotOutput20240904 = Schema.Schema.Type<
  typeof GetReservedSlotOutput20240904Schema
>

export const CreateWebhookInputDtoSchema = Schema.Struct({
  payloadTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      jsonSchemaExamples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  ),
  active: Schema.Boolean,
  subscriberUrl: Schema.String,
  triggers: Schema.Array(
    Schema.Literals([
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
    ]),
  ).annotate({
    jsonSchemaExamples: [
      [
        'BOOKING_CREATED',
        'BOOKING_RESCHEDULED',
        'BOOKING_CANCELLED',
        'BOOKING_CONFIRMED',
        'BOOKING_REJECTED',
        'BOOKING_COMPLETED',
        'BOOKING_NO_SHOW',
        'BOOKING_REOPENED',
      ],
    ],
  }),
  secret: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.Literal('2021-10-20').annotate({
      description: 'The version of the webhook',
      jsonSchemaExamples: ['2021-10-20'],
    }),
  ),
})

export type CreateWebhookInputDto = Schema.Schema.Type<typeof CreateWebhookInputDtoSchema>

export const UserWebhookOutputDtoSchema = Schema.Struct({
  payloadTemplate: Schema.String.annotate({
    description:
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    jsonSchemaExamples: [
      '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
    ],
  }),
  triggers: Schema.Array(
    Schema.Literals([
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
    ]),
  ),
  userId: Schema.Number,
  id: Schema.Number,
  subscriberUrl: Schema.String,
  active: Schema.Boolean,
  secret: Schema.optionalKey(Schema.String),
})

export type UserWebhookOutputDto = Schema.Schema.Type<typeof UserWebhookOutputDtoSchema>

export const UserWebhookOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: UserWebhookOutputDtoSchema,
})

export type UserWebhookOutputResponseDto = Schema.Schema.Type<
  typeof UserWebhookOutputResponseDtoSchema
>

export const UpdateWebhookInputDtoSchema = Schema.Struct({
  payloadTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      jsonSchemaExamples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  ),
  active: Schema.optionalKey(Schema.Boolean),
  subscriberUrl: Schema.optionalKey(Schema.String),
  triggers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      jsonSchemaExamples: [
        [
          'BOOKING_CREATED',
          'BOOKING_RESCHEDULED',
          'BOOKING_CANCELLED',
          'BOOKING_CONFIRMED',
          'BOOKING_REJECTED',
          'BOOKING_COMPLETED',
          'BOOKING_NO_SHOW',
          'BOOKING_REOPENED',
        ],
      ],
    }),
  ),
  secret: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.Literal('2021-10-20').annotate({
      description: 'The version of the webhook',
      jsonSchemaExamples: ['2021-10-20'],
    }),
  ),
})

export type UpdateWebhookInputDto = Schema.Schema.Type<typeof UpdateWebhookInputDtoSchema>

export const UserWebhooksOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(UserWebhookOutputDtoSchema),
})

export type UserWebhooksOutputResponseDto = Schema.Schema.Type<
  typeof UserWebhooksOutputResponseDtoSchema
>

export const EventTypeWebhookOutputDtoSchema = Schema.Struct({
  payloadTemplate: Schema.String.annotate({
    description:
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    jsonSchemaExamples: [
      '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
    ],
  }),
  triggers: Schema.Array(
    Schema.Literals([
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
    ]),
  ),
  eventTypeId: Schema.Number,
  id: Schema.Number,
  subscriberUrl: Schema.String,
  active: Schema.Boolean,
  secret: Schema.optionalKey(Schema.String),
})

export type EventTypeWebhookOutputDto = Schema.Schema.Type<typeof EventTypeWebhookOutputDtoSchema>

export const EventTypeWebhookOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: EventTypeWebhookOutputDtoSchema,
})

export type EventTypeWebhookOutputResponseDto = Schema.Schema.Type<
  typeof EventTypeWebhookOutputResponseDtoSchema
>

export const EventTypeWebhooksOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(EventTypeWebhookOutputDtoSchema),
})

export type EventTypeWebhooksOutputResponseDto = Schema.Schema.Type<
  typeof EventTypeWebhooksOutputResponseDtoSchema
>

export const DeleteManyWebhooksOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.String,
})

export type DeleteManyWebhooksOutputResponseDto = Schema.Schema.Type<
  typeof DeleteManyWebhooksOutputResponseDtoSchema
>

export const OAuthClientWebhookOutputDtoSchema = Schema.Struct({
  payloadTemplate: Schema.String.annotate({
    description:
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    jsonSchemaExamples: [
      '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
    ],
  }),
  triggers: Schema.Array(
    Schema.Literals([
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
    ]),
  ),
  oAuthClientId: Schema.String,
  id: Schema.Number,
  subscriberUrl: Schema.String,
  active: Schema.Boolean,
  secret: Schema.optionalKey(Schema.String),
})

export type OAuthClientWebhookOutputDto = Schema.Schema.Type<
  typeof OAuthClientWebhookOutputDtoSchema
>

export const OAuthClientWebhookOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: OAuthClientWebhookOutputDtoSchema,
})

export type OAuthClientWebhookOutputResponseDto = Schema.Schema.Type<
  typeof OAuthClientWebhookOutputResponseDtoSchema
>

export const OAuthClientWebhooksOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(OAuthClientWebhookOutputDtoSchema),
})

export type OAuthClientWebhooksOutputResponseDto = Schema.Schema.Type<
  typeof OAuthClientWebhooksOutputResponseDtoSchema
>

export const DestinationCalendarsInputBodyDtoSchema = Schema.Struct({
  integration: Schema.Literals([
    'apple_calendar',
    'google_calendar',
    'office365_calendar',
  ]).annotate({
    description:
      'The calendar service you want to integrate, as returned by the /calendars endpoint',
    jsonSchemaExamples: ['apple_calendar'],
  }),
  externalId: Schema.String.annotate({
    description:
      'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
    jsonSchemaExamples: [
      'https://caldav.icloud.com/26962146906/calendars/1644422A-1945-4438-BBC0-4F0Q23A57R7S/',
    ],
  }),
  delegationCredentialId: Schema.optionalKey(Schema.String),
})

export type DestinationCalendarsInputBodyDto = Schema.Schema.Type<
  typeof DestinationCalendarsInputBodyDtoSchema
>

export const DestinationCalendarsOutputDtoSchema = Schema.Struct({
  userId: Schema.Number,
  integration: Schema.String,
  externalId: Schema.String,
  credentialId: Schema.NullOr(Schema.Number),
})

export type DestinationCalendarsOutputDto = Schema.Schema.Type<
  typeof DestinationCalendarsOutputDtoSchema
>

export const DestinationCalendarsOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: DestinationCalendarsOutputDtoSchema,
})

export type DestinationCalendarsOutputResponseDto = Schema.Schema.Type<
  typeof DestinationCalendarsOutputResponseDtoSchema
>

export const ConferencingAppsOutputDtoSchema = Schema.Struct({
  id: Schema.Number.annotate({ description: 'Id of the conferencing app credentials' }),
  type: Schema.String.annotate({
    description: 'Type of conferencing app',
    jsonSchemaExamples: ['google_video'],
  }),
  userId: Schema.Number.annotate({
    description: 'Id of the user associated to the conferencing app',
  }),
  invalid: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether if the connection is working or not.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type ConferencingAppsOutputDto = Schema.Schema.Type<typeof ConferencingAppsOutputDtoSchema>

export const ConferencingAppOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']),
  data: ConferencingAppsOutputDtoSchema,
})

export type ConferencingAppOutputResponseDto = Schema.Schema.Type<
  typeof ConferencingAppOutputResponseDtoSchema
>

export const GetConferencingAppsOauthUrlResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
})

export type GetConferencingAppsOauthUrlResponseDto = Schema.Schema.Type<
  typeof GetConferencingAppsOauthUrlResponseDtoSchema
>

export const ConferencingAppsOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']),
  data: Schema.Array(ConferencingAppsOutputDtoSchema),
})

export type ConferencingAppsOutputResponseDto = Schema.Schema.Type<
  typeof ConferencingAppsOutputResponseDtoSchema
>

export const SetDefaultConferencingAppOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
})

export type SetDefaultConferencingAppOutputResponseDto = Schema.Schema.Type<
  typeof SetDefaultConferencingAppOutputResponseDtoSchema
>

export const DefaultConferencingAppsOutputDtoSchema = Schema.Struct({
  appSlug: Schema.optionalKey(Schema.String),
  appLink: Schema.optionalKey(Schema.String),
})

export type DefaultConferencingAppsOutputDto = Schema.Schema.Type<
  typeof DefaultConferencingAppsOutputDtoSchema
>

export const GetDefaultConferencingAppOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.optionalKey(DefaultConferencingAppsOutputDtoSchema),
})

export type GetDefaultConferencingAppOutputResponseDto = Schema.Schema.Type<
  typeof GetDefaultConferencingAppOutputResponseDtoSchema
>

export const DisconnectConferencingAppOutputResponseDtoSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
})

export type DisconnectConferencingAppOutputResponseDto = Schema.Schema.Type<
  typeof DisconnectConferencingAppOutputResponseDtoSchema
>

export const CalendarConnectionItemSchema = Schema.Struct({
  connectionId: Schema.String.annotate({
    description: 'Stable ID for this calendar connection (use in connection-scoped endpoints)',
    jsonSchemaExamples: ['123'],
  }),
  type: Schema.Literals(['google', 'office365', 'apple']).annotate({
    description: 'Calendar provider type',
    jsonSchemaExamples: ['google'],
  }),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Primary email for this connection (null if unavailable)',
      jsonSchemaExamples: ['user@gmail.com'],
    }),
  ),
})

export type CalendarConnectionItem = Schema.Schema.Type<typeof CalendarConnectionItemSchema>

export const ListConnectionsDataSchema = Schema.Struct({
  connections: Schema.Array(CalendarConnectionItemSchema),
})

export type ListConnectionsData = Schema.Schema.Type<typeof ListConnectionsDataSchema>

export const ListConnectionsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: ListConnectionsDataSchema,
})

export type ListConnectionsOutput = Schema.Schema.Type<typeof ListConnectionsOutputSchema>

export const CalendarEventVideoLocationSchema = Schema.Struct({
  type: Schema.Literal('video')
    .pipe(Schema.withDecodingDefault(Effect.succeed('video')))
    .annotate({ description: 'Indicates this is a video conference location' }),
  url: Schema.String.annotate({ description: 'URL for joining the video conference' }),
  label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name for the video conference' }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Password required to join the video conference',
    }),
  ),
  meetingCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Meeting code or ID required to join the conference',
    }),
  ),
  accessCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Access code required to join the conference',
    }),
  ),
})

export type CalendarEventVideoLocation = Schema.Schema.Type<typeof CalendarEventVideoLocationSchema>

export const CalendarEventPhoneLocationSchema = Schema.Struct({
  type: Schema.Literal('phone')
    .pipe(Schema.withDecodingDefault(Effect.succeed('phone')))
    .annotate({ description: 'Indicates this is a phone conference location' }),
  url: Schema.String.annotate({
    description: 'Phone number or URL for dialing into the conference',
  }),
  label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name for the phone conference' }),
  ),
  pin: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PIN number required for the phone conference',
    }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Password required for the phone conference',
    }),
  ),
  accessCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Access code required for the phone conference',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Country/region code for the phone number',
    }),
  ),
})

export type CalendarEventPhoneLocation = Schema.Schema.Type<typeof CalendarEventPhoneLocationSchema>

export const CalendarEventSipLocationSchema = Schema.Struct({
  type: Schema.Literal('sip')
    .pipe(Schema.withDecodingDefault(Effect.succeed('sip')))
    .annotate({
      description: 'Indicates this is a SIP (Session Initiation Protocol) conference location',
    }),
  url: Schema.String.annotate({ description: 'SIP URL for joining the conference' }),
  label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name for the SIP conference' }),
  ),
  pin: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PIN number required for the SIP conference',
    }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Password required for the SIP conference',
    }),
  ),
})

export type CalendarEventSipLocation = Schema.Schema.Type<typeof CalendarEventSipLocationSchema>

export const CalendarEventMoreLocationSchema = Schema.Struct({
  type: Schema.Literal('more')
    .pipe(Schema.withDecodingDefault(Effect.succeed('more')))
    .annotate({ description: 'Indicates this is an additional conference location type' }),
  url: Schema.String.annotate({ description: 'URL for accessing this location' }),
  label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name for this location' }),
  ),
})

export type CalendarEventMoreLocation = Schema.Schema.Type<typeof CalendarEventMoreLocationSchema>

export const CalendarEventResponseStatusSchema = Schema.Literals([
  'accepted',
  'pending',
  'declined',
  'needsAction',
]).annotate({ description: 'Response status of the attendee' })

export type CalendarEventResponseStatus = Schema.Schema.Type<
  typeof CalendarEventResponseStatusSchema
>

export const CalendarEventAttendeeSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email address of the attendee' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name of the attendee' })),
  responseStatus: Schema.optionalKey(
    Schema.NullOr(CalendarEventResponseStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
  ),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates if this attendee is the current user',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: "Indicates if this attendee's attendance is optional",
    }),
  ),
  host: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates if this attendee is the host',
    }),
  ),
})

export type CalendarEventAttendee = Schema.Schema.Type<typeof CalendarEventAttendeeSchema>

export const CalendarEventStatusSchema = Schema.Literals([
  'accepted',
  'pending',
  'declined',
  'cancelled',
]).annotate({ description: 'Status of the event (accepted, pending, declined, cancelled)' })

export type CalendarEventStatus = Schema.Schema.Type<typeof CalendarEventStatusSchema>

export const CalendarEventHostSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email address of the event host' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name of the event host' }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.NullOr(CalendarEventResponseStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
  ),
})

export type CalendarEventHost = Schema.Schema.Type<typeof CalendarEventHostSchema>

export const CalendarEventOwnerSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email address of the event host' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name of the event host' }),
  ),
})

export type CalendarEventOwner = Schema.Schema.Type<typeof CalendarEventOwnerSchema>

export const CalendarSourceSchema = Schema.Literals(['google', 'office365', 'apple']).annotate({
  description:
    'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
})

export type CalendarSource = Schema.Schema.Type<typeof CalendarSourceSchema>

export const UnifiedCalendarEventOutputSchema = Schema.Struct({
  start: Schema.Struct({
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    timeZone: Schema.optionalKey(Schema.String),
  }).annotate({
    description: 'Start date and time of the calendar event with timezone information',
  }),
  end: Schema.Struct({
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    timeZone: Schema.optionalKey(Schema.String),
  }).annotate({ description: 'End date and time of the calendar event with timezone information' }),
  id: Schema.String.annotate({ description: 'Unique identifier of the calendar event' }),
  title: Schema.String.annotate({ description: 'Title of the calendar event' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of the calendar event',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = CalendarEventVideoLocationSchema
            const M1 = Schema.Struct({ type: Schema.Literal('CalendarEventVideoLocation') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = CalendarEventPhoneLocationSchema
            const M1 = Schema.Struct({ type: Schema.Literal('CalendarEventPhoneLocation') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = CalendarEventSipLocationSchema
            const M1 = Schema.Struct({ type: Schema.Literal('CalendarEventSipLocation') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = CalendarEventMoreLocationSchema
            const M1 = Schema.Struct({ type: Schema.Literal('CalendarEventMoreLocation') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ).annotate({ description: 'Conference locations with entry points (video, phone, sip, more)' }),
  ),
  attendees: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CalendarEventAttendeeSchema)).annotate({
      description: 'List of attendees with their response status',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(CalendarEventStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
  ),
  hosts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CalendarEventHostSchema)).annotate({
      description: 'Information about the event hosts (organizers)',
    }),
  ),
  calendarEventOwner: Schema.optionalKey(
    Schema.NullOr(CalendarEventOwnerSchema).annotate({
      description:
        'The calendar account that owns this event. This is the primary calendar where the event is stored and cannot be modified without appropriate permissions. Changing this would require moving the event to a different calendar',
    }),
  ),
  source: CalendarSourceSchema.annotate({ jsonSchemaExamples: ['google'] }),
})

export type UnifiedCalendarEventOutput = Schema.Schema.Type<typeof UnifiedCalendarEventOutputSchema>

export const ListUnifiedCalendarEventsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(UnifiedCalendarEventOutputSchema),
})

export type ListUnifiedCalendarEventsOutput = Schema.Schema.Type<
  typeof ListUnifiedCalendarEventsOutputSchema
>

export const CreateEventDateTimeWithZoneSchema = Schema.Struct({
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Start or end time in ISO 8601 format' }),
  timeZone: Schema.String.annotate({ description: 'IANA time zone (e.g. America/New_York)' }),
})

export type CreateEventDateTimeWithZone = Schema.Schema.Type<
  typeof CreateEventDateTimeWithZoneSchema
>

export const CreateEventAttendeeSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email address of the attendee' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name of the attendee' })),
})

export type CreateEventAttendee = Schema.Schema.Type<typeof CreateEventAttendeeSchema>

export const CreateUnifiedCalendarEventInputSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Title of the calendar event' }),
  start: CreateEventDateTimeWithZoneSchema.annotate({
    description: 'Start date and time with time zone',
  }),
  end: CreateEventDateTimeWithZoneSchema.annotate({
    description: 'End date and time with time zone',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Description of the event' }),
  ),
  attendees: Schema.optionalKey(
    Schema.Array(CreateEventAttendeeSchema).annotate({ description: 'List of attendees' }),
  ),
})

export type CreateUnifiedCalendarEventInput = Schema.Schema.Type<
  typeof CreateUnifiedCalendarEventInputSchema
>

export const GetUnifiedCalendarEventOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: UnifiedCalendarEventOutputSchema,
})

export type GetUnifiedCalendarEventOutput = Schema.Schema.Type<
  typeof GetUnifiedCalendarEventOutputSchema
>

export const UpdateCalendarEventAttendeeSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the attendee' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name of the attendee' })),
  responseStatus: Schema.optionalKey(Schema.NullOr(CalendarEventResponseStatusSchema)),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates if this attendee is the current user',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: "Indicates if this attendee's attendance is optional",
    }),
  ),
  host: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates if this attendee is the host',
    }),
  ),
})

export type UpdateCalendarEventAttendee = Schema.Schema.Type<
  typeof UpdateCalendarEventAttendeeSchema
>

export const UpdateUnifiedCalendarEventInputSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      timeZone: Schema.optionalKey(Schema.String),
    }).annotate({
      description: 'Start date and time of the calendar event with timezone information',
    }),
  ),
  end: Schema.optionalKey(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      timeZone: Schema.optionalKey(Schema.String),
    }).annotate({
      description: 'End date and time of the calendar event with timezone information',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the calendar event' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of the calendar event',
    }),
  ),
  attendees: Schema.optionalKey(
    Schema.NullOr(Schema.Array(UpdateCalendarEventAttendeeSchema)).annotate({
      description:
        'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(CalendarEventStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
  ),
})

export type UpdateUnifiedCalendarEventInput = Schema.Schema.Type<
  typeof UpdateUnifiedCalendarEventInputSchema
>

export const RequestEmailVerificationInputSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email to verify.',
    jsonSchemaExamples: ['acme@example.com'],
  }),
})

export type RequestEmailVerificationInput = Schema.Schema.Type<
  typeof RequestEmailVerificationInputSchema
>

export const RequestEmailVerificationOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
})

export type RequestEmailVerificationOutput = Schema.Schema.Type<
  typeof RequestEmailVerificationOutputSchema
>

export const RequestPhoneVerificationInputSchema = Schema.Struct({
  phone: Schema.String.annotate({
    description: 'Phone number to verify.',
    jsonSchemaExamples: ['+372 5555 6666'],
  }),
})

export type RequestPhoneVerificationInput = Schema.Schema.Type<
  typeof RequestPhoneVerificationInputSchema
>

export const RequestPhoneVerificationOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
})

export type RequestPhoneVerificationOutput = Schema.Schema.Type<
  typeof RequestPhoneVerificationOutputSchema
>

export const VerifyEmailInputSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email to verify.',
    jsonSchemaExamples: ['example@acme.com'],
  }),
  code: Schema.String.annotate({
    description: 'verification code sent to the email to verify',
    jsonSchemaExamples: ['1ABG2C'],
  }),
})

export type VerifyEmailInput = Schema.Schema.Type<typeof VerifyEmailInputSchema>

export const UserVerifiedEmailOutputDataSchema = Schema.Struct({
  id: Schema.Number.annotate({
    description: 'The unique identifier for the verified email.',
    jsonSchemaExamples: [789],
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'The verified email address.',
    jsonSchemaExamples: ['user@example.com'],
  }),
  userId: Schema.Number.annotate({
    description: 'The ID of the associated user, if applicable.',
    jsonSchemaExamples: [45],
  }),
})

export type UserVerifiedEmailOutputData = Schema.Schema.Type<
  typeof UserVerifiedEmailOutputDataSchema
>

export const UserVerifiedEmailOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: UserVerifiedEmailOutputDataSchema,
})

export type UserVerifiedEmailOutput = Schema.Schema.Type<typeof UserVerifiedEmailOutputSchema>

export const VerifyPhoneInputSchema = Schema.Struct({
  phone: Schema.String.annotate({
    description: 'phone number to verify.',
    jsonSchemaExamples: ['+37255556666'],
  }),
  code: Schema.String.annotate({
    description: 'verification code sent to the phone number to verify',
    jsonSchemaExamples: ['1ABG2C'],
  }),
})

export type VerifyPhoneInput = Schema.Schema.Type<typeof VerifyPhoneInputSchema>

export const UserVerifiedPhoneOutputDataSchema = Schema.Struct({
  id: Schema.Number.annotate({
    description: 'The unique identifier for the verified email.',
    jsonSchemaExamples: [789],
  }),
  phoneNumber: Schema.String.annotate({
    description: 'The verified phone number.',
    jsonSchemaExamples: ['+37255556666'],
  }),
  userId: Schema.Number.annotate({
    description: 'The ID of the associated user, if applicable.',
    jsonSchemaExamples: [45],
  }),
})

export type UserVerifiedPhoneOutputData = Schema.Schema.Type<
  typeof UserVerifiedPhoneOutputDataSchema
>

export const UserVerifiedPhoneOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: UserVerifiedPhoneOutputDataSchema,
})

export type UserVerifiedPhoneOutput = Schema.Schema.Type<typeof UserVerifiedPhoneOutputSchema>

export const UserVerifiedEmailsOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(UserVerifiedEmailOutputDataSchema),
})

export type UserVerifiedEmailsOutput = Schema.Schema.Type<typeof UserVerifiedEmailsOutputSchema>

export const UserVerifiedPhonesOutputSchema = Schema.Struct({
  status: Schema.Literals(['success', 'error']).annotate({ jsonSchemaExamples: ['success'] }),
  data: Schema.Array(UserVerifiedPhoneOutputDataSchema),
})

export type UserVerifiedPhonesOutput = Schema.Schema.Type<typeof UserVerifiedPhonesOutputSchema>

export const postV2ApiKeysRefreshHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(RefreshApiKeyInputSchema),
  response: Schema.toStandardSchemaV1(RefreshApiKeyOutputSchema),
})

export const getV2BookingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      teamId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['?teamId=50'] })),
      afterStart: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['?afterStart=2025-03-07T10:00:00.000Z'] }),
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
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingsOutput20240813Schema),
})

export const postV2BookingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-secret-key': Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
  ),
  response: Schema.toStandardSchemaV1(CreateBookingOutput20240813Schema),
})

export const getV2BookingsBySeatSeatUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ seatUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-secret-key': Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingOutput20240813Schema),
})

export const getV2BookingsBookingUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-secret-key': Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingOutput20240813Schema),
})

export const getV2BookingsBookingUidRecordingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingRecordingsOutputSchema),
})

export const getV2BookingsBookingUidTranscriptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingTranscriptsOutputSchema),
})

export const postV2BookingsBookingUidRescheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-secret-key': Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      RescheduleBookingInput20240813Schema,
      RescheduleSeatedBookingInput20240813Schema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(RescheduleBookingOutput20240813Schema),
})

export const postV2BookingsBookingUidCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-secret-key': Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
  ),
  response: Schema.toStandardSchemaV1(CancelBookingOutput20240813Schema),
})

export const postV2BookingsBookingUidMarkAbsentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(MarkAbsentBookingInput20240813Schema),
  response: Schema.toStandardSchemaV1(MarkAbsentBookingOutput20240813Schema),
})

export const postV2BookingsBookingUidReassignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ReassignBookingOutput20240813Schema),
})

export const postV2BookingsBookingUidReassignUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(ReassignToUserBookingInput20240813Schema),
  response: Schema.toStandardSchemaV1(ReassignBookingOutput20240813Schema),
})

export const postV2BookingsBookingUidConfirmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingOutput20240813Schema),
})

export const postV2BookingsBookingUidDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(DeclineBookingInput20240813Schema),
  response: Schema.toStandardSchemaV1(GetBookingOutput20240813Schema),
})

export const getV2BookingsBookingUidCalendarLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(CalendarLinksOutput20240813Schema),
})

export const getV2BookingsBookingUidReferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(BookingReferencesOutput20240813Schema),
})

export const getV2BookingsBookingUidConferencingSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-08-13')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingVideoSessionsOutputSchema),
})

export const patchV2BookingsBookingUidLocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateBookingLocationInput20240813Schema),
  response: Schema.toStandardSchemaV1(UpdateBookingLocationOutput20240813Schema),
})

export const getV2BookingsBookingUidAttendeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingAttendeesOutput20240813Schema),
})

export const postV2BookingsBookingUidAttendeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddAttendeeInput20240813Schema),
  response: Schema.toStandardSchemaV1(AddAttendeeOutput20240813Schema),
})

export const getV2BookingsBookingUidAttendeesAttendeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetBookingAttendeeOutput20240813Schema),
})

export const deleteV2BookingsBookingUidAttendeesAttendeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RemoveAttendeeOutput20240813Schema),
})

export const postV2BookingsBookingUidGuestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'cal-api-version': Schema.String, authorization: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddGuestsInput20240813Schema),
  response: Schema.toStandardSchemaV1(AddGuestsOutput20240813Schema),
})

export const getV2CalendarsConnectionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(ListConnectionsOutputSchema),
})

export const getV2CalendarsConnectionsConnectionIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-01'] }),
      to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-31'] }),
      timeZone: Schema.optionalKey(Schema.String),
      calendarId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('primary'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(ListUnifiedCalendarEventsOutputSchema),
})

export const postV2CalendarsConnectionsConnectionIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateUnifiedCalendarEventInputSchema),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const getV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const deleteV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
})

export const patchV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connectionId: Schema.String, eventId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ calendarId: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const getV2CalendarsConnectionsConnectionIdFreebusyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
      to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
      timeZone: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBusyTimesOutputSchema),
})

export const getV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const deleteV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      calendar: Schema.Literals(['google', 'office365', 'apple']),
      eventUid: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
})

export const patchV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const getV2CalendarsCalendarEventEventUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const patchV2CalendarsCalendarEventEventUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateUnifiedCalendarEventInputSchema),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const getV2CalendarsCalendarEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-01'] }),
      to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-31'] }),
      timeZone: Schema.optionalKey(Schema.String),
      calendarId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('primary'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(ListUnifiedCalendarEventsOutputSchema),
})

export const postV2CalendarsCalendarEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateUnifiedCalendarEventInputSchema),
  response: Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema),
})

export const getV2CalendarsCalendarFreebusyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['google', 'office365', 'apple']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
      to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
      timeZone: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBusyTimesOutputSchema),
})

export const postV2CalendarsIcsFeedSaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateIcsFeedInputDtoSchema),
  response: Schema.toStandardSchemaV1(CreateIcsFeedOutputResponseDtoSchema),
})

export const getV2CalendarsIcsFeedCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2CalendarsBusyTimesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      loggedInUsersTz: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
      ),
      timeZone: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
      ),
      dateFrom: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-10-01'] })),
      dateTo: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-10-31'] })),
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBusyTimesOutputSchema),
})

export const getV2CalendarsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(ConnectedCalendarsOutputSchema),
})

export const getV2CalendarsCalendarConnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['office365', 'google']) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2CalendarsCalendarSaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['office365', 'google']) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
})

export const postV2CalendarsCalendarCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ calendar: Schema.Literal('apple') })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateCalendarCredentialsInputSchema),
})

export const getV2CalendarsCalendarCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV2CalendarsCalendarDisconnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(DeleteCalendarCredentialsInputBodyDtoSchema),
  response: Schema.toStandardSchemaV1(DeletedCalendarCredentialsOutputResponseDtoSchema),
})

export const postV2ConferencingAppConnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literal('google-meet') })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(ConferencingAppOutputResponseDtoSchema),
})

export const getV2ConferencingAppOauthAuthUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literals(['zoom', 'msteams']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ returnTo: Schema.String, onErrorReturnTo: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetConferencingAppsOauthUrlResponseDtoSchema),
})

export const getV2ConferencingAppOauthCallbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literals(['zoom', 'msteams']) })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
})

export const getV2ConferencingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(ConferencingAppsOutputResponseDtoSchema),
})

export const postV2ConferencingAppDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(SetDefaultConferencingAppOutputResponseDtoSchema),
})

export const getV2ConferencingDefaultHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetDefaultConferencingAppOutputResponseDtoSchema),
})

export const deleteV2ConferencingAppDisconnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams']) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(DisconnectConferencingAppOutputResponseDtoSchema),
})

export const getV2OauthClientsClientIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: ['?emails=email1@example.com,email2@example.com'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetManagedUsersOutputSchema),
})

export const postV2OauthClientsClientIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  json: Schema.toStandardSchemaV1(CreateManagedUserInputSchema),
  response: Schema.toStandardSchemaV1(CreateManagedUserOutputSchema),
})

export const getV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetManagedUserOutputSchema),
})

export const deleteV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetManagedUserOutputSchema),
})

export const patchV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateManagedUserInputSchema),
  response: Schema.toStandardSchemaV1(GetManagedUserOutputSchema),
})

export const postV2OauthClientsClientIdUsersUserIdForceRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(KeysResponseDtoSchema),
})

export const postV2OauthClientIdRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  json: Schema.toStandardSchemaV1(RefreshTokenInputSchema),
  response: Schema.toStandardSchemaV1(KeysResponseDtoSchema),
})

export const getV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthClientWebhooksOutputResponseDtoSchema),
})

export const postV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema),
  response: Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
})

export const deleteV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteManyWebhooksOutputResponseDtoSchema),
})

export const getV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
})

export const deleteV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
})

export const patchV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-cal-secret-key': Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema),
  response: Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema),
})

export const getV2OauthClientsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetOAuthClientsResponseDtoSchema),
})

export const postV2OauthClientsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOAuthClientInputSchema),
  response: Schema.toStandardSchemaV1(CreateOAuthClientResponseDtoSchema),
})

export const getV2OauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema),
})

export const deleteV2OauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema),
})

export const patchV2OauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateOAuthClientInputSchema),
  response: Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema),
})

export const putV2DestinationCalendarsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(DestinationCalendarsInputBodyDtoSchema),
  response: Schema.toStandardSchemaV1(DestinationCalendarsOutputResponseDtoSchema),
})

export const getV2EventTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      eventSlug: Schema.optionalKey(Schema.String),
      usernames: Schema.optionalKey(Schema.String),
      orgSlug: Schema.optionalKey(Schema.String),
      orgId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-secret-key': Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEventTypesOutput20240614Schema),
})

export const postV2EventTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
      ),
      authorization: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateEventTypeInput20240614Schema),
  response: Schema.toStandardSchemaV1(CreateEventTypeOutput20240614Schema),
})

export const getV2EventTypesEventTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEventTypeOutput20240614Schema),
})

export const deleteV2EventTypesEventTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
      ),
      authorization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteEventTypeOutput20240614Schema),
})

export const patchV2EventTypesEventTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-14')),
      ),
      authorization: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateEventTypeInput20240614Schema),
  response: Schema.toStandardSchemaV1(UpdateEventTypeOutput20240614Schema),
})

export const getV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(EventTypeWebhooksOutputResponseDtoSchema),
})

export const postV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema),
  response: Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema),
})

export const deleteV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteManyWebhooksOutputResponseDtoSchema),
})

export const getV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema),
})

export const deleteV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema),
})

export const patchV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema),
  response: Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema),
})

export const getV2EventTypesEventTypeIdPrivateLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetPrivateLinksOutputSchema),
})

export const postV2EventTypesEventTypeIdPrivateLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreatePrivateLinkInputSchema),
  response: Schema.toStandardSchemaV1(CreatePrivateLinkOutputSchema),
})

export const deleteV2EventTypesEventTypeIdPrivateLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletePrivateLinkOutputSchema),
})

export const patchV2EventTypesEventTypeIdPrivateLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdatePrivateLinkBodySchema),
  response: Schema.toStandardSchemaV1(UpdatePrivateLinkOutputSchema),
})

export const getV2MeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(GetMeOutputSchema),
})

export const patchV2MeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateManagedUserInputSchema),
  response: Schema.toStandardSchemaV1(UpdateMeOutputSchema),
})

export const getV2AuthOauth2ClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2ClientResponseDtoSchema),
})

export const postV2AuthOauth2TokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      OAuth2ExchangeConfidentialInputSchema,
      OAuth2ExchangePublicInputSchema,
      OAuth2RefreshConfidentialInputSchema,
      OAuth2RefreshPublicInputSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(OAuth2TokensDtoSchema),
})

export const getV2SchedulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSchedulesOutput20240611Schema),
})

export const postV2SchedulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateScheduleInput20240611Schema),
  response: Schema.toStandardSchemaV1(CreateScheduleOutput20240611Schema),
})

export const getV2SchedulesDefaultHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDefaultScheduleOutput20240611Schema),
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetScheduleOutput20240611Schema),
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteScheduleOutput20240611Schema),
})

export const patchV2SchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-06-11')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateScheduleInput20240611Schema),
  response: Schema.toStandardSchemaV1(UpdateScheduleOutput20240611Schema),
})

export const postV2SelectedCalendarsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(SelectedCalendarsInputDtoSchema),
  response: Schema.toStandardSchemaV1(SelectedCalendarOutputResponseDtoSchema),
})

export const deleteV2SelectedCalendarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      integration: Schema.String,
      externalId: Schema.String,
      credentialId: Schema.String,
      delegationCredentialId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(SelectedCalendarOutputResponseDtoSchema),
})

export const getV2SlotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookingUidToReschedule: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['abc123def456'] }),
      ),
      start: Schema.String.annotate({ jsonSchemaExamples: ['2050-09-05'] }),
      end: Schema.String.annotate({ jsonSchemaExamples: ['2050-09-06'] }),
      organizationSlug: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['org-slug'] }),
      ),
      teamSlug: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['team-slug'] })),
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
      usernames: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['alice,bob'] })),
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
      timeZone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Europe/Rome'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
                { start: '2050-09-05T09:00:00.000+02:00', end: '2050-09-05T10:00:00.000+02:00' },
                { start: '2050-09-05T10:00:00.000+02:00', end: '2050-09-05T11:00:00.000+02:00' },
              ],
              '2050-09-06': [
                { start: '2050-09-06T09:00:00.000+02:00', end: '2050-09-06T10:00:00.000+02:00' },
                { start: '2050-09-06T10:00:00.000+02:00', end: '2050-09-06T11:00:00.000+02:00' },
              ],
            },
          },
        ],
      }),
    ]),
  ),
})

export const postV2SlotsReservationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
      ),
      authorization: Schema.optionalKey(Schema.String),
      'x-cal-client-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema),
  response: Schema.toStandardSchemaV1(ReserveSlotOutputResponse20240904Schema),
})

export const getV2SlotsReservationsUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetReservedSlotOutput20240904Schema),
})

export const deleteV2SlotsReservationsUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ status: 'success' }] }),
  ),
})

export const patchV2SlotsReservationsUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cal-api-version': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2024-09-04')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema),
  response: Schema.toStandardSchemaV1(ReserveSlotOutputResponse20240904Schema),
})

export const getV2StripeConnectHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(StripConnectOutputResponseDtoSchema),
})

export const getV2StripeSaveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
  response: Schema.toStandardSchemaV1(StripCredentialsSaveOutputResponseDtoSchema),
})

export const getV2StripeCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(StripCredentialsCheckOutputResponseDtoSchema),
})

export const postV2VerifiedResourcesEmailsVerificationCodeRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(RequestEmailVerificationInputSchema),
  response: Schema.toStandardSchemaV1(RequestEmailVerificationOutputSchema),
})

export const postV2VerifiedResourcesPhonesVerificationCodeRequestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(RequestPhoneVerificationInputSchema),
  response: Schema.toStandardSchemaV1(RequestPhoneVerificationOutputSchema),
})

export const postV2VerifiedResourcesEmailsVerificationCodeVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(VerifyEmailInputSchema),
  response: Schema.toStandardSchemaV1(UserVerifiedEmailOutputSchema),
})

export const postV2VerifiedResourcesPhonesVerificationCodeVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(VerifyPhoneInputSchema),
  response: Schema.toStandardSchemaV1(UserVerifiedPhoneOutputSchema),
})

export const getV2VerifiedResourcesEmailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserVerifiedEmailsOutputSchema),
})

export const getV2VerifiedResourcesPhonesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserVerifiedPhonesOutputSchema),
})

export const getV2VerifiedResourcesEmailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserVerifiedEmailOutputSchema),
})

export const getV2VerifiedResourcesPhonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserVerifiedPhoneOutputSchema),
})

export const getV2WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserWebhooksOutputResponseDtoSchema),
})

export const postV2WebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema),
  response: Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema),
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema),
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema),
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWebhookInputDtoSchema),
  response: Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema),
})
