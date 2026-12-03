import { t } from 'elysia'

export const OAuth2ClientDtoSchema = t.Object({
  client_id: t.String({ example: 'clxxxxxxxxxxxxxxxx', description: 'The OAuth client ID' }),
  redirect_uris: t.Array(t.String(), {
    example: ['https://example.com/callback'],
    description: 'The redirect URIs for the OAuth client',
  }),
  name: t.String({ example: 'My App', description: 'The name of the OAuth client' }),
  logo: t.Optional(
    t.Union([t.String({ description: 'The logo URL of the OAuth client' }), t.Null()]),
  ),
  is_trusted: t.Boolean({ example: false, description: 'Whether the OAuth client is trusted' }),
  client_type: t.UnionEnum(['CONFIDENTIAL', 'PUBLIC'], {
    example: 'CONFIDENTIAL',
    description: 'The type of OAuth client (CONFIDENTIAL or PUBLIC)',
    default: undefined,
  }),
})

export const OAuth2ClientResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: OAuth2ClientDtoSchema,
})

export const OAuth2ExchangeConfidentialInputSchema = t.Object({
  client_id: t.String({ example: 'my-client-id', description: 'The client identifier' }),
  grant_type: t.Literal('authorization_code', {
    example: 'authorization_code',
    description: "The grant type — must be 'authorization_code'",
  }),
  code: t.String({
    example: 'abc123',
    description: 'The authorization code received from the authorize endpoint',
  }),
  redirect_uri: t.String({
    example: 'https://example.com/callback',
    description: 'The redirect URI used in the authorization request',
  }),
  client_secret: t.String({ description: 'The client secret for confidential clients' }),
})

export const OAuth2ExchangePublicInputSchema = t.Object({
  client_id: t.String({ example: 'my-client-id', description: 'The client identifier' }),
  grant_type: t.Literal('authorization_code', {
    example: 'authorization_code',
    description: "The grant type — must be 'authorization_code'",
  }),
  code: t.String({
    example: 'abc123',
    description: 'The authorization code received from the authorize endpoint',
  }),
  redirect_uri: t.String({
    example: 'https://example.com/callback',
    description: 'The redirect URI used in the authorization request',
  }),
  code_verifier: t.String({
    description: 'PKCE code verifier (required for public clients that used code_challenge)',
  }),
})

export const OAuth2RefreshConfidentialInputSchema = t.Object({
  client_id: t.String({ example: 'my-client-id', description: 'The client identifier' }),
  grant_type: t.Literal('refresh_token', {
    example: 'refresh_token',
    description: "The grant type — must be 'refresh_token'",
  }),
  refresh_token: t.String({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'The refresh token',
  }),
  client_secret: t.String({ description: 'The client secret for confidential clients' }),
})

export const OAuth2RefreshPublicInputSchema = t.Object({
  client_id: t.String({ example: 'my-client-id', description: 'The client identifier' }),
  grant_type: t.Literal('refresh_token', {
    example: 'refresh_token',
    description: "The grant type — must be 'refresh_token'",
  }),
  refresh_token: t.String({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'The refresh token',
  }),
})

export const OAuth2TokensDtoSchema = t.Object({
  access_token: t.String({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'The access token',
  }),
  token_type: t.String({ example: 'bearer', description: 'The token type' }),
  refresh_token: t.String({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'The refresh token',
  }),
  expires_in: t.Number({
    example: 1800,
    description: 'The number of seconds until the access token expires',
  }),
})

export const ManagedUserOutputSchema = t.Object({
  id: t.Number({ example: 1 }),
  email: t.String({ example: 'alice+cluo37fwd0001khkzqqynkpj3@example.com' }),
  username: t.Union([t.String({ example: 'alice' }), t.Null()]),
  name: t.Union([t.String({ example: 'alice' }), t.Null()]),
  bio: t.Union([t.String({ example: 'bio' }), t.Null()]),
  timeZone: t.String({ example: 'America/New_York' }),
  weekStart: t.String({ example: 'Sunday' }),
  createdDate: t.String({ example: '2024-04-01T00:00:00.000Z' }),
  timeFormat: t.Union([t.Number({ example: 12 }), t.Null()]),
  defaultScheduleId: t.Union([t.Number({ example: null }), t.Null()]),
  locale: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  avatarUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png',
        description: "URL of the user's avatar image",
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
})

export const GetManagedUsersOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(ManagedUserOutputSchema),
})

export const CreateManagedUserInputSchema = t.Object({
  email: t.String({ example: 'alice@example.com' }),
  name: t.String({ example: 'Alice Smith', description: "Managed user's name is used in emails" }),
  timeFormat: t.Optional(
    t.UnionEnum([12, 24], {
      example: 12,
      description: 'Must be a number 12 or 24',
      default: undefined,
    }),
  ),
  weekStart: t.Optional(
    t.UnionEnum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], {
      example: 'Monday',
      default: undefined,
    }),
  ),
  timeZone: t.Optional(
    t.String({
      example: 'America/New_York',
      description:
        "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
    }),
  ),
  locale: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  avatarUrl: t.Optional(
    t.String({
      example: 'https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png',
      description: "URL of the user's avatar image",
    }),
  ),
  bio: t.Optional(t.String({ example: 'I am a bio', description: 'Bio' })),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { key: 'value' },
        description:
          'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      },
    ),
  ),
})

export const CreateManagedUserDataSchema = t.Object({
  accessToken: t.String({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' }),
  refreshToken: t.String({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' }),
  user: ManagedUserOutputSchema,
  accessTokenExpiresAt: t.Number(),
  refreshTokenExpiresAt: t.Number(),
})

export const CreateManagedUserOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: CreateManagedUserDataSchema,
  error: t.Optional(t.Object({})),
})

export const GetManagedUserOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ManagedUserOutputSchema,
})

export const UpdateManagedUserInputSchema = t.Object({
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
  timeFormat: t.Optional(
    t.UnionEnum([12, 24], { example: 12, description: 'Must be 12 or 24', default: undefined }),
  ),
  defaultScheduleId: t.Optional(t.Number()),
  weekStart: t.Optional(
    t.UnionEnum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], {
      example: 'Monday',
      default: undefined,
    }),
  ),
  timeZone: t.Optional(t.String()),
  locale: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  avatarUrl: t.Optional(
    t.String({
      example: 'https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png',
      description: "URL of the user's avatar image",
    }),
  ),
  bio: t.Optional(t.String({ example: 'I am a bio', description: 'Bio' })),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { key: 'value' },
        description:
          'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      },
    ),
  ),
})

export const KeysDtoSchema = t.Object({
  accessToken: t.String({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' }),
  refreshToken: t.String({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' }),
  accessTokenExpiresAt: t.Number(),
  refreshTokenExpiresAt: t.Number(),
})

export const KeysResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: KeysDtoSchema,
})

export const CreateOAuthClientInputSchema = t.Object({
  logo: t.Optional(t.String()),
  name: t.String(),
  redirectUris: t.Array(t.String()),
  permissions: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    {
      description:
        'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]. Use ["*"] to grant all permissions.',
    },
  ),
  bookingRedirectUri: t.Optional(t.String()),
  bookingCancelRedirectUri: t.Optional(t.String()),
  bookingRescheduleRedirectUri: t.Optional(t.String()),
  areEmailsEnabled: t.Optional(t.Boolean()),
  areDefaultEventTypesEnabled: t.Optional(
    t.Boolean({
      description:
        'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
      default: false,
    }),
  ),
  areCalendarEventsEnabled: t.Optional(
    t.Boolean({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
      default: true,
    }),
  ),
})

export const CreateOAuthClientOutputSchema = t.Object({
  clientId: t.String({ example: 'clsx38nbl0001vkhlwin9fmt0' }),
  clientSecret: t.String({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi',
  }),
})

export const CreateOAuthClientResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: CreateOAuthClientOutputSchema,
})

export const PlatformOAuthClientDtoSchema = t.Object({
  id: t.String({ example: 'clsx38nbl0001vkhlwin9fmt0' }),
  name: t.String({ example: 'MyClient' }),
  secret: t.String({ example: 'secretValue' }),
  permissions: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    {
      example: ['BOOKING_READ', 'BOOKING_WRITE'],
      description: 'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]',
    },
  ),
  logo: t.Optional(t.Object({}, { example: 'https://example.com/logo.png' })),
  redirectUris: t.Array(t.String(), { example: ['https://example.com/callback'] }),
  organizationId: t.Number({ example: 1 }),
  createdAt: t.Date({ example: '2024-03-23T08:33:21.851Z' }),
  areEmailsEnabled: t.Boolean({ example: true }),
  areDefaultEventTypesEnabled: t.Boolean({
    example: true,
    description:
      'If enabled, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Leave this disabled if you want to create a managed user and then manually create event types for the user.',
  }),
  areCalendarEventsEnabled: t.Boolean({
    example: true,
    description:
      'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
  }),
  bookingRedirectUri: t.Optional(t.String({ example: 'https://example.com/booking-redirect' })),
  bookingCancelRedirectUri: t.Optional(t.String({ example: 'https://example.com/booking-cancel' })),
  bookingRescheduleRedirectUri: t.Optional(
    t.String({ example: 'https://example.com/booking-reschedule' }),
  ),
})

export const GetOAuthClientsResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(PlatformOAuthClientDtoSchema),
})

export const GetOAuthClientResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: PlatformOAuthClientDtoSchema,
})

export const UpdateOAuthClientInputSchema = t.Object({
  logo: t.Optional(t.String()),
  name: t.Optional(t.String()),
  redirectUris: t.Optional(t.Array(t.String())),
  bookingRedirectUri: t.Optional(t.String()),
  bookingCancelRedirectUri: t.Optional(t.String()),
  bookingRescheduleRedirectUri: t.Optional(t.String()),
  areEmailsEnabled: t.Optional(t.Boolean()),
  areDefaultEventTypesEnabled: t.Optional(
    t.Boolean({
      description:
        'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
    }),
  ),
  areCalendarEventsEnabled: t.Optional(
    t.Boolean({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    }),
  ),
})

export const RefreshTokenInputSchema = t.Object({
  refreshToken: t.String({ description: "Managed user's refresh token." }),
})

export const RefreshApiKeyInputSchema = t.Object({
  apiKeyDaysValid: t.Optional(
    t.Number({
      minimum: 1,
      example: 60,
      description: 'For how many days is managed organization api key valid. Defaults to 30 days.',
      default: 30,
    }),
  ),
  apiKeyNeverExpires: t.Optional(
    t.Boolean({ example: true, description: 'If true, organization api key never expires.' }),
  ),
})

export const ApiKeyOutputSchema = t.Object({ apiKey: t.String() })

export const RefreshApiKeyOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ApiKeyOutputSchema,
})

export const BookerLayouts20240614Schema = t.Object({
  defaultLayout: t.UnionEnum(['month', 'week', 'column'], { default: undefined }),
  enabledLayouts: t.Array(t.UnionEnum(['month', 'week', 'column'], { default: undefined }), {
    description: 'Array of valid layouts - month, week or column',
  }),
})

export const EventTypeColor20240614Schema = t.Object({
  lightThemeHex: t.String({
    example: '#292929',
    description: 'Color used for event types in light theme',
  }),
  darkThemeHex: t.String({
    example: '#fafafa',
    description: 'Color used for event types in dark theme',
  }),
})

export const DestinationCalendar20240614Schema = t.Object({
  integration: t.String({
    description:
      'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
  }),
  externalId: t.String({
    description:
      'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
  }),
})

export const InputAddressLocation20240614Schema = t.Object({
  type: t.String({ example: 'address', description: 'only allowed value for type is `address`' }),
  address: t.String({ example: '123 Example St, City, Country' }),
  public: t.Boolean(),
})

export const InputLinkLocation20240614Schema = t.Object({
  type: t.String({ example: 'link', description: 'only allowed value for type is `link`' }),
  link: t.String({ example: 'https://customvideo.com/join/123456' }),
  public: t.Boolean(),
})

export const InputIntegrationLocation20240614Schema = t.Object({
  type: t.String({
    example: 'integration',
    description: 'only allowed value for type is `integration`',
  }),
  integration: t.UnionEnum(
    [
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
    ],
    { example: 'cal-video', default: undefined },
  ),
})

export const InputPhoneLocation20240614Schema = t.Object({
  type: t.String({ example: 'phone', description: 'only allowed value for type is `phone`' }),
  phone: t.String({ example: '+37120993151' }),
  public: t.Boolean(),
})

export const PhoneFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'phone', description: 'only allowed value for type is `phone`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
  }),
  label: t.String(),
  required: t.Boolean(),
  placeholder: t.String(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const AddressFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'address', description: 'only allowed value for type is `address`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter your address' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., 1234 Main St' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const TextFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'text', description: 'only allowed value for type is `text`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter your text' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., Enter text here' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const NumberFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'number', description: 'only allowed value for type is `number`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter a number' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., 100' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const TextAreaFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'textarea', description: 'only allowed value for type is `textarea`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter detailed information' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., Detailed description here...' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const SelectFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'select', description: 'only allowed value for type is `select`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please select an option' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'Select...' }),
  options: t.Array(t.String(), { example: ['Option 1', 'Option 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const MultiSelectFieldInput20240614Schema = t.Object({
  type: t.String({
    example: 'multiselect',
    description: 'only allowed value for type is `multiselect`',
  }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please select multiple options' }),
  required: t.Boolean(),
  options: t.Array(t.String(), { example: ['Option 1', 'Option 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const MultiEmailFieldInput20240614Schema = t.Object({
  type: t.String({
    example: 'multiemail',
    description: 'only allowed value for type is `multiemail`',
  }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter multiple emails' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., example@example.com' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const CheckboxGroupFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'checkbox', description: 'only allowed value for type is `checkbox`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Select all that apply' }),
  required: t.Boolean(),
  options: t.Array(t.String(), { example: ['Checkbox 1', 'Checkbox 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const RadioGroupFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'radio', description: 'only allowed value for type is `radio`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Select one option' }),
  required: t.Boolean(),
  options: t.Array(t.String(), { example: ['Radio 1', 'Radio 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const BooleanFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'boolean', description: 'only allowed value for type is `boolean`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Agree to terms?' }),
  required: t.Boolean(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const UrlFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'url', description: 'only allowed value for type is `url`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter your text' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., Enter url here' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
})

export const BusinessDaysWindow20240614Schema = t.Object({
  type: t.UnionEnum(['businessDays', 'calendarDays', 'range'], {
    description: 'Whether the window should be business days, calendar days or a range of dates',
    default: undefined,
  }),
  value: t.Number({
    example: 5,
    description: 'How many business day into the future can this event be booked',
  }),
  rolling: t.Optional(
    t.Boolean({
      example: true,
      description:
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
    }),
  ),
})

export const CalendarDaysWindow20240614Schema = t.Object({
  type: t.UnionEnum(['businessDays', 'calendarDays', 'range'], {
    description: 'Whether the window should be business days, calendar days or a range of dates',
    default: undefined,
  }),
  value: t.Number({
    example: 5,
    description: 'How many calendar days into the future can this event be booked',
  }),
  rolling: t.Optional(
    t.Boolean({
      example: true,
      description:
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
    }),
  ),
})

export const RangeWindow20240614Schema = t.Object({
  type: t.UnionEnum(['businessDays', 'calendarDays', 'range'], {
    description: 'Whether the window should be business days, calendar days or a range of dates',
    default: undefined,
  }),
  value: t.Array(t.String(), {
    example: ['2030-09-05', '2030-09-09'],
    description: 'Date range for when this event can be booked.',
  }),
})

export const BaseBookingLimitsCount20240614Schema = t.Object({
  day: t.Optional(t.Number({ example: 1, description: 'The number of bookings per day' })),
  week: t.Optional(t.Number({ example: 2, description: 'The number of bookings per week' })),
  month: t.Optional(t.Number({ example: 3, description: 'The number of bookings per month' })),
  year: t.Optional(t.Number({ example: 4, description: 'The number of bookings per year' })),
  disabled: t.Optional(t.Boolean({ default: false })),
})

export const BookerActiveBookingsLimit20240614Schema = t.Object({
  maximumActiveBookings: t.Optional(
    t.Number({
      example: 3,
      description: 'The maximum number of active bookings a booker can have for this event type.',
    }),
  ),
  offerReschedule: t.Optional(
    t.Boolean({
      description:
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
    }),
  ),
})

export const Disabled20240614Schema = t.Object({
  disabled: t.Boolean({
    example: true,
    description:
      'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
  }),
})

export const BaseBookingLimitsDuration20240614Schema = t.Object({
  day: t.Optional(
    t.Number({
      example: 60,
      description: 'The duration of bookings per day (must be a multiple of 15)',
    }),
  ),
  week: t.Optional(
    t.Number({
      example: 120,
      description: 'The duration of bookings per week (must be a multiple of 15)',
    }),
  ),
  month: t.Optional(
    t.Number({
      example: 180,
      description: 'The duration of bookings per month (must be a multiple of 15)',
    }),
  ),
  year: t.Optional(
    t.Number({
      example: 240,
      description: 'The duration of bookings per year (must be a multiple of 15)',
    }),
  ),
})

export const Recurrence20240614Schema = t.Object({
  interval: t.Number({ example: 10, description: 'Repeats every {count} week | month | year' }),
  occurrences: t.Number({ example: 10, description: 'Repeats for a maximum of {count} events' }),
  frequency: t.UnionEnum(['yearly', 'monthly', 'weekly'], { default: undefined }),
})

export const NoticeThreshold20240614Schema = t.Object({
  unit: t.String({
    example: 'minutes',
    description: 'The unit of time for the notice threshold (e.g., minutes, hours)',
  }),
  count: t.Number({ example: 30, description: 'The time value for the notice threshold' }),
})

export const BaseConfirmationPolicy20240614Schema = t.Object({
  type: t.UnionEnum(['always', 'time'], {
    example: 'always',
    description: 'The policy that determines when confirmation is required',
    default: undefined,
  }),
  noticeThreshold: t.Optional(NoticeThreshold20240614Schema),
  blockUnconfirmedBookingsInBooker: t.Boolean({
    description: 'Unconfirmed bookings still block calendar slots.',
  }),
})

export const Seats20240614Schema = t.Object({
  seatsPerTimeSlot: t.Number({
    example: 4,
    description: 'Number of seats available per time slot',
  }),
  showAttendeeInfo: t.Boolean({
    example: true,
    description: 'Show attendee information to other guests',
  }),
  showAvailabilityCount: t.Boolean({
    example: true,
    description: 'Display the count of available seats',
  }),
})

export const InputAttendeeAddressLocation20240614Schema = t.Object({
  type: t.String({
    example: 'attendeeAddress',
    description: 'only allowed value for type is `attendeeAddress`',
  }),
})

export const InputAttendeePhoneLocation20240614Schema = t.Object({
  type: t.String({
    example: 'attendeePhone',
    description: 'only allowed value for type is `attendeePhone`',
  }),
})

export const InputAttendeeDefinedLocation20240614Schema = t.Object({
  type: t.String({
    example: 'attendeeDefined',
    description: 'only allowed value for type is `attendeeDefined`',
  }),
})

export const NameDefaultFieldInput20240614Schema = t.Object({
  type: t.String({
    example: 'name',
    description:
      'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
  }),
  label: t.String(),
  placeholder: t.String(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
    }),
  ),
})

export const EmailDefaultFieldInput20240614Schema = t.Object({
  type: t.String({ example: 'email', description: 'only allowed value for type is `email`' }),
  label: t.String(),
  required: t.Optional(
    t.Object(
      {},
      {
        description:
          'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
      },
    ),
  ),
  hidden: t.Optional(
    t.Boolean({
      description:
        'Can be set to true only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    }),
  ),
  placeholder: t.String(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export const TitleDefaultFieldInput20240614Schema = t.Object({
  slug: t.String({ example: 'title', description: 'only allowed value for type is `title`' }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=journey`,      the title field will be prefilled with this value and disabled. In case of Booker atom need to pass 'title' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{title: 'very important meeting'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export const LocationDefaultFieldInput20240614Schema = t.Object({
  slug: t.String({
    example: 'location',
    description:
      'only allowed value for type is `location`. This booking field is displayed only when event type has 2 or more locations in order to allow person doing the booking pick the location.',
  }),
  label: t.Optional(t.String()),
})

export const NotesDefaultFieldInput20240614Schema = t.Object({
  slug: t.String({ example: 'notes', description: 'only allowed value for type is `notes`' }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=journey`,      the notes field will be prefilled with this value and disabled. In case of Booker atom need to pass 'notes' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{notes: 'bring notebook and paper'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export const GuestsDefaultFieldInput20240614Schema = t.Object({
  slug: t.String({ example: 'guests', description: 'only allowed value for type is `guests`' }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=bob@cal.com`,      the guests field will be prefilled with this value and disabled. In case of Booker atom need to pass 'guests' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{guests: ['bob@gmail.com', 'alice@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export const RescheduleReasonDefaultFieldInput20240614Schema = t.Object({
  slug: t.String({
    example: 'rescheduleReason',
    description: 'only allowed value for type is `rescheduleReason`',
  }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=travel`,      the rescheduleReason field will be prefilled with this value and disabled. In case of Booker atom need to pass 'rescheduleReason' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{rescheduleReason: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
})

export const InputOrganizersDefaultApp20240614Schema = t.Object({
  type: t.String({
    example: 'organizersDefaultApp',
    description: 'only allowed value for type is `organizersDefaultApp`',
  }),
})

export const EmailSettings20240614Schema = t.Object({
  disableEmailsToAttendees: t.Optional(
    t.Boolean({
      description:
        'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
    }),
  ),
  disableEmailsToHosts: t.Optional(
    t.Boolean({
      description:
        'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
    }),
  ),
})

export const DisableRescheduling20240614Schema = t.Object({
  disabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'If true, rescheduling is always disabled for this event type.',
    }),
  ),
  minutesBefore: t.Optional(
    t.Number({
      example: 60,
      description:
        'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
    }),
  ),
})

export const DisableCancelling20240614Schema = t.Object({
  disabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'If true, cancelling is always disabled for this event type.',
    }),
  ),
})

export const CalVideoSettingsSchema = t.Object({
  disableRecordingForOrganizer: t.Optional(
    t.Boolean({
      description: 'If true, the organizer will not be able to record the meeting',
      default: false,
    }),
  ),
  disableRecordingForGuests: t.Optional(
    t.Boolean({
      description: 'If true, the guests will not be able to record the meeting',
      default: false,
    }),
  ),
  redirectUrlOnExit: t.Optional(
    t.Object(
      {},
      { description: 'URL to which participants are redirected when they exit the call' },
    ),
  ),
  enableAutomaticRecordingForOrganizer: t.Optional(
    t.Boolean({
      description:
        'If true, enables the automatic recording for the event when organizer joins the call',
      default: false,
    }),
  ),
  enableAutomaticTranscription: t.Optional(
    t.Boolean({
      description:
        'If true, enables the automatic transcription for the event whenever someone joins the call',
      default: false,
    }),
  ),
  disableTranscriptionForGuests: t.Optional(
    t.Boolean({
      description: 'If true, the guests will not be able to receive transcription of the meeting',
      default: false,
    }),
  ),
  disableTranscriptionForOrganizer: t.Optional(
    t.Boolean({
      description:
        'If true, the organizer will not be able to receive transcription of the meeting',
      default: false,
    }),
  ),
  sendTranscriptionEmails: t.Optional(
    t.Boolean({
      description: 'Send emails with the transcription of the Cal Video after the meeting ends.',
      default: true,
    }),
  ),
})

export const CreateEventTypeInput20240614Schema = t.Object({
  lengthInMinutes: t.Number({ example: 60 }),
  lengthInMinutesOptions: t.Optional(
    t.Array(t.String(), {
      example: [15, 30, 60],
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
    }),
  ),
  title: t.String({ example: 'Learn the secrets of masterchief!' }),
  slug: t.String({ example: 'learn-the-secrets-of-masterchief' }),
  description: t.Optional(
    t.String({
      example: 'Discover the culinary wonders of the Argentina by making the best flan ever!',
    }),
  ),
  bookingFields: t.Optional(
    t.Array(
      t.Union([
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
      {
        description:
          'Custom fields that can be added to the booking form when the event is booked by someone. By default booking form has name and email field.',
      },
    ),
  ),
  disableGuests: t.Optional(
    t.Boolean({
      description: "If true, person booking this event can't add guests via their emails.",
    }),
  ),
  slotInterval: t.Optional(
    t.Number({
      description:
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
    }),
  ),
  minimumBookingNotice: t.Optional(
    t.Number({
      description: 'Minimum number of minutes before the event that a booking can be made.',
    }),
  ),
  beforeEventBuffer: t.Optional(
    t.Number({
      description:
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
    }),
  ),
  afterEventBuffer: t.Optional(
    t.Number({
      description:
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
    }),
  ),
  scheduleId: t.Optional(
    t.Number({
      description:
        "If you want that this event has different schedule than user's default one you can specify it here.",
    }),
  ),
  bookingLimitsCount: t.Optional(
    t.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema], {
      description: 'Limit how many times this event can be booked',
    }),
  ),
  bookerActiveBookingsLimit: t.Optional(
    t.Union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema], {
      description: 'Limit the number of active bookings a booker can make for this event type.',
    }),
  ),
  onlyShowFirstAvailableSlot: t.Optional(
    t.Boolean({
      description:
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
    }),
  ),
  bookingLimitsDuration: t.Optional(
    t.Union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema], {
      description: 'Limit total amount of time that this event can be booked',
    }),
  ),
  bookingWindow: t.Optional(
    t.Union(
      [
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
        Disabled20240614Schema,
      ],
      { description: 'Limit how far in the future this event can be booked' },
    ),
  ),
  offsetStart: t.Optional(
    t.Number({ description: 'Offset timeslots shown to bookers by a specified number of minutes' }),
  ),
  bookerLayouts: t.Optional(BookerLayouts20240614Schema),
  confirmationPolicy: t.Optional(
    t.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema], {
      description:
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
    }),
  ),
  recurrence: t.Optional(
    t.Union([Recurrence20240614Schema, Disabled20240614Schema], {
      description: 'Create a recurring event type.',
    }),
  ),
  requiresBookerEmailVerification: t.Optional(t.Boolean()),
  hideCalendarNotes: t.Optional(t.Boolean()),
  lockTimeZoneToggleOnBookingPage: t.Optional(t.Boolean()),
  color: t.Optional(EventTypeColor20240614Schema),
  seats: t.Optional(
    t.Union([Seats20240614Schema, Disabled20240614Schema], {
      description: 'Create an event type with multiple seats.',
    }),
  ),
  customName: t.Optional(
    t.String({
      example: '{Event type title} between {Organiser} and {Scheduler}',
      description:
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
    }),
  ),
  destinationCalendar: t.Optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: t.Optional(t.Boolean()),
  hideCalendarEventDetails: t.Optional(t.Boolean()),
  successRedirectUrl: t.Optional(
    t.String({
      example: 'https://masterchief.com/argentina/flan/video/9129412',
      description:
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
    }),
  ),
  hideOrganizerEmail: t.Optional(
    t.Boolean({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: t.Optional(CalVideoSettingsSchema),
  hidden: t.Optional(t.Boolean()),
  bookingRequiresAuthentication: t.Optional(
    t.Boolean({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
      default: false,
    }),
  ),
  disableCancelling: t.Optional(DisableCancelling20240614Schema),
  disableRescheduling: t.Optional(DisableRescheduling20240614Schema),
  interfaceLanguage: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
        default: undefined,
      },
    ),
  ),
  allowReschedulingPastBookings: t.Optional(
    t.Boolean({
      description: 'Enabling this option allows for past events to be rescheduled.',
      default: false,
    }),
  ),
  allowReschedulingCancelledBookings: t.Optional(
    t.Boolean({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
      default: false,
    }),
  ),
  showOptimizedSlots: t.Optional(
    t.Boolean({ description: 'Arrange time slots to optimize availability.', default: false }),
  ),
  locations: t.Optional(
    t.Array(
      t.Union([
        InputAddressLocation20240614Schema,
        InputLinkLocation20240614Schema,
        InputIntegrationLocation20240614Schema,
        InputPhoneLocation20240614Schema,
        InputAttendeeAddressLocation20240614Schema,
        InputAttendeePhoneLocation20240614Schema,
        InputAttendeeDefinedLocation20240614Schema,
      ]),
      {
        description:
          'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
      },
    ),
  ),
})

export const OutputAddressLocation20240614Schema = t.Object({
  type: t.String({ example: 'address', description: 'only allowed value for type is `address`' }),
  address: t.String({ example: '123 Example St, City, Country' }),
  public: t.Boolean(),
})

export const OutputLinkLocation20240614Schema = t.Object({
  type: t.String({ example: 'link', description: 'only allowed value for type is `link`' }),
  link: t.String({ example: 'https://customvideo.com/join/123456' }),
  public: t.Boolean(),
})

export const OutputIntegrationLocation20240614Schema = t.Object({
  type: t.String({
    example: 'integration',
    description: 'Only allowed value for type is `integration`',
  }),
  integration: t.UnionEnum(
    [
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
    ],
    { example: 'cal-video', default: undefined },
  ),
  link: t.Optional(t.String({ example: 'https://example.com' })),
  credentialId: t.Optional(
    t.Number({ description: 'Credential ID associated with the integration' }),
  ),
})

export const OutputPhoneLocation20240614Schema = t.Object({
  type: t.String({ example: 'phone', description: 'only allowed value for type is `phone`' }),
  phone: t.String({ example: '+37120993151' }),
  public: t.Boolean(),
})

export const OutputOrganizersDefaultAppLocation20240614Schema = t.Object({
  type: t.String({
    example: 'organizersDefaultApp',
    description: 'only allowed value for type is `organizersDefaultApp`',
  }),
})

export const OutputUnknownLocation20240614Schema = t.Object({
  type: t.String({ example: 'unknown', description: 'only allowed value for type is `unknown`' }),
  location: t.String(),
})

export const EmailDefaultFieldOutput20240614Schema = t.Object({
  type: t.String({
    example: 'email',
    description: 'only allowed value for type is `email`',
    default: 'email',
  }),
  label: t.String(),
  required: t.Optional(
    t.Object(
      {},
      {
        description:
          'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
      },
    ),
  ),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both. Can only be hidden\n      for organization team event types when also providing attendee phone number booking field.",
    }),
  ),
  placeholder: t.String(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  slug: t.String({ default: 'email' }),
})

export const NameDefaultFieldOutput20240614Schema = t.Object({
  type: t.String({
    example: 'name',
    description:
      'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
    default: 'name',
  }),
  label: t.String(),
  placeholder: t.String(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
    }),
  ),
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  slug: t.String({ default: 'name' }),
  required: t.Boolean(),
})

export const LocationDefaultFieldOutput20240614Schema = t.Object({
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  slug: t.String({
    description:
      'This booking field is returned only if the event type has more than one location. The purpose of this field is to allow the user to select the location where the event will take place.',
    default: 'location',
  }),
  type: t.String({ default: 'radioInput' }),
  required: t.Boolean(),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  label: t.String(),
})

export const RescheduleReasonDefaultFieldOutput20240614Schema = t.Object({
  slug: t.String({
    example: 'rescheduleReason',
    description: 'only allowed value for type is `rescheduleReason`',
    default: 'rescheduleReason',
  }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=busy`,      the reschedule reason field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  type: t.String({ default: 'textarea' }),
})

export const TitleDefaultFieldOutput20240614Schema = t.Object({
  slug: t.String({
    example: 'title',
    description: 'only allowed value for type is `title`',
    default: 'title',
  }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=masterclass`,      the title field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  type: t.String({ default: 'text' }),
})

export const NotesDefaultFieldOutput20240614Schema = t.Object({
  slug: t.String({
    example: 'notes',
    description: 'only allowed value for type is `notes`',
    default: 'notes',
  }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=hello`,      the notes field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  type: t.String({ default: 'textarea' }),
})

export const GuestsDefaultFieldOutput20240614Schema = t.Object({
  slug: t.String({
    example: 'guests',
    description: 'only allowed value for type is `guests`',
    default: 'guests',
  }),
  required: t.Optional(t.Boolean()),
  hidden: t.Optional(
    t.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  ),
  label: t.Optional(t.String()),
  placeholder: t.Optional(t.String()),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=lauris@cal.com`,      the guests field will be prefilled with this value and disabled.',
    }),
  ),
  isDefault: t.Object(
    {},
    {
      example: true,
      description: "This property is always true because it's a default field",
      default: true,
    },
  ),
  type: t.String({ default: 'multiemail' }),
})

export const AddressFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'address', description: 'only allowed value for type is `address`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter your address' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., 1234 Main St' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const BooleanFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'boolean', description: 'only allowed value for type is `boolean`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Agree to terms?' }),
  required: t.Boolean(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const CheckboxGroupFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'checkbox', description: 'only allowed value for type is `checkbox`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Select all that apply' }),
  required: t.Boolean(),
  options: t.Array(t.String(), { example: ['Checkbox 1', 'Checkbox 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const MultiEmailFieldOutput20240614Schema = t.Object({
  type: t.String({
    example: 'multiemail',
    description: 'only allowed value for type is `multiemail`',
  }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter multiple emails' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., example@example.com' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const MultiSelectFieldOutput20240614Schema = t.Object({
  type: t.String({
    example: 'multiselect',
    description: 'only allowed value for type is `multiselect`',
  }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please select multiple options' }),
  required: t.Boolean(),
  options: t.Array(t.String(), { example: ['Option 1', 'Option 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const UrlFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'url', description: 'only allowed value for type is `url`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter your text' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., Enter url here' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const NumberFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'number', description: 'only allowed value for type is `number`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter a number' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., 100' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const PhoneFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'phone', description: 'only allowed value for type is `phone`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
  }),
  label: t.String(),
  required: t.Boolean(),
  placeholder: t.String(),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const RadioGroupFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'radio', description: 'only allowed value for type is `radio`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Select one option' }),
  required: t.Boolean(),
  options: t.Array(t.String(), { example: ['Radio 1', 'Radio 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const SelectFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'select', description: 'only allowed value for type is `select`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please select an option' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'Select...' }),
  options: t.Array(t.String(), { example: ['Option 1', 'Option 2'] }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const TextAreaFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'textarea', description: 'only allowed value for type is `textarea`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter detailed information' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., Detailed description here...' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const TextFieldOutput20240614Schema = t.Object({
  type: t.String({ example: 'text', description: 'only allowed value for type is `text`' }),
  slug: t.String({
    example: 'some-slug',
    description:
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  }),
  label: t.String({ example: 'Please enter your text' }),
  required: t.Boolean(),
  placeholder: t.String({ example: 'e.g., Enter text here' }),
  disableOnPrefill: t.Optional(
    t.Boolean({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    }),
  ),
  hidden: t.Boolean({
    description:
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  }),
  isDefault: t.Object(
    {},
    {
      example: false,
      description: "This property is always false because it's not default field but custom field",
      default: false,
    },
  ),
})

export const BookerActiveBookingsLimitOutput20240614Schema = t.Object({
  maximumActiveBookings: t.Optional(
    t.Number({
      example: 3,
      description: 'The maximum number of active bookings a booker can have for this event type.',
    }),
  ),
  offerReschedule: t.Optional(
    t.Boolean({
      description:
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
    }),
  ),
})

export const DisableCancellingOutput20240614Schema = t.Object({
  disabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'If true, cancelling is always disabled for this event type.',
    }),
  ),
})

export const DisableReschedulingOutput20240614Schema = t.Object({
  disabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'If true, rescheduling is always disabled for this event type.',
    }),
  ),
  minutesBefore: t.Optional(
    t.Number({
      example: 60,
      description:
        'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
    }),
  ),
})

export const EventTypeOutput20240614Schema = t.Object({
  id: t.Number({ example: 1 }),
  lengthInMinutes: t.Number({ example: 60 }),
  lengthInMinutesOptions: t.Optional(
    t.Array(t.Number(), {
      example: [15, 30, 60],
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
    }),
  ),
  title: t.String({ example: 'Learn the secrets of masterchief!' }),
  slug: t.String({ example: 'learn-the-secrets-of-masterchief' }),
  description: t.String({
    example: 'Discover the culinary wonders of Argentina by making the best flan ever!',
  }),
  locations: t.Array(
    t.Union([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: t.Array(
    t.Union([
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
  disableGuests: t.Boolean(),
  slotInterval: t.Optional(t.Union([t.Object({}, { example: 60 }), t.Null()])),
  minimumBookingNotice: t.Optional(t.Number({ example: 0 })),
  beforeEventBuffer: t.Optional(t.Number({ example: 0 })),
  afterEventBuffer: t.Optional(t.Number({ example: 0 })),
  recurrence: t.Union([Recurrence20240614Schema, t.Null()]),
  metadata: t.Object({}),
  price: t.Number(),
  currency: t.String(),
  lockTimeZoneToggleOnBookingPage: t.Boolean(),
  seatsPerTimeSlot: t.Optional(t.Union([t.Object({}), t.Null()])),
  forwardParamsSuccessRedirect: t.Union([t.Object({}), t.Null()]),
  successRedirectUrl: t.Union([t.Object({}), t.Null()]),
  isInstantEvent: t.Boolean(),
  seatsShowAvailabilityCount: t.Optional(t.Union([t.Boolean(), t.Null()])),
  scheduleId: t.Union([t.Number(), t.Null()]),
  bookingLimitsCount: t.Optional(t.Object({})),
  bookerActiveBookingsLimit: t.Optional(BookerActiveBookingsLimitOutput20240614Schema),
  onlyShowFirstAvailableSlot: t.Optional(t.Boolean()),
  bookingLimitsDuration: t.Optional(t.Object({})),
  bookingWindow: t.Optional(
    t.Array(
      t.Union([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
      ]),
      { description: 'Limit how far in the future this event can be booked' },
    ),
  ),
  bookerLayouts: t.Optional(BookerLayouts20240614Schema),
  confirmationPolicy: t.Optional(t.Object({})),
  requiresBookerEmailVerification: t.Optional(t.Boolean()),
  hideCalendarNotes: t.Optional(t.Boolean()),
  color: t.Optional(EventTypeColor20240614Schema),
  seats: t.Optional(Seats20240614Schema),
  offsetStart: t.Optional(t.Number()),
  customName: t.Optional(t.String()),
  destinationCalendar: t.Optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: t.Optional(t.Boolean()),
  hideCalendarEventDetails: t.Optional(t.Boolean()),
  hideOrganizerEmail: t.Optional(
    t.Boolean({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: t.Optional(CalVideoSettingsSchema),
  hidden: t.Boolean(),
  bookingRequiresAuthentication: t.Boolean({
    description:
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  }),
  disableCancelling: t.Optional(DisableCancellingOutput20240614Schema),
  disableRescheduling: t.Optional(DisableReschedulingOutput20240614Schema),
  interfaceLanguage: t.Optional(
    t.Union([
      t.String({ description: 'Set preferred language for the booking interface.' }),
      t.Null(),
    ]),
  ),
  allowReschedulingPastBookings: t.Optional(
    t.Boolean({ description: 'Enabling this option allows for past events to be rescheduled.' }),
  ),
  allowReschedulingCancelledBookings: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
      }),
      t.Null(),
    ]),
  ),
  showOptimizedSlots: t.Optional(
    t.Union([t.Boolean({ description: 'Arrange time slots to optimize availability.' }), t.Null()]),
  ),
  ownerId: t.Number({ example: 10 }),
  users: t.Array(t.String()),
  bookingUrl: t.String({
    format: 'uri',
    example: 'https://cal.com/john-doe/30min',
    description: 'Full URL to the booking page for this event type',
  }),
})

export const CreateEventTypeOutput20240614Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: EventTypeOutput20240614Schema,
})

export const EventTypeTeamSchema = t.Object({
  id: t.Number(),
  slug: t.String(),
  bannerUrl: t.String(),
  name: t.String(),
  logoUrl: t.String(),
  weekStart: t.String(),
  brandColor: t.String(),
  darkBrandColor: t.String(),
  theme: t.String(),
})

export const TeamEventTypeOutput20240614Schema = t.Object({
  id: t.Number({ example: 1 }),
  lengthInMinutes: t.Number({ example: 60 }),
  lengthInMinutesOptions: t.Optional(
    t.Array(t.Number(), {
      example: [15, 30, 60],
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
    }),
  ),
  title: t.String({ example: 'Learn the secrets of masterchief!' }),
  slug: t.String({ example: 'learn-the-secrets-of-masterchief' }),
  description: t.String({
    example: 'Discover the culinary wonders of Argentina by making the best flan ever!',
  }),
  locations: t.Array(
    t.Union([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: t.Array(
    t.Union([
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
  disableGuests: t.Boolean(),
  slotInterval: t.Optional(t.Union([t.Object({}, { example: 60 }), t.Null()])),
  minimumBookingNotice: t.Optional(t.Number({ example: 0 })),
  beforeEventBuffer: t.Optional(t.Number({ example: 0 })),
  afterEventBuffer: t.Optional(t.Number({ example: 0 })),
  recurrence: t.Union([Recurrence20240614Schema, t.Null()]),
  metadata: t.Object({}),
  price: t.Number(),
  currency: t.String(),
  lockTimeZoneToggleOnBookingPage: t.Boolean(),
  seatsPerTimeSlot: t.Optional(t.Union([t.Object({}), t.Null()])),
  forwardParamsSuccessRedirect: t.Union([t.Object({}), t.Null()]),
  successRedirectUrl: t.Union([t.Object({}), t.Null()]),
  isInstantEvent: t.Boolean(),
  seatsShowAvailabilityCount: t.Optional(t.Union([t.Boolean(), t.Null()])),
  scheduleId: t.Union([t.Number(), t.Null()]),
  bookingLimitsCount: t.Optional(t.Object({})),
  bookerActiveBookingsLimit: t.Optional(BookerActiveBookingsLimitOutput20240614Schema),
  onlyShowFirstAvailableSlot: t.Optional(t.Boolean()),
  bookingLimitsDuration: t.Optional(t.Object({})),
  bookingWindow: t.Optional(
    t.Array(
      t.Union([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
      ]),
      { description: 'Limit how far in the future this event can be booked' },
    ),
  ),
  bookerLayouts: t.Optional(BookerLayouts20240614Schema),
  confirmationPolicy: t.Optional(t.Object({})),
  requiresBookerEmailVerification: t.Optional(t.Boolean()),
  hideCalendarNotes: t.Optional(t.Boolean()),
  color: t.Optional(EventTypeColor20240614Schema),
  seats: t.Optional(Seats20240614Schema),
  offsetStart: t.Optional(t.Number()),
  customName: t.Optional(t.String()),
  destinationCalendar: t.Optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: t.Optional(t.Boolean()),
  hideCalendarEventDetails: t.Optional(t.Boolean()),
  hideOrganizerEmail: t.Optional(
    t.Boolean({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: t.Optional(CalVideoSettingsSchema),
  hidden: t.Boolean(),
  bookingRequiresAuthentication: t.Boolean({
    description:
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  }),
  disableCancelling: t.Optional(DisableCancellingOutput20240614Schema),
  disableRescheduling: t.Optional(DisableReschedulingOutput20240614Schema),
  interfaceLanguage: t.Optional(
    t.Union([
      t.String({ description: 'Set preferred language for the booking interface.' }),
      t.Null(),
    ]),
  ),
  allowReschedulingPastBookings: t.Optional(
    t.Boolean({ description: 'Enabling this option allows for past events to be rescheduled.' }),
  ),
  allowReschedulingCancelledBookings: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
      }),
      t.Null(),
    ]),
  ),
  showOptimizedSlots: t.Optional(
    t.Union([t.Boolean({ description: 'Arrange time slots to optimize availability.' }), t.Null()]),
  ),
  teamId: t.Number(),
  ownerId: t.Optional(t.Union([t.Object({}), t.Null()])),
  parentEventTypeId: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'For managed event types, parent event type is the event type that this event type is based on',
        },
      ),
      t.Null(),
    ]),
  ),
  hosts: t.Array(t.String()),
  assignAllTeamMembers: t.Optional(t.Boolean()),
  schedulingType: t.UnionEnum(['roundRobin', 'collective', 'managed'], { default: undefined }),
  team: EventTypeTeamSchema,
  emailSettings: t.Optional(EmailSettings20240614Schema),
  rescheduleWithSameRoundRobinHost: t.Optional(
    t.Boolean({
      description: 'Rescheduled events will be assigned to the same host as initially scheduled.',
    }),
  ),
})

export const GetEventTypeOutput20240614Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union([EventTypeOutput20240614Schema, TeamEventTypeOutput20240614Schema]),
})

export const GetEventTypesOutput20240614Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(EventTypeOutput20240614Schema),
})

export const UpdateEventTypeInput20240614Schema = t.Object({
  lengthInMinutes: t.Optional(t.Number({ example: 60 })),
  lengthInMinutesOptions: t.Optional(
    t.Array(t.String(), {
      example: [15, 30, 60],
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
    }),
  ),
  title: t.Optional(t.String({ example: 'Learn the secrets of masterchief!' })),
  slug: t.Optional(t.String({ example: 'learn-the-secrets-of-masterchief' })),
  description: t.Optional(
    t.String({
      example: 'Discover the culinary wonders of the Argentina by making the best flan ever!',
    }),
  ),
  bookingFields: t.Optional(
    t.Array(
      t.Union([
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
      {
        description:
          'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
      },
    ),
  ),
  disableGuests: t.Optional(
    t.Boolean({
      description: "If true, person booking this event can't add guests via their emails.",
    }),
  ),
  slotInterval: t.Optional(
    t.Number({
      description:
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
    }),
  ),
  minimumBookingNotice: t.Optional(
    t.Number({
      description: 'Minimum number of minutes before the event that a booking can be made.',
    }),
  ),
  beforeEventBuffer: t.Optional(
    t.Number({
      description:
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
    }),
  ),
  afterEventBuffer: t.Optional(
    t.Number({
      description:
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
    }),
  ),
  scheduleId: t.Optional(
    t.Number({
      description:
        "If you want that this event has different schedule than user's default one you can specify it here.",
    }),
  ),
  bookingLimitsCount: t.Optional(
    t.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema], {
      description: 'Limit how many times this event can be booked',
    }),
  ),
  bookerActiveBookingsLimit: t.Optional(
    t.Union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema], {
      description: 'Limit the number of active bookings a booker can make for this event type.',
    }),
  ),
  onlyShowFirstAvailableSlot: t.Optional(
    t.Boolean({
      description:
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
    }),
  ),
  bookingLimitsDuration: t.Optional(
    t.Union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema], {
      description: 'Limit total amount of time that this event can be booked',
    }),
  ),
  bookingWindow: t.Optional(
    t.Union(
      [
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
        Disabled20240614Schema,
      ],
      { description: 'Limit how far in the future this event can be booked' },
    ),
  ),
  offsetStart: t.Optional(
    t.Number({ description: 'Offset timeslots shown to bookers by a specified number of minutes' }),
  ),
  bookerLayouts: t.Optional(BookerLayouts20240614Schema),
  confirmationPolicy: t.Optional(
    t.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema], {
      description:
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
    }),
  ),
  recurrence: t.Optional(
    t.Union([Recurrence20240614Schema, Disabled20240614Schema], {
      description: 'Create a recurring event type.',
    }),
  ),
  requiresBookerEmailVerification: t.Optional(t.Boolean()),
  hideCalendarNotes: t.Optional(t.Boolean()),
  lockTimeZoneToggleOnBookingPage: t.Optional(t.Boolean()),
  color: t.Optional(EventTypeColor20240614Schema),
  seats: t.Optional(
    t.Union([Seats20240614Schema, Disabled20240614Schema], {
      description: 'Create an event type with multiple seats.',
    }),
  ),
  customName: t.Optional(
    t.String({
      example: '{Event type title} between {Organiser} and {Scheduler}',
      description:
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
    }),
  ),
  destinationCalendar: t.Optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: t.Optional(t.Boolean()),
  hideCalendarEventDetails: t.Optional(t.Boolean()),
  successRedirectUrl: t.Optional(
    t.String({
      example: 'https://masterchief.com/argentina/flan/video/9129412',
      description:
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
    }),
  ),
  hideOrganizerEmail: t.Optional(
    t.Boolean({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    }),
  ),
  calVideoSettings: t.Optional(CalVideoSettingsSchema),
  hidden: t.Optional(t.Boolean()),
  bookingRequiresAuthentication: t.Optional(
    t.Boolean({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
      default: false,
    }),
  ),
  disableCancelling: t.Optional(DisableCancelling20240614Schema),
  disableRescheduling: t.Optional(DisableRescheduling20240614Schema),
  interfaceLanguage: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
        default: undefined,
      },
    ),
  ),
  allowReschedulingPastBookings: t.Optional(
    t.Boolean({
      description: 'Enabling this option allows for past events to be rescheduled.',
      default: false,
    }),
  ),
  allowReschedulingCancelledBookings: t.Optional(
    t.Boolean({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
      default: false,
    }),
  ),
  showOptimizedSlots: t.Optional(
    t.Boolean({ description: 'Arrange time slots to optimize availability.', default: false }),
  ),
  locations: t.Optional(
    t.Array(
      t.Union([
        InputAddressLocation20240614Schema,
        InputLinkLocation20240614Schema,
        InputIntegrationLocation20240614Schema,
        InputPhoneLocation20240614Schema,
        InputAttendeeAddressLocation20240614Schema,
        InputAttendeePhoneLocation20240614Schema,
        InputAttendeeDefinedLocation20240614Schema,
      ]),
      {
        description:
          'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
      },
    ),
  ),
})

export const UpdateEventTypeOutput20240614Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: EventTypeOutput20240614Schema,
})

export const DeleteData20240614Schema = t.Object({
  id: t.Number({ example: 1 }),
  lengthInMinutes: t.Number({ example: 60 }),
  title: t.String({ example: 'Learn the secrets of masterchief!' }),
  slug: t.String(),
})

export const DeleteEventTypeOutput20240614Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: DeleteData20240614Schema,
})

export const SelectedCalendarsInputDtoSchema = t.Object({
  integration: t.String(),
  externalId: t.String(),
  credentialId: t.Number(),
  delegationCredentialId: t.Optional(t.String()),
})

export const SelectedCalendarOutputDtoSchema = t.Object({
  userId: t.Number(),
  integration: t.String(),
  externalId: t.String(),
  credentialId: t.Union([t.Number(), t.Null()]),
})

export const SelectedCalendarOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: SelectedCalendarOutputDtoSchema,
})

export const StripConnectOutputDtoSchema = t.Object({ authUrl: t.String() })

export const StripConnectOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: StripConnectOutputDtoSchema,
})

export const StripCredentialsSaveOutputResponseDtoSchema = t.Object({ url: t.String() })

export const StripCredentialsCheckOutputResponseDtoSchema = t.Object({
  status: t.Object({}, { example: 'success' }),
})

export const ScheduleAvailabilityInput20240611Schema = t.Object({
  days: t.Array(
    t.UnionEnum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], {
      default: undefined,
    }),
    { example: ['Monday', 'Tuesday'], description: 'Array of days when schedule is active.' },
  ),
  startTime: t.String({
    example: '08:00',
    description: 'startTime must be a valid time in format HH:MM e.g. 08:00',
  }),
  endTime: t.String({
    example: '15:00',
    description: 'endTime must be a valid time in format HH:MM e.g. 15:00',
  }),
})

export const ScheduleOverrideInput20240611Schema = t.Object({
  date: t.String({ example: '2024-05-20' }),
  startTime: t.String({
    example: '12:00',
    description: 'startTime must be a valid time in format HH:MM e.g. 12:00',
  }),
  endTime: t.String({
    example: '13:00',
    description: 'endTime must be a valid time in format HH:MM e.g. 13:00',
  }),
})

export const CreateScheduleInput20240611Schema = t.Object({
  name: t.String({ example: 'Catch up hours' }),
  timeZone: t.String({
    example: 'Europe/Rome',
    description:
      'Timezone is used to calculate available times when an event using the schedule is booked.',
  }),
  availability: t.Optional(
    t.Array(ScheduleAvailabilityInput20240611Schema, {
      example: [
        { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
        { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
      ],
      description:
        'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
    }),
  ),
  isDefault: t.Boolean({
    example: true,
    description:
      'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone.\n    Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
  }),
  overrides: t.Optional(
    t.Array(ScheduleOverrideInput20240611Schema, {
      example: [{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }],
      description: 'Need to change availability for a specific date? Add an override.',
    }),
  ),
})

export const ScheduleOutput20240611Schema = t.Object({
  id: t.Number({ example: 254 }),
  ownerId: t.Number({ example: 478 }),
  name: t.String({ example: 'Catch up hours' }),
  timeZone: t.String({ example: 'Europe/Rome' }),
  availability: t.Array(ScheduleAvailabilityInput20240611Schema, {
    example: [
      { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
      { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
    ],
  }),
  isDefault: t.Boolean({ example: true }),
  overrides: t.Array(ScheduleOverrideInput20240611Schema, {
    example: [{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }],
  }),
})

export const CreateScheduleOutput20240611Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ScheduleOutput20240611Schema,
})

export const GetDefaultScheduleOutput20240611Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ScheduleOutput20240611Schema,
})

export const GetScheduleOutput20240611Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union([ScheduleOutput20240611Schema, t.Null()]),
  error: t.Optional(t.Object({})),
})

export const GetSchedulesOutput20240611Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(ScheduleOutput20240611Schema),
  error: t.Optional(t.Object({})),
})

export const UpdateScheduleInput20240611Schema = t.Object({
  name: t.Optional(t.String({ example: 'One-on-one coaching' })),
  timeZone: t.Optional(t.String({ example: 'Europe/Rome' })),
  availability: t.Optional(
    t.Array(ScheduleAvailabilityInput20240611Schema, {
      example: [{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }],
    }),
  ),
  isDefault: t.Optional(t.Boolean({ example: true })),
  overrides: t.Optional(
    t.Array(ScheduleOverrideInput20240611Schema, {
      example: [{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }],
    }),
  ),
})

export const UpdateScheduleOutput20240611Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ScheduleOutput20240611Schema,
  error: t.Optional(t.Object({})),
})

export const DeleteScheduleOutput20240611Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
})

export const CreatePrivateLinkInputSchema = t.Object({
  expiresAt: t.Optional(
    t.Date({
      example: '2024-12-31T23:59:59.000Z',
      description: 'Expiration date for time-based links',
    }),
  ),
  maxUsageCount: t.Optional(
    t.Number({
      minimum: 1,
      example: 10,
      description:
        'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
      default: 1,
    }),
  ),
})

export const TimeBasedPrivateLinkOutputSchema = t.Object({
  linkId: t.String({ example: 'abc123def456', description: 'The private link ID' }),
  eventTypeId: t.Number({ example: 123, description: 'Event type ID this link belongs to' }),
  isExpired: t.Boolean({ example: false, description: 'Whether the link is currently expired' }),
  bookingUrl: t.String({
    format: 'uri',
    example: 'https://cal.com/d/abc123def456/30min',
    description: 'Full booking URL for this private link',
  }),
  expiresAt: t.Date({
    example: '2025-12-31T23:59:59.000Z',
    description: 'Expiration date for this time-based link',
  }),
})

export const UsageBasedPrivateLinkOutputSchema = t.Object({
  linkId: t.String({ example: 'abc123def456', description: 'The private link ID' }),
  eventTypeId: t.Number({ example: 123, description: 'Event type ID this link belongs to' }),
  isExpired: t.Boolean({ example: false, description: 'Whether the link is currently expired' }),
  bookingUrl: t.String({
    format: 'uri',
    example: 'https://cal.com/d/abc123def456/30min',
    description: 'Full booking URL for this private link',
  }),
  maxUsageCount: t.Number({
    example: 10,
    description: 'Maximum number of times this link can be used',
  }),
  usageCount: t.Number({ example: 3, description: 'Current usage count for this link' }),
})

export const CreatePrivateLinkOutputSchema = t.Object({
  status: t.String({ example: 'success', description: 'Response status' }),
  data: t.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema], {
    description: 'Created private link data (either time-based or usage-based)',
  }),
})

export const GetPrivateLinksOutputSchema = t.Object({
  status: t.String({ example: 'success', description: 'Response status' }),
  data: t.Array(t.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema]), {
    description: 'Array of private links for the event type (mix of time-based and usage-based)',
  }),
})

export const UpdatePrivateLinkBodySchema = t.Object({
  expiresAt: t.Optional(
    t.Date({
      example: '2024-12-31T23:59:59.000Z',
      description: 'New expiration date for time-based links',
    }),
  ),
  maxUsageCount: t.Optional(
    t.Number({
      minimum: 1,
      example: 10,
      description: 'New maximum number of times the link can be used',
    }),
  ),
})

export const UpdatePrivateLinkOutputSchema = t.Object({
  status: t.String({ example: 'success', description: 'Response status' }),
  data: t.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema], {
    description: 'Updated private link data (either time-based or usage-based)',
  }),
})

export const DeletePrivateLinkOutputSchema = t.Object({
  status: t.String({ example: 'success', description: 'Response status' }),
  data: t.Object(
    {
      linkId: t.Optional(t.String({ example: 'abc123def456' })),
      message: t.Optional(t.String({ example: 'Private link deleted successfully' })),
    },
    { description: 'Deleted link information' },
  ),
})

export const MeOrgOutputSchema = t.Object({ isPlatform: t.Boolean(), id: t.Number() })

export const MeOutputSchema = t.Object({
  id: t.Number(),
  username: t.String(),
  email: t.String(),
  name: t.Union([t.String(), t.Null()]),
  avatarUrl: t.Union([t.String(), t.Null()]),
  bio: t.Union([t.String(), t.Null()]),
  timeFormat: t.Number(),
  defaultScheduleId: t.Union([t.Number(), t.Null()]),
  weekStart: t.String(),
  timeZone: t.String(),
  organizationId: t.Union([t.Number(), t.Null()]),
  organization: t.Optional(MeOrgOutputSchema),
})

export const GetMeOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: MeOutputSchema,
})

export const UpdateMeOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: MeOutputSchema,
})

export const CreateIcsFeedInputDtoSchema = t.Object({
  urls: t.Array(t.String({ example: 'https://cal.com/ics/feed.ics' }), {
    example: ['https://cal.com/ics/feed.ics', 'http://cal.com/ics/feed.ics'],
    description: 'An array of ICS URLs',
  }),
  readOnly: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether to allowing writing to the calendar or not',
      default: true,
    }),
  ),
})

export const CreateIcsFeedOutputSchema = t.Object({
  id: t.Number({ example: 1234567890, description: 'The id of the calendar credential' }),
  type: t.String({ example: 'ics-feed_calendar', description: 'The type of the calendar' }),
  userId: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 1234567890,
      description: 'The user id of the user that created the calendar',
    }),
    t.Null(),
  ]),
  teamId: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 1234567890,
      description: 'The team id of the user that created the calendar',
    }),
    t.Null(),
  ]),
  appId: t.Union([
    t.String({ example: 'ics-feed', description: 'The slug of the calendar' }),
    t.Null(),
  ]),
  invalid: t.Union([
    t.Boolean({ example: false, description: 'Whether the calendar credentials are valid or not' }),
    t.Null(),
  ]),
})

export const CreateIcsFeedOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: CreateIcsFeedOutputSchema,
})

export const BusyTimesOutputSchema = t.Object({
  start: t.Date(),
  end: t.Date(),
  source: t.Optional(t.Union([t.String(), t.Null()])),
})

export const GetBusyTimesOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(BusyTimesOutputSchema),
})

export const IntegrationSchema = t.Object({
  appData: t.Optional(t.Union([t.Object({}), t.Null()])),
  dirName: t.Optional(t.String()),
  __template: t.Optional(t.String()),
  name: t.String(),
  description: t.String(),
  installed: t.Optional(t.Boolean()),
  type: t.String(),
  title: t.Optional(t.String()),
  variant: t.String(),
  category: t.Optional(t.String()),
  categories: t.Array(t.String()),
  logo: t.String(),
  publisher: t.String(),
  slug: t.String(),
  url: t.String(),
  email: t.String(),
  locationOption: t.Union([t.Object({}), t.Null()]),
})

export const PrimarySchema = t.Object({
  externalId: t.String(),
  integration: t.Optional(t.String()),
  name: t.Optional(t.String()),
  primary: t.Union([t.Boolean(), t.Null()]),
  readOnly: t.Boolean(),
  email: t.Optional(t.String()),
  isSelected: t.Boolean(),
  credentialId: t.Number(),
  delegationCredentialId: t.Optional(t.Union([t.String(), t.Null()])),
})

export const CalendarSchema = t.Object({
  externalId: t.String(),
  integration: t.Optional(t.String()),
  name: t.Optional(t.String()),
  primary: t.Optional(t.Union([t.Boolean(), t.Null()])),
  readOnly: t.Boolean(),
  email: t.Optional(t.String()),
  isSelected: t.Boolean(),
  credentialId: t.Number(),
  delegationCredentialId: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ConnectedCalendarSchema = t.Object({
  integration: IntegrationSchema,
  credentialId: t.Number(),
  delegationCredentialId: t.Optional(t.Union([t.String(), t.Null()])),
  primary: t.Optional(PrimarySchema),
  calendars: t.Optional(t.Array(CalendarSchema)),
})

export const DestinationCalendarSchema = t.Object({
  id: t.Object({}),
  integration: t.String(),
  externalId: t.String(),
  primaryEmail: t.Union([t.String(), t.Null()]),
  userId: t.Union([t.Number(), t.Null()]),
  eventTypeId: t.Union([t.Number(), t.Null()]),
  credentialId: t.Union([t.Number(), t.Null()]),
  delegationCredentialId: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  primary: t.Optional(t.Boolean()),
  readOnly: t.Optional(t.Boolean()),
  email: t.Optional(t.String()),
  integrationTitle: t.Optional(t.String()),
})

export const ConnectedCalendarsDataSchema = t.Object({
  connectedCalendars: t.Array(ConnectedCalendarSchema),
  destinationCalendar: DestinationCalendarSchema,
})

export const ConnectedCalendarsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ConnectedCalendarsDataSchema,
})

export const CreateCalendarCredentialsInputSchema = t.Object({
  username: t.String(),
  password: t.String(),
})

export const DeleteCalendarCredentialsInputBodyDtoSchema = t.Object({
  id: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description: 'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
  }),
})

export const DeletedCalendarCredentialsOutputDtoSchema = t.Object({
  id: t.Number(),
  type: t.String(),
  userId: t.Union([t.Number(), t.Null()]),
  teamId: t.Union([t.Number(), t.Null()]),
  appId: t.Union([t.String(), t.Null()]),
  invalid: t.Union([t.Boolean(), t.Null()]),
})

export const DeletedCalendarCredentialsOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: DeletedCalendarCredentialsOutputDtoSchema,
})

export const BookingInputAddressLocation20240813Schema = t.Object({
  type: t.String({
    example: 'address',
    description:
      'only allowed value for type is `address` - it refers to address defined by the organizer.',
  }),
})

export const BookingInputAttendeeAddressLocation20240813Schema = t.Object({
  type: t.String({
    example: 'attendeeAddress',
    description: 'only allowed value for type is `attendeeAddress`',
  }),
  address: t.String({ example: '123 Example St, City, Country' }),
})

export const BookingInputAttendeeDefinedLocation20240813Schema = t.Object({
  type: t.String({
    example: 'attendeeDefined',
    description: 'only allowed value for type is `attendeeDefined`',
  }),
  location: t.String({ example: '321 Example St, City, Country' }),
})

export const BookingInputAttendeePhoneLocation20240813Schema = t.Object({
  type: t.String({
    example: 'attendeePhone',
    description: 'only allowed value for type is `attendeePhone`',
  }),
  phone: t.String({ example: '+37120993151' }),
})

export const BookingInputIntegrationLocation20240813Schema = t.Object({
  type: t.String({
    example: 'integration',
    description: 'only allowed value for type is `integration`',
  }),
  integration: t.UnionEnum(
    [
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
    ],
    { example: 'cal-video', default: undefined },
  ),
})

export const BookingInputLinkLocation20240813Schema = t.Object({
  type: t.String({
    example: 'link',
    description:
      'only allowed value for type is `link` - it refers to link defined by the organizer.',
  }),
})

export const BookingInputPhoneLocation20240813Schema = t.Object({
  type: t.String({
    example: 'phone',
    description:
      'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
  }),
})

export const BookingInputOrganizersDefaultAppLocation20240813Schema = t.Object({
  type: t.String({
    example: 'organizersDefaultApp',
    description:
      'only available for team event types and the only allowed value for type is `organizersDefaultApp` - it refers to the default app defined by the organizer.',
  }),
})

export const ValidateBookingLocation20240813Schema = t.Object({})

export const CreateBookingAttendeeSchema = t.Object({
  name: t.String({ example: 'John Doe', description: 'The name of the attendee.' }),
  timeZone: t.String({
    example: 'America/New_York',
    description: 'The time zone of the attendee.',
  }),
  phoneNumber: t.Optional(
    t.String({
      example: '+919876543210',
      description: 'The phone number of the attendee in international format.',
    }),
  ),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'it',
        description: 'The preferred language of the attendee. Used for booking confirmation.',
        default: 'en',
      },
    ),
  ),
  email: t.Optional(
    t.String({ example: 'john.doe@example.com', description: 'The email of the attendee.' }),
  ),
})

export const RoutingSchema = t.Object({
  responseId: t.Number({
    example: 123,
    description: 'The ID of the routing form response that determined this booking assignment.',
  }),
  teamMemberIds: t.Array(t.Number(), {
    example: [101, 102],
    description: 'Array of team member IDs that were routed to handle this booking.',
  }),
  teamMemberEmail: t.Optional(
    t.String({
      example: 'john.doe@example.com',
      description: 'The email of the team member assigned to handle this booking.',
    }),
  ),
  skipContactOwner: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether to skip contact owner assignment from CRM integration.',
    }),
  ),
  crmAppSlug: t.Optional(
    t.String({ example: 'salesforce', description: 'The CRM application slug for integration.' }),
  ),
  crmOwnerRecordType: t.Optional(
    t.String({
      example: 'Account',
      description: 'The CRM owner record type for contact assignment.',
    }),
  ),
})

export const CreateBookingInput20240813Schema = t.Object({
  start: t.String({
    example: '2024-08-13T09:00:00Z',
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
  }),
  attendee: CreateBookingAttendeeSchema,
  bookingFieldsResponses: t.Optional(
    t.Object(
      {},
      {
        example: { customField: 'customValue' },
        description:
          'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      },
    ),
  ),
  eventTypeId: t.Optional(
    t.Number({
      example: 123,
      description:
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
    }),
  ),
  eventTypeSlug: t.Optional(
    t.String({
      example: 'my-event-type',
      description:
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
    }),
  ),
  username: t.Optional(
    t.String({
      example: 'john-doe',
      description:
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
    }),
  ),
  teamSlug: t.Optional(
    t.String({
      example: 'john-doe',
      description:
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
    }),
  ),
  organizationSlug: t.Optional(
    t.String({
      example: 'acme-corp',
      description:
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
    }),
  ),
  guests: t.Optional(
    t.Array(t.String(), {
      example: ['guest1@example.com', 'guest2@example.com'],
      description: 'An optional list of guest emails attending the event.',
    }),
  ),
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/meeting',
      description:
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      deprecated: true,
    }),
  ),
  location: t.Optional(
    t.Union(
      [
        BookingInputAddressLocation20240813Schema,
        BookingInputAttendeeAddressLocation20240813Schema,
        BookingInputAttendeeDefinedLocation20240813Schema,
        BookingInputAttendeePhoneLocation20240813Schema,
        BookingInputIntegrationLocation20240813Schema,
        BookingInputLinkLocation20240813Schema,
        BookingInputPhoneLocation20240813Schema,
        BookingInputOrganizersDefaultAppLocation20240813Schema,
      ],
      {
        description:
          'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
      },
    ),
  ),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { key: 'value' },
        description:
          'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      },
    ),
  ),
  lengthInMinutes: t.Optional(
    t.Number({
      example: 30,
      description:
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
    }),
  ),
  routing: t.Optional(RoutingSchema),
  emailVerificationCode: t.Optional(
    t.String({
      example: '123456',
      description:
        'Email verification code required when event type has email verification enabled.',
    }),
  ),
})

export const CreateRecurringBookingInput20240813Schema = t.Object({
  start: t.String({
    example: '2024-08-13T09:00:00Z',
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
  }),
  attendee: CreateBookingAttendeeSchema,
  bookingFieldsResponses: t.Optional(
    t.Object(
      {},
      {
        example: { customField: 'customValue' },
        description:
          'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      },
    ),
  ),
  eventTypeId: t.Optional(
    t.Number({
      example: 123,
      description:
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
    }),
  ),
  eventTypeSlug: t.Optional(
    t.String({
      example: 'my-event-type',
      description:
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
    }),
  ),
  username: t.Optional(
    t.String({
      example: 'john-doe',
      description:
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
    }),
  ),
  teamSlug: t.Optional(
    t.String({
      example: 'john-doe',
      description:
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
    }),
  ),
  organizationSlug: t.Optional(
    t.String({
      example: 'acme-corp',
      description:
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
    }),
  ),
  guests: t.Optional(
    t.Array(t.String(), {
      example: ['guest1@example.com', 'guest2@example.com'],
      description: 'An optional list of guest emails attending the event.',
    }),
  ),
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/meeting',
      description:
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      deprecated: true,
    }),
  ),
  location: t.Optional(
    t.Union(
      [
        BookingInputAddressLocation20240813Schema,
        BookingInputAttendeeAddressLocation20240813Schema,
        BookingInputAttendeeDefinedLocation20240813Schema,
        BookingInputAttendeePhoneLocation20240813Schema,
        BookingInputIntegrationLocation20240813Schema,
        BookingInputLinkLocation20240813Schema,
        BookingInputPhoneLocation20240813Schema,
        BookingInputOrganizersDefaultAppLocation20240813Schema,
      ],
      {
        description:
          'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
      },
    ),
  ),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { key: 'value' },
        description:
          'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      },
    ),
  ),
  lengthInMinutes: t.Optional(
    t.Number({
      example: 30,
      description:
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
    }),
  ),
  routing: t.Optional(RoutingSchema),
  emailVerificationCode: t.Optional(
    t.String({
      example: '123456',
      description:
        'Email verification code required when event type has email verification enabled.',
    }),
  ),
  recurrenceCount: t.Optional(
    t.Number({
      example: 5,
      description:
        "The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than\n    event type recurrence count",
    }),
  ),
})

export const BookingHostSchema = t.Object({
  id: t.Number({ example: 1 }),
  name: t.String({ example: 'Jane Doe' }),
  email: t.String({ example: 'jane100@example.com' }),
  displayEmail: t.String({
    example: 'jane100@example.com',
    description: 'Clean email for display purposes',
  }),
  username: t.String({ example: 'jane100' }),
  timeZone: t.String({ example: 'America/Los_Angeles' }),
})

export const EventTypeSchema = t.Object({
  id: t.Number({ example: 1 }),
  slug: t.String({ example: 'some-event' }),
})

export const BookingAttendeeSchema = t.Object({
  name: t.String({ example: 'John Doe' }),
  email: t.String({ example: 'john@example.com' }),
  displayEmail: t.String({
    example: 'john@example.com',
    description: 'Clean email for display purposes',
  }),
  timeZone: t.String({ example: 'America/New_York' }),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  absent: t.Boolean({ example: false }),
  phoneNumber: t.Optional(t.String({ example: '+1234567890' })),
})

export const BookingOutput20240813Schema = t.Object({
  id: t.Number({ example: 123 }),
  uid: t.String({ example: 'booking_uid_123' }),
  title: t.String({ example: 'Consultation' }),
  description: t.String({ example: 'Learn how to integrate scheduling into marketplace.' }),
  hosts: t.Array(BookingHostSchema),
  status: t.UnionEnum(['cancelled', 'accepted', 'rejected', 'pending'], {
    example: 'accepted',
    default: undefined,
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelledByEmail: t.Optional(t.String({ example: 'canceller@example.com' })),
  reschedulingReason: t.Optional(t.String({ example: 'User rescheduled the event' })),
  rescheduledByEmail: t.Optional(t.String({ example: 'rescheduler@example.com' })),
  rescheduledFromUid: t.Optional(
    t.String({
      example: 'previous_uid_123',
      description: 'UID of the previous booking from which this booking was rescheduled.',
    }),
  ),
  rescheduledToUid: t.Optional(
    t.String({
      example: 'new_uid_456',
      description: 'UID of the new booking to which this booking was rescheduled.',
    }),
  ),
  start: t.String({ example: '2024-08-13T15:30:00Z' }),
  end: t.String({ example: '2024-08-13T16:30:00Z' }),
  duration: t.Number({ example: 60 }),
  eventTypeId: t.Number({
    example: 50,
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    deprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/recurring-meeting',
      description: "Deprecated - rely on 'location' field instead.",
      deprecated: true,
    }),
  ),
  location: t.String({ example: 'https://example.com/meeting' }),
  absentHost: t.Boolean({ example: true }),
  createdAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  updatedAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
  rating: t.Optional(t.Number({ example: 4 })),
  icsUid: t.Optional(t.String({ example: 'ics_uid_123', description: 'UID of ICS event.' })),
  attendees: t.Array(BookingAttendeeSchema),
  guests: t.Optional(
    t.Array(t.String(), { example: ['guest1@example.com', 'guest2@example.com'] }),
  ),
  bookingFieldsResponses: t.Object(
    {},
    {
      example: { customField: 'customValue' },
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    },
  ),
})

export const RecurringBookingOutput20240813Schema = t.Object({
  id: t.Number({ example: 123 }),
  uid: t.String({ example: 'booking_uid_123' }),
  title: t.String({ example: 'Consultation' }),
  description: t.String({ example: 'Learn how to integrate scheduling into marketplace.' }),
  hosts: t.Array(BookingHostSchema),
  status: t.UnionEnum(['cancelled', 'accepted', 'rejected', 'pending'], {
    example: 'accepted',
    default: undefined,
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelledByEmail: t.Optional(t.String({ example: 'canceller@example.com' })),
  reschedulingReason: t.Optional(t.String({ example: 'User rescheduled the event' })),
  rescheduledByEmail: t.Optional(t.String({ example: 'rescheduler@example.com' })),
  rescheduledFromUid: t.Optional(
    t.String({
      example: 'previous_uid_123',
      description: 'UID of the previous booking from which this booking was rescheduled.',
    }),
  ),
  rescheduledToUid: t.Optional(
    t.String({
      example: 'new_uid_456',
      description: 'UID of the new booking to which this booking was rescheduled.',
    }),
  ),
  start: t.String({ example: '2024-08-13T15:30:00Z' }),
  end: t.String({ example: '2024-08-13T16:30:00Z' }),
  duration: t.Number({ example: 60 }),
  eventTypeId: t.Number({
    example: 50,
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    deprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/recurring-meeting',
      description: "Deprecated - rely on 'location' field instead.",
      deprecated: true,
    }),
  ),
  location: t.String({ example: 'https://example.com/meeting' }),
  absentHost: t.Boolean({ example: true }),
  createdAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  updatedAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
  rating: t.Optional(t.Number({ example: 4 })),
  icsUid: t.Optional(t.String({ example: 'ics_uid_123', description: 'UID of ICS event.' })),
  attendees: t.Array(BookingAttendeeSchema),
  guests: t.Optional(
    t.Array(t.String(), { example: ['guest1@example.com', 'guest2@example.com'] }),
  ),
  bookingFieldsResponses: t.Object(
    {},
    {
      example: { customField: 'customValue' },
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    },
  ),
  recurringBookingUid: t.String({ example: 'recurring_uid_987' }),
})

export const SeatedAttendeeSchema = t.Object({
  name: t.String({ example: 'John Doe' }),
  email: t.String({ example: 'john@example.com' }),
  displayEmail: t.String({
    example: 'john@example.com',
    description: 'Clean email for display purposes',
  }),
  timeZone: t.String({ example: 'America/New_York' }),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  absent: t.Boolean({ example: false }),
  phoneNumber: t.Optional(t.String({ example: '+1234567890' })),
  seatUid: t.String({ example: '3be561a9-31f1-4b8e-aefc-9d9a085f0dd1' }),
  bookingFieldsResponses: t.Object(
    {},
    {
      example: { customField: 'customValue' },
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    },
  ),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
})

export const CreateSeatedBookingOutput20240813Schema = t.Object({
  id: t.Number({ example: 123 }),
  uid: t.String({ example: 'booking_uid_123' }),
  title: t.String({ example: 'Consultation' }),
  description: t.String({ example: 'Learn how to integrate scheduling into marketplace.' }),
  hosts: t.Array(BookingHostSchema),
  status: t.UnionEnum(['cancelled', 'accepted', 'rejected', 'pending'], {
    example: 'accepted',
    default: undefined,
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelledByEmail: t.Optional(t.String({ example: 'canceller@example.com' })),
  reschedulingReason: t.Optional(t.String({ example: 'User rescheduled the event' })),
  rescheduledByEmail: t.Optional(t.String({ example: 'rescheduler@example.com' })),
  rescheduledFromUid: t.Optional(
    t.String({
      example: 'previous_uid_123',
      description: 'UID of the previous booking from which this booking was rescheduled.',
    }),
  ),
  rescheduledToUid: t.Optional(
    t.String({
      example: 'new_uid_456',
      description: 'UID of the new booking to which this booking was rescheduled.',
    }),
  ),
  start: t.String({ example: '2024-08-13T15:30:00Z' }),
  end: t.String({ example: '2024-08-13T16:30:00Z' }),
  duration: t.Number({ example: 60 }),
  eventTypeId: t.Number({
    example: 50,
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    deprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/recurring-meeting',
      description: "Deprecated - rely on 'location' field instead.",
      deprecated: true,
    }),
  ),
  location: t.String({ example: 'https://example.com/meeting' }),
  absentHost: t.Boolean({ example: true }),
  createdAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  updatedAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
  rating: t.Optional(t.Number({ example: 4 })),
  icsUid: t.Optional(t.String({ example: 'ics_uid_123', description: 'UID of ICS event.' })),
  seatUid: t.String({ example: '3be561a9-31f1-4b8e-aefc-9d9a085f0dd1' }),
  attendees: t.Array(SeatedAttendeeSchema),
})

export const CreateRecurringSeatedBookingOutput20240813Schema = t.Object({
  id: t.Number({ example: 123 }),
  uid: t.String({ example: 'booking_uid_123' }),
  title: t.String({ example: 'Consultation' }),
  description: t.String({ example: 'Learn how to integrate scheduling into marketplace.' }),
  hosts: t.Array(BookingHostSchema),
  status: t.UnionEnum(['cancelled', 'accepted', 'rejected', 'pending'], {
    example: 'accepted',
    default: undefined,
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelledByEmail: t.Optional(t.String({ example: 'canceller@example.com' })),
  reschedulingReason: t.Optional(t.String({ example: 'User rescheduled the event' })),
  rescheduledByEmail: t.Optional(t.String({ example: 'rescheduler@example.com' })),
  rescheduledFromUid: t.Optional(
    t.String({
      example: 'previous_uid_123',
      description: 'UID of the previous booking from which this booking was rescheduled.',
    }),
  ),
  rescheduledToUid: t.Optional(
    t.String({
      example: 'new_uid_456',
      description: 'UID of the new booking to which this booking was rescheduled.',
    }),
  ),
  start: t.String({ example: '2024-08-13T15:30:00Z' }),
  end: t.String({ example: '2024-08-13T16:30:00Z' }),
  duration: t.Number({ example: 60 }),
  eventTypeId: t.Number({
    example: 50,
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    deprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/recurring-meeting',
      description: "Deprecated - rely on 'location' field instead.",
      deprecated: true,
    }),
  ),
  location: t.String({ example: 'https://example.com/meeting' }),
  absentHost: t.Boolean({ example: true }),
  createdAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  updatedAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
  rating: t.Optional(t.Number({ example: 4 })),
  icsUid: t.Optional(t.String({ example: 'ics_uid_123', description: 'UID of ICS event.' })),
  seatUid: t.String({ example: '3be561a9-31f1-4b8e-aefc-9d9a085f0dd1' }),
  attendees: t.Array(SeatedAttendeeSchema),
  recurringBookingUid: t.String({ example: 'recurring_uid_987' }),
})

export const CreateBookingOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union(
    [
      BookingOutput20240813Schema,
      t.Array(RecurringBookingOutput20240813Schema),
      CreateSeatedBookingOutput20240813Schema,
      t.Array(CreateRecurringSeatedBookingOutput20240813Schema),
    ],
    {
      description:
        'Booking data, which can be either a BookingOutput object or an array of RecurringBookingOutput objects',
    },
  ),
})

export const GetSeatedBookingOutput20240813Schema = t.Object({
  id: t.Number({ example: 123 }),
  uid: t.String({ example: 'booking_uid_123' }),
  title: t.String({ example: 'Consultation' }),
  description: t.String({ example: 'Learn how to integrate scheduling into marketplace.' }),
  hosts: t.Array(BookingHostSchema),
  status: t.UnionEnum(['cancelled', 'accepted', 'rejected', 'pending'], {
    example: 'accepted',
    default: undefined,
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelledByEmail: t.Optional(t.String({ example: 'canceller@example.com' })),
  reschedulingReason: t.Optional(t.String({ example: 'User rescheduled the event' })),
  rescheduledByEmail: t.Optional(t.String({ example: 'rescheduler@example.com' })),
  rescheduledFromUid: t.Optional(
    t.String({
      example: 'previous_uid_123',
      description: 'UID of the previous booking from which this booking was rescheduled.',
    }),
  ),
  rescheduledToUid: t.Optional(
    t.String({
      example: 'new_uid_456',
      description: 'UID of the new booking to which this booking was rescheduled.',
    }),
  ),
  start: t.String({ example: '2024-08-13T15:30:00Z' }),
  end: t.String({ example: '2024-08-13T16:30:00Z' }),
  duration: t.Number({ example: 60 }),
  eventTypeId: t.Number({
    example: 50,
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    deprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/recurring-meeting',
      description: "Deprecated - rely on 'location' field instead.",
      deprecated: true,
    }),
  ),
  location: t.String({ example: 'https://example.com/meeting' }),
  absentHost: t.Boolean({ example: true }),
  createdAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  updatedAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
  rating: t.Optional(t.Number({ example: 4 })),
  icsUid: t.Optional(t.String({ example: 'ics_uid_123', description: 'UID of ICS event.' })),
  attendees: t.Array(SeatedAttendeeSchema),
})

export const GetRecurringSeatedBookingOutput20240813Schema = t.Object({
  id: t.Number({ example: 123 }),
  uid: t.String({ example: 'booking_uid_123' }),
  title: t.String({ example: 'Consultation' }),
  description: t.String({ example: 'Learn how to integrate scheduling into marketplace.' }),
  hosts: t.Array(BookingHostSchema),
  status: t.UnionEnum(['cancelled', 'accepted', 'rejected', 'pending'], {
    example: 'accepted',
    default: undefined,
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelledByEmail: t.Optional(t.String({ example: 'canceller@example.com' })),
  reschedulingReason: t.Optional(t.String({ example: 'User rescheduled the event' })),
  rescheduledByEmail: t.Optional(t.String({ example: 'rescheduler@example.com' })),
  rescheduledFromUid: t.Optional(
    t.String({
      example: 'previous_uid_123',
      description: 'UID of the previous booking from which this booking was rescheduled.',
    }),
  ),
  rescheduledToUid: t.Optional(
    t.String({
      example: 'new_uid_456',
      description: 'UID of the new booking to which this booking was rescheduled.',
    }),
  ),
  start: t.String({ example: '2024-08-13T15:30:00Z' }),
  end: t.String({ example: '2024-08-13T16:30:00Z' }),
  duration: t.Number({ example: 60 }),
  eventTypeId: t.Number({
    example: 50,
    description: "Deprecated - rely on 'eventType' object containing the id instead.",
    deprecated: true,
  }),
  eventType: EventTypeSchema,
  meetingUrl: t.Optional(
    t.String({
      example: 'https://example.com/recurring-meeting',
      description: "Deprecated - rely on 'location' field instead.",
      deprecated: true,
    }),
  ),
  location: t.String({ example: 'https://example.com/meeting' }),
  absentHost: t.Boolean({ example: true }),
  createdAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  updatedAt: t.String({ example: '2024-08-13T15:30:00Z' }),
  metadata: t.Optional(t.Object({}, { example: { key: 'value' } })),
  rating: t.Optional(t.Number({ example: 4 })),
  icsUid: t.Optional(t.String({ example: 'ics_uid_123', description: 'UID of ICS event.' })),
  attendees: t.Array(SeatedAttendeeSchema),
  recurringBookingUid: t.String({ example: 'recurring_uid_987' }),
})

export const GetBookingOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union(
    [
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      t.Array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      t.Array(GetRecurringSeatedBookingOutput20240813Schema),
    ],
    {
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    },
  ),
  error: t.Optional(t.Object({})),
})

export const RecordingItemSchema = t.Object({
  id: t.String({ example: '1234567890' }),
  roomName: t.String({ example: 'daily-video-room-123' }),
  startTs: t.Number({ example: 1678901234 }),
  status: t.String({ example: 'completed' }),
  maxParticipants: t.Optional(t.Number({ example: 10 })),
  duration: t.Number({ example: 3600 }),
  shareToken: t.String({ example: 'share-token-123' }),
  downloadLink: t.Optional(
    t.Union([
      t.String({ example: 'https://cal-video-recordings.s3.us-east-2.amazonaws.com/meetco/123s' }),
      t.Null(),
    ]),
  ),
  error: t.Optional(t.Union([t.String({ example: 'Error message' }), t.Null()])),
})

export const GetBookingRecordingsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  error: t.Optional(t.Object({})),
  data: t.Array(RecordingItemSchema),
})

export const GetBookingTranscriptsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(t.String(), { example: ['https://transcript1.com', 'https://transcript2.com'] }),
  error: t.Optional(t.Object({})),
})

export const PaginationMetaDtoSchema = t.Object({
  totalItems: t.Number({
    minimum: 0,
    example: 123,
    description:
      'The total number of items available across all pages, matching the query criteria.',
  }),
  remainingItems: t.Number({
    minimum: 0,
    example: 103,
    description:
      'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
  }),
  returnedItems: t.Number({
    example: 10,
    description: 'The number of items returned in the current page.',
  }),
  itemsPerPage: t.Number({
    minimum: 1,
    example: 10,
    description: 'The maximum number of items requested per page.',
  }),
  currentPage: t.Number({
    minimum: 1,
    example: 2,
    description: 'The current page number being returned.',
  }),
  totalPages: t.Number({
    minimum: 0,
    example: 13,
    description: 'The total number of pages available.',
  }),
  hasNextPage: t.Boolean({
    example: true,
    description: 'Indicates if there is a subsequent page available after the current one.',
  }),
  hasPreviousPage: t.Boolean({
    example: true,
    description: 'Indicates if there is a preceding page available before the current one.',
  }),
})

export const GetBookingsOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(
    t.Union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
    ]),
    {
      description:
        'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
    },
  ),
  pagination: PaginationMetaDtoSchema,
  error: t.Optional(t.Object({})),
})

export const RescheduleBookingInput20240813Schema = t.Object({
  start: t.String({
    example: '2024-08-13T09:00:00Z',
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
  }),
  rescheduledBy: t.Optional(
    t.String({
      description:
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
    }),
  ),
  reschedulingReason: t.Optional(
    t.String({
      example: 'User requested reschedule',
      description: 'Reason for rescheduling the booking',
    }),
  ),
  emailVerificationCode: t.Optional(
    t.String({
      example: '123456',
      description:
        'Email verification code required when event type has email verification enabled.',
    }),
  ),
})

export const RescheduleSeatedBookingInput20240813Schema = t.Object({
  start: t.String({
    example: '2024-08-13T09:00:00Z',
    description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
  }),
  rescheduledBy: t.Optional(
    t.String({
      description:
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
    }),
  ),
  seatUid: t.String({
    example: '3be561a9-31f1-4b8e-aefc-9d9a085f0dd1',
    description: 'Uid of the specific seat within booking.',
  }),
  emailVerificationCode: t.Optional(
    t.String({
      example: '123456',
      description:
        'Email verification code required when event type has email verification enabled.',
    }),
  ),
})

export const RescheduleBookingOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union(
    [
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      CreateSeatedBookingOutput20240813Schema,
      CreateRecurringSeatedBookingOutput20240813Schema,
    ],
    {
      description:
        'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    },
  ),
})

export const CancelBookingInput20240813Schema = t.Object({
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
  cancelSubsequentBookings: t.Optional(
    t.Boolean({
      description:
        'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
    }),
  ),
})

export const CancelSeatedBookingInput20240813Schema = t.Object({
  seatUid: t.String({
    example: '3be561a9-31f1-4b8e-aefc-9d9a085f0dd1',
    description: 'Uid of the specific seat within booking.',
  }),
  cancellationReason: t.Optional(t.String({ example: 'User requested cancellation' })),
})

export const CancelBookingOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union(
    [
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      t.Array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      t.Array(GetRecurringSeatedBookingOutput20240813Schema),
    ],
    {
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    },
  ),
})

export const MarkAbsentAttendeeSchema = t.Object({ email: t.String(), absent: t.Boolean() })

export const MarkAbsentBookingInput20240813Schema = t.Object({
  host: t.Optional(t.Boolean({ example: false, description: 'Whether the host was absent' })),
  attendees: t.Optional(t.Array(MarkAbsentAttendeeSchema)),
})

export const MarkAbsentBookingOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union([BookingOutput20240813Schema, RecurringBookingOutput20240813Schema], {
    description:
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
  }),
})

export const ReassignedToDtoSchema = t.Object({
  id: t.Number({ example: 123 }),
  name: t.String({ example: 'John Doe' }),
  email: t.String({ example: 'john.doe@example.com' }),
  displayEmail: t.String({
    example: 'john.doe@example.com',
    description: 'Clean email for display purposes',
  }),
})

export const ReassignBookingOutput20240813Schema = t.Recursive((Self) =>
  t.Object({
    status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
    data: Self,
  }),
)

export const ReassignToUserBookingInput20240813Schema = t.Object({
  reason: t.Optional(
    t.String({
      example: 'Host has to take another call',
      description: 'Reason for reassigning the booking',
    }),
  ),
})

export const DeclineBookingInput20240813Schema = t.Object({
  reason: t.Optional(
    t.String({
      example: 'Host has to take another call',
      description: 'Reason for declining a booking that requires a confirmation',
    }),
  ),
})

export const CalendarLinkSchema = t.Object({
  label: t.String({ description: 'The label of the calendar link' }),
  link: t.String({ description: 'The link to the calendar' }),
})

export const CalendarLinksOutput20240813Schema = t.Object({
  status: t.Object(
    {},
    {
      example: 'success',
      description: "The status of the request, always 'success' for successful responses",
    },
  ),
  data: t.Array(CalendarLinkSchema, { description: 'Calendar links for the booking' }),
})

export const BookingReferenceSchema = t.Object({
  type: t.String({ description: 'The type of the booking reference' }),
  eventUid: t.String({ description: 'The event uid of the booking' }),
  destinationCalendarId: t.Union([
    t.String({ description: 'The id of the calendar the event is created in' }),
    t.Null(),
  ]),
  id: t.Number({ description: 'The id of the booking reference' }),
})

export const BookingReferencesOutput20240813Schema = t.Object({
  status: t.Object(
    {},
    {
      example: 'success',
      description: "The status of the request, always 'success' for successful responses",
    },
  ),
  data: t.Array(BookingReferenceSchema, { description: 'Booking References' }),
})

export const CalMeetingParticipantSchema = t.Object({
  userId: t.Union([t.String({ example: 'user123' }), t.Null()]),
  userName: t.Union([t.String({ example: 'John Doe' }), t.Null()]),
  joinTime: t.Number({ example: 1678901234 }),
  duration: t.Number({ example: 3600 }),
})

export const CalMeetingSessionSchema = t.Object({
  id: t.String({ example: 'session123' }),
  room: t.String({ example: 'daily-video-room-123' }),
  startTime: t.Number({ example: 1678901234 }),
  duration: t.Number({ example: 3600 }),
  ongoing: t.Boolean({ example: false }),
  maxParticipants: t.Number({ example: 10 }),
  participants: t.Array(CalMeetingParticipantSchema),
})

export const GetBookingVideoSessionsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(CalMeetingSessionSchema),
  error: t.Optional(t.Object({})),
})

export const BookingAttendeeWithId20240813Schema = t.Object({
  name: t.String({ example: 'John Doe' }),
  email: t.String({ example: 'john@example.com' }),
  displayEmail: t.String({
    example: 'john@example.com',
    description: 'Clean email for display purposes',
  }),
  timeZone: t.String({ example: 'America/New_York' }),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  absent: t.Boolean({ example: false }),
  phoneNumber: t.Optional(t.String({ example: '+1234567890' })),
  id: t.Number({ example: 251 }),
})

export const GetBookingAttendeesOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(BookingAttendeeWithId20240813Schema),
})

export const GetBookingAttendeeOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: BookingAttendeeWithId20240813Schema,
})

export const AddAttendeeInput20240813Schema = t.Object({
  name: t.String({ example: 'John Doe', description: 'The name of the attendee.' }),
  timeZone: t.String({
    example: 'America/New_York',
    description: 'The time zone of the attendee.',
  }),
  phoneNumber: t.Optional(
    t.String({
      example: '+919876543210',
      description: 'The phone number of the attendee in international format.',
    }),
  ),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'it',
        description: 'The preferred language of the attendee. Used for booking confirmation.',
        default: 'en',
      },
    ),
  ),
  email: t.String({ example: 'john.doe@example.com', description: 'The email of the attendee.' }),
})

export const BookingAttendeeOutput20240813Schema = t.Object({
  name: t.String({ example: 'John Doe' }),
  email: t.String({ example: 'john@example.com' }),
  displayEmail: t.String({
    example: 'john@example.com',
    description: 'Clean email for display purposes',
  }),
  timeZone: t.String({ example: 'America/New_York' }),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'en', default: undefined },
    ),
  ),
  absent: t.Boolean({ example: false }),
  phoneNumber: t.Optional(t.String({ example: '+1234567890' })),
  id: t.Number({ example: 251 }),
  bookingId: t.Number({ example: 313 }),
})

export const AddAttendeeOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: BookingAttendeeOutput20240813Schema,
})

export const RemovedAttendeeOutput20240813Schema = t.Object({
  id: t.Number({ example: 123, description: 'The ID of the attendee.' }),
  bookingId: t.Number({ example: 456, description: 'The ID of the booking.' }),
  name: t.String({ example: 'John Doe', description: 'The name of the attendee.' }),
  email: t.String({ example: 'john.doe@example.com', description: 'The email of the attendee.' }),
  timeZone: t.String({
    example: 'America/New_York',
    description: 'The time zone of the attendee.',
  }),
})

export const RemoveAttendeeOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: RemovedAttendeeOutput20240813Schema,
})

export const GuestSchema = t.Object({
  email: t.String({ example: 'john.doe@example.com', description: 'The email of the guest.' }),
  name: t.Optional(t.String({ example: 'John Doe', description: 'The name of the guest.' })),
  timeZone: t.Optional(
    t.String({ example: 'America/New_York', description: 'The time zone of the guest.' }),
  ),
  phoneNumber: t.Optional(
    t.String({
      example: '+919876543210',
      description: 'The phone number of the guest in international format.',
    }),
  ),
  language: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'it',
        description: 'The preferred language of the guest. Used for booking confirmation.',
        default: 'en',
      },
    ),
  ),
})

export const AddGuestsInput20240813Schema = t.Object({
  guests: t.Array(GuestSchema, {
    example: [
      { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
      { email: 'jane.smith@example.com', name: 'Jane Smith' },
    ],
    description: 'Array of guests to add to the booking. Maximum 10 guests per request.',
  }),
})

export const AddGuestsOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union(
    [
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      t.Array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      t.Array(GetRecurringSeatedBookingOutput20240813Schema),
    ],
    {
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    },
  ),
})

export const UpdateInputAddressLocation20240813Schema = t.Object({
  type: t.String({
    example: 'address',
    description:
      'only allowed value for type is `address` - it refers to address defined by the organizer.',
  }),
  address: t.String({ example: '123 Example St, City, Country' }),
})

export const UpdateBookingInputAttendeeAddressLocation20240813Schema = t.Object({
  type: t.String({
    example: 'attendeeAddress',
    description: 'only allowed value for type is `attendeeAddress`',
  }),
  address: t.String({ example: '123 Example St, City, Country' }),
})

export const UpdateBookingInputAttendeeDefinedLocation20240813Schema = t.Object({
  type: t.String({
    example: 'attendeeDefined',
    description: 'only allowed value for type is `attendeeDefined`',
  }),
  location: t.String({ example: '321 Example St, City, Country' }),
})

export const UpdateBookingInputAttendeePhoneLocation20240813Schema = t.Object({
  type: t.String({
    example: 'attendeePhone',
    description: 'only allowed value for type is `attendeePhone`',
  }),
  phone: t.String({ example: '+37120993151' }),
})

export const UpdateBookingInputLinkLocation20240813Schema = t.Object({
  type: t.String({
    example: 'link',
    description:
      'only allowed value for type is `link` - it refers to link defined by the organizer.',
  }),
  link: t.String({ example: 'https://meet.google.com/txi-fein-xyz' }),
})

export const UpdateBookingInputPhoneLocation20240813Schema = t.Object({
  type: t.String({
    example: 'phone',
    description:
      'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
  }),
  phone: t.String({ example: '+37120993151' }),
})

export const UpdateBookingInputIntegrationLocation20240813Schema = t.Object({
  type: t.String({
    example: 'integration',
    description: 'only allowed value for type is `integration`',
  }),
  integration: t.UnionEnum(
    [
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
    ],
    { example: 'cal-video', default: undefined },
  ),
})

export const UpdateBookingLocationInput20240813Schema = t.Object({
  location: t.Optional(
    t.Union(
      [
        UpdateInputAddressLocation20240813Schema,
        UpdateBookingInputAttendeeAddressLocation20240813Schema,
        UpdateBookingInputAttendeeDefinedLocation20240813Schema,
        UpdateBookingInputAttendeePhoneLocation20240813Schema,
        UpdateBookingInputLinkLocation20240813Schema,
        UpdateBookingInputPhoneLocation20240813Schema,
        UpdateBookingInputIntegrationLocation20240813Schema,
      ],
      {
        description:
          'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
      },
    ),
  ),
})

export const UpdateBookingLocationOutput20240813Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Union(
    [
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      t.Array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      t.Array(GetRecurringSeatedBookingOutput20240813Schema),
    ],
    {
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    },
  ),
})

export const ReserveSlotInput20240904Schema = t.Object({
  eventTypeId: t.Number({
    example: 1,
    description: 'The ID of the event type for which slot should be reserved.',
  }),
  slotStart: t.String({
    example: '2024-09-04T09:00:00Z',
    description: 'ISO 8601 datestring in UTC timezone representing available slot.',
  }),
  slotDuration: t.Optional(
    t.Number({
      example: '30',
      description:
        "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
    }),
  ),
  reservationDuration: t.Optional(
    t.Number({
      example: 5,
      description:
        'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
    }),
  ),
})

export const ReserveSlotOutput20240904Schema = t.Object({
  eventTypeId: t.Number({
    example: 1,
    description: 'The ID of the event type for which slot was reserved.',
  }),
  slotStart: t.String({
    example: '2024-09-04T09:00:00Z',
    description: 'ISO 8601 datestring in UTC timezone representing available slot.',
  }),
  slotEnd: t.String({
    example: '2024-09-04T10:00:00Z',
    description: 'ISO 8601 datestring in UTC timezone representing slot end.',
  }),
  slotDuration: t.Number({
    example: '30',
    description:
      "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
  }),
  reservationUid: t.String({
    example: 'e84be5a3-4696-49e3-acc7-b2f3999c3b94',
    description:
      'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
  }),
  reservationDuration: t.Number({
    example: 5,
    description:
      'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
  }),
  reservationUntil: t.String({
    example: '2023-09-04T10:00:00Z',
    description:
      'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
  }),
})

export const ReserveSlotOutputResponse20240904Schema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ReserveSlotOutput20240904Schema,
})

export const GetReservedSlotOutput20240904Schema = t.Recursive((Self) =>
  t.Object({
    status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
    data: t.Union([Self, t.Null()]),
  }),
)

export const CreateWebhookInputDtoSchema = t.Object({
  payloadTemplate: t.Optional(
    t.String({
      example:
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    }),
  ),
  active: t.Boolean(),
  subscriberUrl: t.String(),
  triggers: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    {
      example: [
        'BOOKING_CREATED',
        'BOOKING_RESCHEDULED',
        'BOOKING_CANCELLED',
        'BOOKING_CONFIRMED',
        'BOOKING_REJECTED',
        'BOOKING_COMPLETED',
        'BOOKING_NO_SHOW',
        'BOOKING_REOPENED',
      ],
    },
  ),
  secret: t.Optional(t.String()),
  version: t.Optional(
    t.Literal('2021-10-20', { example: '2021-10-20', description: 'The version of the webhook' }),
  ),
})

export const UserWebhookOutputDtoSchema = t.Object({
  payloadTemplate: t.String({
    example:
      '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
    description:
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
  }),
  triggers: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  userId: t.Number(),
  id: t.Number(),
  subscriberUrl: t.String(),
  active: t.Boolean(),
  secret: t.Optional(t.String()),
})

export const UserWebhookOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: UserWebhookOutputDtoSchema,
})

export const UpdateWebhookInputDtoSchema = t.Object({
  payloadTemplate: t.Optional(
    t.String({
      example:
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    }),
  ),
  active: t.Optional(t.Boolean()),
  subscriberUrl: t.Optional(t.String()),
  triggers: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        example: [
          'BOOKING_CREATED',
          'BOOKING_RESCHEDULED',
          'BOOKING_CANCELLED',
          'BOOKING_CONFIRMED',
          'BOOKING_REJECTED',
          'BOOKING_COMPLETED',
          'BOOKING_NO_SHOW',
          'BOOKING_REOPENED',
        ],
      },
    ),
  ),
  secret: t.Optional(t.String()),
  version: t.Optional(
    t.Literal('2021-10-20', { example: '2021-10-20', description: 'The version of the webhook' }),
  ),
})

export const UserWebhooksOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(UserWebhookOutputDtoSchema),
})

export const EventTypeWebhookOutputDtoSchema = t.Object({
  payloadTemplate: t.String({
    example:
      '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
    description:
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
  }),
  triggers: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  eventTypeId: t.Number(),
  id: t.Number(),
  subscriberUrl: t.String(),
  active: t.Boolean(),
  secret: t.Optional(t.String()),
})

export const EventTypeWebhookOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: EventTypeWebhookOutputDtoSchema,
})

export const EventTypeWebhooksOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(EventTypeWebhookOutputDtoSchema),
})

export const DeleteManyWebhooksOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.String(),
})

export const OAuthClientWebhookOutputDtoSchema = t.Object({
  payloadTemplate: t.String({
    example:
      '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
    description:
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
  }),
  triggers: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  oAuthClientId: t.String(),
  id: t.Number(),
  subscriberUrl: t.String(),
  active: t.Boolean(),
  secret: t.Optional(t.String()),
})

export const OAuthClientWebhookOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: OAuthClientWebhookOutputDtoSchema,
})

export const OAuthClientWebhooksOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(OAuthClientWebhookOutputDtoSchema),
})

export const DestinationCalendarsInputBodyDtoSchema = t.Object({
  integration: t.UnionEnum(['apple_calendar', 'google_calendar', 'office365_calendar'], {
    example: 'apple_calendar',
    description:
      'The calendar service you want to integrate, as returned by the /calendars endpoint',
    default: undefined,
  }),
  externalId: t.String({
    example:
      'https://caldav.icloud.com/26962146906/calendars/1644422A-1945-4438-BBC0-4F0Q23A57R7S/',
    description:
      'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
  }),
  delegationCredentialId: t.Optional(t.String()),
})

export const DestinationCalendarsOutputDtoSchema = t.Object({
  userId: t.Number(),
  integration: t.String(),
  externalId: t.String(),
  credentialId: t.Union([t.Number(), t.Null()]),
})

export const DestinationCalendarsOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: DestinationCalendarsOutputDtoSchema,
})

export const ConferencingAppsOutputDtoSchema = t.Object({
  id: t.Number({ description: 'Id of the conferencing app credentials' }),
  type: t.String({ example: 'google_video', description: 'Type of conferencing app' }),
  userId: t.Number({ description: 'Id of the user associated to the conferencing app' }),
  invalid: t.Optional(
    t.Union([
      t.Boolean({ example: true, description: 'Whether if the connection is working or not.' }),
      t.Null(),
    ]),
  ),
})

export const ConferencingAppOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { default: undefined }),
  data: ConferencingAppsOutputDtoSchema,
})

export const GetConferencingAppsOauthUrlResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
})

export const ConferencingAppsOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { default: undefined }),
  data: t.Array(ConferencingAppsOutputDtoSchema),
})

export const SetDefaultConferencingAppOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
})

export const DefaultConferencingAppsOutputDtoSchema = t.Object({
  appSlug: t.Optional(t.String()),
  appLink: t.Optional(t.String()),
})

export const GetDefaultConferencingAppOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Optional(DefaultConferencingAppsOutputDtoSchema),
})

export const DisconnectConferencingAppOutputResponseDtoSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
})

export const CalendarConnectionItemSchema = t.Object({
  connectionId: t.String({
    example: '123',
    description: 'Stable ID for this calendar connection (use in connection-scoped endpoints)',
  }),
  type: t.UnionEnum(['google', 'office365', 'apple'], {
    example: 'google',
    description: 'Calendar provider type',
    default: undefined,
  }),
  email: t.Optional(
    t.Union([
      t.String({
        example: 'user@gmail.com',
        description: 'Primary email for this connection (null if unavailable)',
      }),
      t.Null(),
    ]),
  ),
})

export const ListConnectionsDataSchema = t.Object({
  connections: t.Array(CalendarConnectionItemSchema),
})

export const ListConnectionsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: ListConnectionsDataSchema,
})

export const CalendarEventVideoLocationSchema = t.Object({
  type: t.Literal('video', {
    description: 'Indicates this is a video conference location',
    default: 'video',
  }),
  url: t.String({ description: 'URL for joining the video conference' }),
  label: t.Optional(
    t.Union([t.String({ description: 'Display name for the video conference' }), t.Null()]),
  ),
  password: t.Optional(
    t.Union([
      t.String({ description: 'Password required to join the video conference' }),
      t.Null(),
    ]),
  ),
  meetingCode: t.Optional(
    t.Union([
      t.String({ description: 'Meeting code or ID required to join the conference' }),
      t.Null(),
    ]),
  ),
  accessCode: t.Optional(
    t.Union([t.String({ description: 'Access code required to join the conference' }), t.Null()]),
  ),
})

export const CalendarEventPhoneLocationSchema = t.Object({
  type: t.Literal('phone', {
    description: 'Indicates this is a phone conference location',
    default: 'phone',
  }),
  url: t.String({ description: 'Phone number or URL for dialing into the conference' }),
  label: t.Optional(
    t.Union([t.String({ description: 'Display name for the phone conference' }), t.Null()]),
  ),
  pin: t.Optional(
    t.Union([t.String({ description: 'PIN number required for the phone conference' }), t.Null()]),
  ),
  password: t.Optional(
    t.Union([t.String({ description: 'Password required for the phone conference' }), t.Null()]),
  ),
  accessCode: t.Optional(
    t.Union([t.String({ description: 'Access code required for the phone conference' }), t.Null()]),
  ),
  regionCode: t.Optional(
    t.Union([t.String({ description: 'Country/region code for the phone number' }), t.Null()]),
  ),
})

export const CalendarEventSipLocationSchema = t.Object({
  type: t.Literal('sip', {
    description: 'Indicates this is a SIP (Session Initiation Protocol) conference location',
    default: 'sip',
  }),
  url: t.String({ description: 'SIP URL for joining the conference' }),
  label: t.Optional(
    t.Union([t.String({ description: 'Display name for the SIP conference' }), t.Null()]),
  ),
  pin: t.Optional(
    t.Union([t.String({ description: 'PIN number required for the SIP conference' }), t.Null()]),
  ),
  password: t.Optional(
    t.Union([t.String({ description: 'Password required for the SIP conference' }), t.Null()]),
  ),
})

export const CalendarEventMoreLocationSchema = t.Object({
  type: t.Literal('more', {
    description: 'Indicates this is an additional conference location type',
    default: 'more',
  }),
  url: t.String({ description: 'URL for accessing this location' }),
  label: t.Optional(
    t.Union([t.String({ description: 'Display name for this location' }), t.Null()]),
  ),
})

export const CalendarEventResponseStatusSchema = t.UnionEnum(
  ['accepted', 'pending', 'declined', 'needsAction'],
  { description: 'Response status of the attendee', default: undefined },
)

export const CalendarEventAttendeeSchema = t.Object({
  email: t.String({ description: 'Email address of the attendee' }),
  name: t.Optional(t.String({ description: 'Display name of the attendee' })),
  responseStatus: t.Optional(CalendarEventResponseStatusSchema),
  self: t.Optional(
    t.Union([
      t.Boolean({ description: 'Indicates if this attendee is the current user' }),
      t.Null(),
    ]),
  ),
  optional: t.Optional(
    t.Union([
      t.Boolean({ description: "Indicates if this attendee's attendance is optional" }),
      t.Null(),
    ]),
  ),
  host: t.Optional(
    t.Union([t.Boolean({ description: 'Indicates if this attendee is the host' }), t.Null()]),
  ),
})

export const CalendarEventStatusSchema = t.UnionEnum(
  ['accepted', 'pending', 'declined', 'cancelled'],
  {
    description: 'Status of the event (accepted, pending, declined, cancelled)',
    default: undefined,
  },
)

export const CalendarEventHostSchema = t.Object({
  email: t.String({ description: 'Email address of the event host' }),
  name: t.Optional(
    t.Union([t.String({ description: 'Display name of the event host' }), t.Null()]),
  ),
  responseStatus: t.Optional(CalendarEventResponseStatusSchema),
})

export const CalendarEventOwnerSchema = t.Object({
  email: t.String({ description: 'Email address of the event host' }),
  name: t.Optional(
    t.Union([t.String({ description: 'Display name of the event host' }), t.Null()]),
  ),
})

export const CalendarSourceSchema = t.UnionEnum(['google', 'office365', 'apple'], {
  description:
    'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
  default: undefined,
})

export const UnifiedCalendarEventOutputSchema = t.Object({
  start: t.Object(
    { time: t.Optional(t.Date()), timeZone: t.Optional(t.String()) },
    { description: 'Start date and time of the calendar event with timezone information' },
  ),
  end: t.Object(
    { time: t.Optional(t.Date()), timeZone: t.Optional(t.String()) },
    { description: 'End date and time of the calendar event with timezone information' },
  ),
  id: t.String({ description: 'Unique identifier of the calendar event' }),
  title: t.String({ description: 'Title of the calendar event' }),
  description: t.Optional(
    t.Union([t.String({ description: 'Detailed description of the calendar event' }), t.Null()]),
  ),
  locations: t.Optional(
    t.Union([
      t.Array(
        t.Union([
          CalendarEventVideoLocationSchema,
          CalendarEventPhoneLocationSchema,
          CalendarEventSipLocationSchema,
          CalendarEventMoreLocationSchema,
        ]),
        { description: 'Conference locations with entry points (video, phone, sip, more)' },
      ),
      t.Null(),
    ]),
  ),
  attendees: t.Optional(
    t.Union([
      t.Array(CalendarEventAttendeeSchema, {
        description: 'List of attendees with their response status',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(CalendarEventStatusSchema),
  hosts: t.Optional(
    t.Union([
      t.Array(CalendarEventHostSchema, {
        description: 'Information about the event hosts (organizers)',
      }),
      t.Null(),
    ]),
  ),
  calendarEventOwner: t.Optional(t.Union([CalendarEventOwnerSchema, t.Null()])),
  source: CalendarSourceSchema,
})

export const ListUnifiedCalendarEventsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(UnifiedCalendarEventOutputSchema),
})

export const CreateEventDateTimeWithZoneSchema = t.Object({
  time: t.Date({ description: 'Start or end time in ISO 8601 format' }),
  timeZone: t.String({ description: 'IANA time zone (e.g. America/New_York)' }),
})

export const CreateEventAttendeeSchema = t.Object({
  email: t.String({ description: 'Email address of the attendee' }),
  name: t.Optional(t.String({ description: 'Display name of the attendee' })),
})

export const CreateUnifiedCalendarEventInputSchema = t.Object({
  title: t.String({ description: 'Title of the calendar event' }),
  start: CreateEventDateTimeWithZoneSchema,
  end: CreateEventDateTimeWithZoneSchema,
  description: t.Optional(
    t.Union([t.String({ description: 'Description of the event' }), t.Null()]),
  ),
  attendees: t.Optional(t.Array(CreateEventAttendeeSchema, { description: 'List of attendees' })),
})

export const GetUnifiedCalendarEventOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: UnifiedCalendarEventOutputSchema,
})

export const UpdateCalendarEventAttendeeSchema = t.Object({
  email: t.Optional(t.String({ description: 'Email address of the attendee' })),
  name: t.Optional(t.String({ description: 'Display name of the attendee' })),
  responseStatus: t.Optional(CalendarEventResponseStatusSchema),
  self: t.Optional(
    t.Union([
      t.Boolean({ description: 'Indicates if this attendee is the current user' }),
      t.Null(),
    ]),
  ),
  optional: t.Optional(
    t.Union([
      t.Boolean({ description: "Indicates if this attendee's attendance is optional" }),
      t.Null(),
    ]),
  ),
  host: t.Optional(
    t.Union([t.Boolean({ description: 'Indicates if this attendee is the host' }), t.Null()]),
  ),
})

export const UpdateUnifiedCalendarEventInputSchema = t.Object({
  start: t.Optional(
    t.Object(
      { time: t.Optional(t.Date()), timeZone: t.Optional(t.String()) },
      { description: 'Start date and time of the calendar event with timezone information' },
    ),
  ),
  end: t.Optional(
    t.Object(
      { time: t.Optional(t.Date()), timeZone: t.Optional(t.String()) },
      { description: 'End date and time of the calendar event with timezone information' },
    ),
  ),
  title: t.Optional(t.String({ description: 'Title of the calendar event' })),
  description: t.Optional(
    t.Union([t.String({ description: 'Detailed description of the calendar event' }), t.Null()]),
  ),
  attendees: t.Optional(
    t.Union([
      t.Array(UpdateCalendarEventAttendeeSchema, {
        description:
          'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(CalendarEventStatusSchema),
})

export const RequestEmailVerificationInputSchema = t.Object({
  email: t.String({ example: 'acme@example.com', description: 'Email to verify.' }),
})

export const RequestEmailVerificationOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
})

export const RequestPhoneVerificationInputSchema = t.Object({
  phone: t.String({ example: '+372 5555 6666', description: 'Phone number to verify.' }),
})

export const RequestPhoneVerificationOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
})

export const VerifyEmailInputSchema = t.Object({
  email: t.String({ example: 'example@acme.com', description: 'Email to verify.' }),
  code: t.String({
    example: '1ABG2C',
    description: 'verification code sent to the email to verify',
  }),
})

export const UserVerifiedEmailOutputDataSchema = t.Object({
  id: t.Number({ example: 789, description: 'The unique identifier for the verified email.' }),
  email: t.String({
    format: 'email',
    example: 'user@example.com',
    description: 'The verified email address.',
  }),
  userId: t.Number({ example: 45, description: 'The ID of the associated user, if applicable.' }),
})

export const UserVerifiedEmailOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: UserVerifiedEmailOutputDataSchema,
})

export const VerifyPhoneInputSchema = t.Object({
  phone: t.String({ example: '+37255556666', description: 'phone number to verify.' }),
  code: t.String({
    example: '1ABG2C',
    description: 'verification code sent to the phone number to verify',
  }),
})

export const UserVerifiedPhoneOutputDataSchema = t.Object({
  id: t.Number({ example: 789, description: 'The unique identifier for the verified email.' }),
  phoneNumber: t.String({ example: '+37255556666', description: 'The verified phone number.' }),
  userId: t.Number({ example: 45, description: 'The ID of the associated user, if applicable.' }),
})

export const UserVerifiedPhoneOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: UserVerifiedPhoneOutputDataSchema,
})

export const UserVerifiedEmailsOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(UserVerifiedEmailOutputDataSchema),
})

export const UserVerifiedPhonesOutputSchema = t.Object({
  status: t.UnionEnum(['success', 'error'], { example: 'success', default: undefined }),
  data: t.Array(UserVerifiedPhoneOutputDataSchema),
})
