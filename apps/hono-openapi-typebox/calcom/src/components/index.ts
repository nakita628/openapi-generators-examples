import { Type, type Static } from 'typebox'

export const OAuth2ClientDtoSchema = Type.Object(
  {
    client_id: Type.String({
      description: 'The OAuth client ID',
      examples: ['clxxxxxxxxxxxxxxxx'],
    }),
    redirect_uris: Type.Array(Type.String(), {
      description: 'The redirect URIs for the OAuth client',
      examples: [['https://example.com/callback']],
    }),
    name: Type.String({ description: 'The name of the OAuth client', examples: ['My App'] }),
    logo: Type.Optional(
      Type.Union([Type.String({ description: 'The logo URL of the OAuth client' }), Type.Null()]),
    ),
    is_trusted: Type.Boolean({
      description: 'Whether the OAuth client is trusted',
      examples: [false],
    }),
    client_type: Type.Union([Type.Literal('CONFIDENTIAL'), Type.Literal('PUBLIC')], {
      description: 'The type of OAuth client (CONFIDENTIAL or PUBLIC)',
      examples: ['CONFIDENTIAL'],
    }),
  },
  { ref: 'OAuth2ClientDto' },
)

export type OAuth2ClientDto = Static<typeof OAuth2ClientDtoSchema>

export const OAuth2ClientResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: OAuth2ClientDtoSchema,
  },
  { ref: 'OAuth2ClientResponseDto' },
)

export type OAuth2ClientResponseDto = Static<typeof OAuth2ClientResponseDtoSchema>

export const OAuth2ExchangeConfidentialInputSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The client identifier', examples: ['my-client-id'] }),
    grant_type: Type.Literal('authorization_code', {
      description: "The grant type — must be 'authorization_code'",
      examples: ['authorization_code'],
    }),
    code: Type.String({
      description: 'The authorization code received from the authorize endpoint',
      examples: ['abc123'],
    }),
    redirect_uri: Type.String({
      description: 'The redirect URI used in the authorization request',
      examples: ['https://example.com/callback'],
    }),
    client_secret: Type.String({ description: 'The client secret for confidential clients' }),
  },
  { ref: 'OAuth2ExchangeConfidentialInput' },
)

export type OAuth2ExchangeConfidentialInput = Static<typeof OAuth2ExchangeConfidentialInputSchema>

export const OAuth2ExchangePublicInputSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The client identifier', examples: ['my-client-id'] }),
    grant_type: Type.Literal('authorization_code', {
      description: "The grant type — must be 'authorization_code'",
      examples: ['authorization_code'],
    }),
    code: Type.String({
      description: 'The authorization code received from the authorize endpoint',
      examples: ['abc123'],
    }),
    redirect_uri: Type.String({
      description: 'The redirect URI used in the authorization request',
      examples: ['https://example.com/callback'],
    }),
    code_verifier: Type.String({
      description: 'PKCE code verifier (required for public clients that used code_challenge)',
    }),
  },
  { ref: 'OAuth2ExchangePublicInput' },
)

export type OAuth2ExchangePublicInput = Static<typeof OAuth2ExchangePublicInputSchema>

export const OAuth2RefreshConfidentialInputSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The client identifier', examples: ['my-client-id'] }),
    grant_type: Type.Literal('refresh_token', {
      description: "The grant type — must be 'refresh_token'",
      examples: ['refresh_token'],
    }),
    refresh_token: Type.String({
      description: 'The refresh token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
    client_secret: Type.String({ description: 'The client secret for confidential clients' }),
  },
  { ref: 'OAuth2RefreshConfidentialInput' },
)

export type OAuth2RefreshConfidentialInput = Static<typeof OAuth2RefreshConfidentialInputSchema>

export const OAuth2RefreshPublicInputSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The client identifier', examples: ['my-client-id'] }),
    grant_type: Type.Literal('refresh_token', {
      description: "The grant type — must be 'refresh_token'",
      examples: ['refresh_token'],
    }),
    refresh_token: Type.String({
      description: 'The refresh token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
  },
  { ref: 'OAuth2RefreshPublicInput' },
)

export type OAuth2RefreshPublicInput = Static<typeof OAuth2RefreshPublicInputSchema>

export const OAuth2TokensDtoSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The access token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
    token_type: Type.String({ description: 'The token type', examples: ['bearer'] }),
    refresh_token: Type.String({
      description: 'The refresh token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
    expires_in: Type.Number({
      description: 'The number of seconds until the access token expires',
      examples: [1800],
    }),
  },
  { ref: 'OAuth2TokensDto' },
)

export type OAuth2TokensDto = Static<typeof OAuth2TokensDtoSchema>

export const ManagedUserOutputSchema = Type.Object(
  {
    id: Type.Number({ examples: [1] }),
    email: Type.String({ examples: ['alice+cluo37fwd0001khkzqqynkpj3@example.com'] }),
    username: Type.Union([Type.String({ examples: ['alice'] }), Type.Null()]),
    name: Type.Union([Type.String({ examples: ['alice'] }), Type.Null()]),
    bio: Type.Union([Type.String({ examples: ['bio'] }), Type.Null()]),
    timeZone: Type.String({ examples: ['America/New_York'] }),
    weekStart: Type.String({ examples: ['Sunday'] }),
    createdDate: Type.String({ examples: ['2024-04-01T00:00:00.000Z'] }),
    timeFormat: Type.Union([Type.Number({ examples: [12] }), Type.Null()]),
    defaultScheduleId: Type.Union([Type.Number({ examples: [null] }), Type.Null()]),
    locale: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    avatarUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: "URL of the user's avatar image",
          examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
  },
  { ref: 'ManagedUserOutput' },
)

export type ManagedUserOutput = Static<typeof ManagedUserOutputSchema>

export const GetManagedUsersOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(ManagedUserOutputSchema),
  },
  { ref: 'GetManagedUsersOutput' },
)

export type GetManagedUsersOutput = Static<typeof GetManagedUsersOutputSchema>

export const CreateManagedUserInputSchema = Type.Object(
  {
    email: Type.String({ examples: ['alice@example.com'] }),
    name: Type.String({
      description: "Managed user's name is used in emails",
      examples: ['Alice Smith'],
    }),
    timeFormat: Type.Optional(
      Type.Union([Type.Literal(12), Type.Literal(24)], {
        description: 'Must be a number 12 or 24',
        examples: [12],
      }),
    ),
    weekStart: Type.Optional(
      Type.Union(
        [
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
          Type.Literal('Sunday'),
        ],
        { examples: ['Monday'] },
      ),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
        examples: ['America/New_York'],
      }),
    ),
    locale: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    avatarUrl: Type.Optional(
      Type.String({
        description: "URL of the user's avatar image",
        examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
      }),
    ),
    bio: Type.Optional(Type.String({ description: 'Bio', examples: ['I am a bio'] })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
          examples: [{ key: 'value' }],
        },
      ),
    ),
  },
  { ref: 'CreateManagedUserInput' },
)

export type CreateManagedUserInput = Static<typeof CreateManagedUserInputSchema>

export const CreateManagedUserDataSchema = Type.Object(
  {
    accessToken: Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
    refreshToken: Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
    user: ManagedUserOutputSchema,
    accessTokenExpiresAt: Type.Number(),
    refreshTokenExpiresAt: Type.Number(),
  },
  { ref: 'CreateManagedUserData' },
)

export type CreateManagedUserData = Static<typeof CreateManagedUserDataSchema>

export const CreateManagedUserOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: CreateManagedUserDataSchema,
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'CreateManagedUserOutput' },
)

export type CreateManagedUserOutput = Static<typeof CreateManagedUserOutputSchema>

export const GetManagedUserOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ManagedUserOutputSchema,
  },
  { ref: 'GetManagedUserOutput' },
)

export type GetManagedUserOutput = Static<typeof GetManagedUserOutputSchema>

export const UpdateManagedUserInputSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    timeFormat: Type.Optional(
      Type.Union([Type.Literal(12), Type.Literal(24)], {
        description: 'Must be 12 or 24',
        examples: [12],
      }),
    ),
    defaultScheduleId: Type.Optional(Type.Number()),
    weekStart: Type.Optional(
      Type.Union(
        [
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
          Type.Literal('Sunday'),
        ],
        { examples: ['Monday'] },
      ),
    ),
    timeZone: Type.Optional(Type.String()),
    locale: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    avatarUrl: Type.Optional(
      Type.String({
        description: "URL of the user's avatar image",
        examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
      }),
    ),
    bio: Type.Optional(Type.String({ description: 'Bio', examples: ['I am a bio'] })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
          examples: [{ key: 'value' }],
        },
      ),
    ),
  },
  { ref: 'UpdateManagedUserInput' },
)

export type UpdateManagedUserInput = Static<typeof UpdateManagedUserInputSchema>

export const KeysDtoSchema = Type.Object(
  {
    accessToken: Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
    refreshToken: Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
    accessTokenExpiresAt: Type.Number(),
    refreshTokenExpiresAt: Type.Number(),
  },
  { ref: 'KeysDto' },
)

export type KeysDto = Static<typeof KeysDtoSchema>

export const KeysResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: KeysDtoSchema,
  },
  { ref: 'KeysResponseDto' },
)

export type KeysResponseDto = Static<typeof KeysResponseDtoSchema>

export const CreateOAuthClientInputSchema = Type.Object(
  {
    logo: Type.Optional(Type.String()),
    name: Type.String(),
    redirectUris: Type.Array(Type.String()),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('EVENT_TYPE_READ'),
        Type.Literal('EVENT_TYPE_WRITE'),
        Type.Literal('BOOKING_READ'),
        Type.Literal('BOOKING_WRITE'),
        Type.Literal('SCHEDULE_READ'),
        Type.Literal('SCHEDULE_WRITE'),
        Type.Literal('APPS_READ'),
        Type.Literal('APPS_WRITE'),
        Type.Literal('PROFILE_READ'),
        Type.Literal('PROFILE_WRITE'),
        Type.Literal('*'),
      ]),
      {
        description:
          'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]. Use ["*"] to grant all permissions.',
      },
    ),
    bookingRedirectUri: Type.Optional(Type.String()),
    bookingCancelRedirectUri: Type.Optional(Type.String()),
    bookingRescheduleRedirectUri: Type.Optional(Type.String()),
    areEmailsEnabled: Type.Optional(Type.Boolean()),
    areDefaultEventTypesEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
        default: false,
      }),
    ),
    areCalendarEventsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
        default: true,
      }),
    ),
  },
  { ref: 'CreateOAuthClientInput' },
)

export type CreateOAuthClientInput = Static<typeof CreateOAuthClientInputSchema>

export const CreateOAuthClientOutputSchema = Type.Object(
  {
    clientId: Type.String({ examples: ['clsx38nbl0001vkhlwin9fmt0'] }),
    clientSecret: Type.String({
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi'],
    }),
  },
  { ref: 'CreateOAuthClientOutput' },
)

export type CreateOAuthClientOutput = Static<typeof CreateOAuthClientOutputSchema>

export const CreateOAuthClientResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: CreateOAuthClientOutputSchema,
  },
  { ref: 'CreateOAuthClientResponseDto' },
)

export type CreateOAuthClientResponseDto = Static<typeof CreateOAuthClientResponseDtoSchema>

export const PlatformOAuthClientDtoSchema = Type.Object(
  {
    id: Type.String({ examples: ['clsx38nbl0001vkhlwin9fmt0'] }),
    name: Type.String({ examples: ['MyClient'] }),
    secret: Type.String({ examples: ['secretValue'] }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('EVENT_TYPE_READ'),
        Type.Literal('EVENT_TYPE_WRITE'),
        Type.Literal('BOOKING_READ'),
        Type.Literal('BOOKING_WRITE'),
        Type.Literal('SCHEDULE_READ'),
        Type.Literal('SCHEDULE_WRITE'),
        Type.Literal('APPS_READ'),
        Type.Literal('APPS_WRITE'),
        Type.Literal('PROFILE_READ'),
        Type.Literal('PROFILE_WRITE'),
      ]),
      {
        description: 'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]',
        examples: [['BOOKING_READ', 'BOOKING_WRITE']],
      },
    ),
    logo: Type.Optional(Type.Object({}, { examples: ['https://example.com/logo.png'] })),
    redirectUris: Type.Array(Type.String(), { examples: [['https://example.com/callback']] }),
    organizationId: Type.Number({ examples: [1] }),
    createdAt: Type.String({ format: 'date-time', examples: ['2024-03-23T08:33:21.851Z'] }),
    areEmailsEnabled: Type.Boolean({ examples: [true] }),
    areDefaultEventTypesEnabled: Type.Boolean({
      description:
        'If enabled, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Leave this disabled if you want to create a managed user and then manually create event types for the user.',
      examples: [true],
    }),
    areCalendarEventsEnabled: Type.Boolean({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
      examples: [true],
    }),
    bookingRedirectUri: Type.Optional(
      Type.String({ examples: ['https://example.com/booking-redirect'] }),
    ),
    bookingCancelRedirectUri: Type.Optional(
      Type.String({ examples: ['https://example.com/booking-cancel'] }),
    ),
    bookingRescheduleRedirectUri: Type.Optional(
      Type.String({ examples: ['https://example.com/booking-reschedule'] }),
    ),
  },
  { ref: 'PlatformOAuthClientDto' },
)

export type PlatformOAuthClientDto = Static<typeof PlatformOAuthClientDtoSchema>

export const GetOAuthClientsResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(PlatformOAuthClientDtoSchema),
  },
  { ref: 'GetOAuthClientsResponseDto' },
)

export type GetOAuthClientsResponseDto = Static<typeof GetOAuthClientsResponseDtoSchema>

export const GetOAuthClientResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: PlatformOAuthClientDtoSchema,
  },
  { ref: 'GetOAuthClientResponseDto' },
)

export type GetOAuthClientResponseDto = Static<typeof GetOAuthClientResponseDtoSchema>

export const UpdateOAuthClientInputSchema = Type.Object(
  {
    logo: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    redirectUris: Type.Optional(Type.Array(Type.String())),
    bookingRedirectUri: Type.Optional(Type.String()),
    bookingCancelRedirectUri: Type.Optional(Type.String()),
    bookingRescheduleRedirectUri: Type.Optional(Type.String()),
    areEmailsEnabled: Type.Optional(Type.Boolean()),
    areDefaultEventTypesEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
      }),
    ),
    areCalendarEventsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
      }),
    ),
  },
  { ref: 'UpdateOAuthClientInput' },
)

export type UpdateOAuthClientInput = Static<typeof UpdateOAuthClientInputSchema>

export const RefreshTokenInputSchema = Type.Object(
  { refreshToken: Type.String({ description: "Managed user's refresh token." }) },
  { ref: 'RefreshTokenInput' },
)

export type RefreshTokenInput = Static<typeof RefreshTokenInputSchema>

export const RefreshApiKeyInputSchema = Type.Object(
  {
    apiKeyDaysValid: Type.Optional(
      Type.Number({
        minimum: 1,
        description:
          'For how many days is managed organization api key valid. Defaults to 30 days.',
        examples: [60],
        default: 30,
      }),
    ),
    apiKeyNeverExpires: Type.Optional(
      Type.Boolean({
        description: 'If true, organization api key never expires.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RefreshApiKeyInput' },
)

export type RefreshApiKeyInput = Static<typeof RefreshApiKeyInputSchema>

export const ApiKeyOutputSchema = Type.Object({ apiKey: Type.String() }, { ref: 'ApiKeyOutput' })

export type ApiKeyOutput = Static<typeof ApiKeyOutputSchema>

export const RefreshApiKeyOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ApiKeyOutputSchema,
  },
  { ref: 'RefreshApiKeyOutput' },
)

export type RefreshApiKeyOutput = Static<typeof RefreshApiKeyOutputSchema>

export const BookerLayouts20240614Schema = Type.Object(
  {
    defaultLayout: Type.Union([
      Type.Literal('month'),
      Type.Literal('week'),
      Type.Literal('column'),
    ]),
    enabledLayouts: Type.Array(
      Type.Union([Type.Literal('month'), Type.Literal('week'), Type.Literal('column')]),
      { description: 'Array of valid layouts - month, week or column' },
    ),
  },
  { ref: 'BookerLayouts_2024_06_14' },
)

export type BookerLayouts20240614 = Static<typeof BookerLayouts20240614Schema>

export const EventTypeColor20240614Schema = Type.Object(
  {
    lightThemeHex: Type.String({
      description: 'Color used for event types in light theme',
      examples: ['#292929'],
    }),
    darkThemeHex: Type.String({
      description: 'Color used for event types in dark theme',
      examples: ['#fafafa'],
    }),
  },
  { ref: 'EventTypeColor_2024_06_14' },
)

export type EventTypeColor20240614 = Static<typeof EventTypeColor20240614Schema>

export const DestinationCalendar20240614Schema = Type.Object(
  {
    integration: Type.String({
      description:
        'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
    }),
    externalId: Type.String({
      description:
        'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
    }),
  },
  { ref: 'DestinationCalendar_2024_06_14' },
)

export type DestinationCalendar20240614 = Static<typeof DestinationCalendar20240614Schema>

export const InputAddressLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `address`',
      examples: ['address'],
    }),
    address: Type.String({ examples: ['123 Example St, City, Country'] }),
    public: Type.Boolean(),
  },
  { ref: 'InputAddressLocation_2024_06_14' },
)

export type InputAddressLocation20240614 = Static<typeof InputAddressLocation20240614Schema>

export const InputLinkLocation20240614Schema = Type.Object(
  {
    type: Type.String({ description: 'only allowed value for type is `link`', examples: ['link'] }),
    link: Type.String({ examples: ['https://customvideo.com/join/123456'] }),
    public: Type.Boolean(),
  },
  { ref: 'InputLinkLocation_2024_06_14' },
)

export type InputLinkLocation20240614 = Static<typeof InputLinkLocation20240614Schema>

export const InputIntegrationLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `integration`',
      examples: ['integration'],
    }),
    integration: Type.Union(
      [
        Type.Literal('cal-video'),
        Type.Literal('google-meet'),
        Type.Literal('zoom'),
        Type.Literal('whereby-video'),
        Type.Literal('whatsapp-video'),
        Type.Literal('webex-video'),
        Type.Literal('telegram-video'),
        Type.Literal('tandem'),
        Type.Literal('sylaps-video'),
        Type.Literal('skype-video'),
        Type.Literal('sirius-video'),
        Type.Literal('signal-video'),
        Type.Literal('shimmer-video'),
        Type.Literal('salesroom-video'),
        Type.Literal('roam-video'),
        Type.Literal('riverside-video'),
        Type.Literal('ping-video'),
        Type.Literal('office365-video'),
        Type.Literal('mirotalk-video'),
        Type.Literal('jitsi'),
        Type.Literal('jelly-video'),
        Type.Literal('jelly-conferencing'),
        Type.Literal('huddle'),
        Type.Literal('facetime-video'),
        Type.Literal('element-call-video'),
        Type.Literal('eightxeight-video'),
        Type.Literal('discord-video'),
        Type.Literal('demodesk-video'),
        Type.Literal('campfire-video'),
      ],
      { examples: ['cal-video'] },
    ),
  },
  { ref: 'InputIntegrationLocation_2024_06_14' },
)

export type InputIntegrationLocation20240614 = Static<typeof InputIntegrationLocation20240614Schema>

export const InputPhoneLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `phone`',
      examples: ['phone'],
    }),
    phone: Type.String({ examples: ['+37120993151'] }),
    public: Type.Boolean(),
  },
  { ref: 'InputPhoneLocation_2024_06_14' },
)

export type InputPhoneLocation20240614 = Static<typeof InputPhoneLocation20240614Schema>

export const PhoneFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `phone`',
      examples: ['phone'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
      examples: ['some-slug'],
    }),
    label: Type.String(),
    required: Type.Boolean(),
    placeholder: Type.String(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'PhoneFieldInput_2024_06_14' },
)

export type PhoneFieldInput20240614 = Static<typeof PhoneFieldInput20240614Schema>

export const AddressFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `address`',
      examples: ['address'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter your address'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., 1234 Main St'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'AddressFieldInput_2024_06_14' },
)

export type AddressFieldInput20240614 = Static<typeof AddressFieldInput20240614Schema>

export const TextFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({ description: 'only allowed value for type is `text`', examples: ['text'] }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter your text'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., Enter text here'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'TextFieldInput_2024_06_14' },
)

export type TextFieldInput20240614 = Static<typeof TextFieldInput20240614Schema>

export const NumberFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `number`',
      examples: ['number'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter a number'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., 100'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'NumberFieldInput_2024_06_14' },
)

export type NumberFieldInput20240614 = Static<typeof NumberFieldInput20240614Schema>

export const TextAreaFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `textarea`',
      examples: ['textarea'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter detailed information'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., Detailed description here...'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'TextAreaFieldInput_2024_06_14' },
)

export type TextAreaFieldInput20240614 = Static<typeof TextAreaFieldInput20240614Schema>

export const SelectFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `select`',
      examples: ['select'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please select an option'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['Select...'] }),
    options: Type.Array(Type.String(), { examples: [['Option 1', 'Option 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'SelectFieldInput_2024_06_14' },
)

export type SelectFieldInput20240614 = Static<typeof SelectFieldInput20240614Schema>

export const MultiSelectFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `multiselect`',
      examples: ['multiselect'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please select multiple options'] }),
    required: Type.Boolean(),
    options: Type.Array(Type.String(), { examples: [['Option 1', 'Option 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'MultiSelectFieldInput_2024_06_14' },
)

export type MultiSelectFieldInput20240614 = Static<typeof MultiSelectFieldInput20240614Schema>

export const MultiEmailFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `multiemail`',
      examples: ['multiemail'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter multiple emails'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., example@example.com'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'MultiEmailFieldInput_2024_06_14' },
)

export type MultiEmailFieldInput20240614 = Static<typeof MultiEmailFieldInput20240614Schema>

export const CheckboxGroupFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `checkbox`',
      examples: ['checkbox'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Select all that apply'] }),
    required: Type.Boolean(),
    options: Type.Array(Type.String(), { examples: [['Checkbox 1', 'Checkbox 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'CheckboxGroupFieldInput_2024_06_14' },
)

export type CheckboxGroupFieldInput20240614 = Static<typeof CheckboxGroupFieldInput20240614Schema>

export const RadioGroupFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `radio`',
      examples: ['radio'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Select one option'] }),
    required: Type.Boolean(),
    options: Type.Array(Type.String(), { examples: [['Radio 1', 'Radio 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'RadioGroupFieldInput_2024_06_14' },
)

export type RadioGroupFieldInput20240614 = Static<typeof RadioGroupFieldInput20240614Schema>

export const BooleanFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `boolean`',
      examples: ['boolean'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Agree to terms?'] }),
    required: Type.Boolean(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'BooleanFieldInput_2024_06_14' },
)

export type BooleanFieldInput20240614 = Static<typeof BooleanFieldInput20240614Schema>

export const UrlFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({ description: 'only allowed value for type is `url`', examples: ['url'] }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter your text'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., Enter url here'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  },
  { ref: 'UrlFieldInput_2024_06_14' },
)

export type UrlFieldInput20240614 = Static<typeof UrlFieldInput20240614Schema>

export const BusinessDaysWindow20240614Schema = Type.Object(
  {
    type: Type.Union(
      [Type.Literal('businessDays'), Type.Literal('calendarDays'), Type.Literal('range')],
      {
        description:
          'Whether the window should be business days, calendar days or a range of dates',
      },
    ),
    value: Type.Number({
      description: 'How many business day into the future can this event be booked',
      examples: [5],
    }),
    rolling: Type.Optional(
      Type.Boolean({
        description:
          "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
        examples: [true],
      }),
    ),
  },
  { ref: 'BusinessDaysWindow_2024_06_14' },
)

export type BusinessDaysWindow20240614 = Static<typeof BusinessDaysWindow20240614Schema>

export const CalendarDaysWindow20240614Schema = Type.Object(
  {
    type: Type.Union(
      [Type.Literal('businessDays'), Type.Literal('calendarDays'), Type.Literal('range')],
      {
        description:
          'Whether the window should be business days, calendar days or a range of dates',
      },
    ),
    value: Type.Number({
      description: 'How many calendar days into the future can this event be booked',
      examples: [5],
    }),
    rolling: Type.Optional(
      Type.Boolean({
        description:
          "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
        examples: [true],
      }),
    ),
  },
  { ref: 'CalendarDaysWindow_2024_06_14' },
)

export type CalendarDaysWindow20240614 = Static<typeof CalendarDaysWindow20240614Schema>

export const RangeWindow20240614Schema = Type.Object(
  {
    type: Type.Union(
      [Type.Literal('businessDays'), Type.Literal('calendarDays'), Type.Literal('range')],
      {
        description:
          'Whether the window should be business days, calendar days or a range of dates',
      },
    ),
    value: Type.Array(Type.String(), {
      description: 'Date range for when this event can be booked.',
      examples: [['2030-09-05', '2030-09-09']],
    }),
  },
  { ref: 'RangeWindow_2024_06_14' },
)

export type RangeWindow20240614 = Static<typeof RangeWindow20240614Schema>

export const BaseBookingLimitsCount20240614Schema = Type.Object(
  {
    day: Type.Optional(
      Type.Number({ description: 'The number of bookings per day', examples: [1] }),
    ),
    week: Type.Optional(
      Type.Number({ description: 'The number of bookings per week', examples: [2] }),
    ),
    month: Type.Optional(
      Type.Number({ description: 'The number of bookings per month', examples: [3] }),
    ),
    year: Type.Optional(
      Type.Number({ description: 'The number of bookings per year', examples: [4] }),
    ),
    disabled: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'BaseBookingLimitsCount_2024_06_14' },
)

export type BaseBookingLimitsCount20240614 = Static<typeof BaseBookingLimitsCount20240614Schema>

export const BookerActiveBookingsLimit20240614Schema = Type.Object(
  {
    maximumActiveBookings: Type.Optional(
      Type.Number({
        description: 'The maximum number of active bookings a booker can have for this event type.',
        examples: [3],
      }),
    ),
    offerReschedule: Type.Optional(
      Type.Boolean({
        description:
          'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
      }),
    ),
  },
  { ref: 'BookerActiveBookingsLimit_2024_06_14' },
)

export type BookerActiveBookingsLimit20240614 = Static<
  typeof BookerActiveBookingsLimit20240614Schema
>

export const Disabled20240614Schema = Type.Object(
  {
    disabled: Type.Boolean({
      description:
        'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
      examples: [true],
    }),
  },
  { ref: 'Disabled_2024_06_14' },
)

export type Disabled20240614 = Static<typeof Disabled20240614Schema>

export const BaseBookingLimitsDuration20240614Schema = Type.Object(
  {
    day: Type.Optional(
      Type.Number({
        description: 'The duration of bookings per day (must be a multiple of 15)',
        examples: [60],
      }),
    ),
    week: Type.Optional(
      Type.Number({
        description: 'The duration of bookings per week (must be a multiple of 15)',
        examples: [120],
      }),
    ),
    month: Type.Optional(
      Type.Number({
        description: 'The duration of bookings per month (must be a multiple of 15)',
        examples: [180],
      }),
    ),
    year: Type.Optional(
      Type.Number({
        description: 'The duration of bookings per year (must be a multiple of 15)',
        examples: [240],
      }),
    ),
  },
  { ref: 'BaseBookingLimitsDuration_2024_06_14' },
)

export type BaseBookingLimitsDuration20240614 = Static<
  typeof BaseBookingLimitsDuration20240614Schema
>

export const Recurrence20240614Schema = Type.Object(
  {
    interval: Type.Number({
      description: 'Repeats every {count} week | month | year',
      examples: [10],
    }),
    occurrences: Type.Number({
      description: 'Repeats for a maximum of {count} events',
      examples: [10],
    }),
    frequency: Type.Union([
      Type.Literal('yearly'),
      Type.Literal('monthly'),
      Type.Literal('weekly'),
    ]),
  },
  { ref: 'Recurrence_2024_06_14' },
)

export type Recurrence20240614 = Static<typeof Recurrence20240614Schema>

export const NoticeThreshold20240614Schema = Type.Object(
  {
    unit: Type.String({
      description: 'The unit of time for the notice threshold (e.g., minutes, hours)',
      examples: ['minutes'],
    }),
    count: Type.Number({ description: 'The time value for the notice threshold', examples: [30] }),
  },
  { ref: 'NoticeThreshold_2024_06_14' },
)

export type NoticeThreshold20240614 = Static<typeof NoticeThreshold20240614Schema>

export const BaseConfirmationPolicy20240614Schema = Type.Object(
  {
    type: Type.Union([Type.Literal('always'), Type.Literal('time')], {
      description: 'The policy that determines when confirmation is required',
      examples: ['always'],
    }),
    noticeThreshold: Type.Optional(NoticeThreshold20240614Schema),
    blockUnconfirmedBookingsInBooker: Type.Boolean({
      description: 'Unconfirmed bookings still block calendar slots.',
    }),
  },
  { ref: 'BaseConfirmationPolicy_2024_06_14' },
)

export type BaseConfirmationPolicy20240614 = Static<typeof BaseConfirmationPolicy20240614Schema>

export const Seats20240614Schema = Type.Object(
  {
    seatsPerTimeSlot: Type.Number({
      description: 'Number of seats available per time slot',
      examples: [4],
    }),
    showAttendeeInfo: Type.Boolean({
      description: 'Show attendee information to other guests',
      examples: [true],
    }),
    showAvailabilityCount: Type.Boolean({
      description: 'Display the count of available seats',
      examples: [true],
    }),
  },
  { ref: 'Seats_2024_06_14' },
)

export type Seats20240614 = Static<typeof Seats20240614Schema>

export const InputAttendeeAddressLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeeAddress`',
      examples: ['attendeeAddress'],
    }),
  },
  { ref: 'InputAttendeeAddressLocation_2024_06_14' },
)

export type InputAttendeeAddressLocation20240614 = Static<
  typeof InputAttendeeAddressLocation20240614Schema
>

export const InputAttendeePhoneLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeePhone`',
      examples: ['attendeePhone'],
    }),
  },
  { ref: 'InputAttendeePhoneLocation_2024_06_14' },
)

export type InputAttendeePhoneLocation20240614 = Static<
  typeof InputAttendeePhoneLocation20240614Schema
>

export const InputAttendeeDefinedLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeeDefined`',
      examples: ['attendeeDefined'],
    }),
  },
  { ref: 'InputAttendeeDefinedLocation_2024_06_14' },
)

export type InputAttendeeDefinedLocation20240614 = Static<
  typeof InputAttendeeDefinedLocation20240614Schema
>

export const NameDefaultFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
      examples: ['name'],
    }),
    label: Type.String(),
    placeholder: Type.String(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
      }),
    ),
  },
  { ref: 'NameDefaultFieldInput_2024_06_14' },
)

export type NameDefaultFieldInput20240614 = Static<typeof NameDefaultFieldInput20240614Schema>

export const EmailDefaultFieldInput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `email`',
      examples: ['email'],
    }),
    label: Type.String(),
    required: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
        },
      ),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          'Can be set to true only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
      }),
    ),
    placeholder: Type.String(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
  },
  { ref: 'EmailDefaultFieldInput_2024_06_14' },
)

export type EmailDefaultFieldInput20240614 = Static<typeof EmailDefaultFieldInput20240614Schema>

export const TitleDefaultFieldInput20240614Schema = Type.Object(
  {
    slug: Type.String({
      description: 'only allowed value for type is `title`',
      examples: ['title'],
    }),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=journey`,      the title field will be prefilled with this value and disabled. In case of Booker atom need to pass 'title' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{title: 'very important meeting'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
  },
  { ref: 'TitleDefaultFieldInput_2024_06_14' },
)

export type TitleDefaultFieldInput20240614 = Static<typeof TitleDefaultFieldInput20240614Schema>

export const LocationDefaultFieldInput20240614Schema = Type.Object(
  {
    slug: Type.String({
      description:
        'only allowed value for type is `location`. This booking field is displayed only when event type has 2 or more locations in order to allow person doing the booking pick the location.',
      examples: ['location'],
    }),
    label: Type.Optional(Type.String()),
  },
  { ref: 'LocationDefaultFieldInput_2024_06_14' },
)

export type LocationDefaultFieldInput20240614 = Static<
  typeof LocationDefaultFieldInput20240614Schema
>

export const NotesDefaultFieldInput20240614Schema = Type.Object(
  {
    slug: Type.String({
      description: 'only allowed value for type is `notes`',
      examples: ['notes'],
    }),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=journey`,      the notes field will be prefilled with this value and disabled. In case of Booker atom need to pass 'notes' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{notes: 'bring notebook and paper'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
  },
  { ref: 'NotesDefaultFieldInput_2024_06_14' },
)

export type NotesDefaultFieldInput20240614 = Static<typeof NotesDefaultFieldInput20240614Schema>

export const GuestsDefaultFieldInput20240614Schema = Type.Object(
  {
    slug: Type.String({
      description: 'only allowed value for type is `guests`',
      examples: ['guests'],
    }),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=bob@cal.com`,      the guests field will be prefilled with this value and disabled. In case of Booker atom need to pass 'guests' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{guests: ['bob@gmail.com', 'alice@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
  },
  { ref: 'GuestsDefaultFieldInput_2024_06_14' },
)

export type GuestsDefaultFieldInput20240614 = Static<typeof GuestsDefaultFieldInput20240614Schema>

export const RescheduleReasonDefaultFieldInput20240614Schema = Type.Object(
  {
    slug: Type.String({
      description: 'only allowed value for type is `rescheduleReason`',
      examples: ['rescheduleReason'],
    }),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=travel`,      the rescheduleReason field will be prefilled with this value and disabled. In case of Booker atom need to pass 'rescheduleReason' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{rescheduleReason: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
  },
  { ref: 'RescheduleReasonDefaultFieldInput_2024_06_14' },
)

export type RescheduleReasonDefaultFieldInput20240614 = Static<
  typeof RescheduleReasonDefaultFieldInput20240614Schema
>

export const InputOrganizersDefaultApp20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `organizersDefaultApp`',
      examples: ['organizersDefaultApp'],
    }),
  },
  { ref: 'InputOrganizersDefaultApp_2024_06_14' },
)

export type InputOrganizersDefaultApp20240614 = Static<
  typeof InputOrganizersDefaultApp20240614Schema
>

export const EmailSettings20240614Schema = Type.Object(
  {
    disableEmailsToAttendees: Type.Optional(
      Type.Boolean({
        description:
          'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
      }),
    ),
    disableEmailsToHosts: Type.Optional(
      Type.Boolean({
        description:
          'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
      }),
    ),
  },
  { ref: 'EmailSettings_2024_06_14' },
)

export type EmailSettings20240614 = Static<typeof EmailSettings20240614Schema>

export const DisableRescheduling20240614Schema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, rescheduling is always disabled for this event type.',
        examples: [true],
      }),
    ),
    minutesBefore: Type.Optional(
      Type.Number({
        description:
          'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
        examples: [60],
      }),
    ),
  },
  { ref: 'DisableRescheduling_2024_06_14' },
)

export type DisableRescheduling20240614 = Static<typeof DisableRescheduling20240614Schema>

export const DisableCancelling20240614Schema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, cancelling is always disabled for this event type.',
        examples: [true],
      }),
    ),
  },
  { ref: 'DisableCancelling_2024_06_14' },
)

export type DisableCancelling20240614 = Static<typeof DisableCancelling20240614Schema>

export const CalVideoSettingsSchema = Type.Object(
  {
    disableRecordingForOrganizer: Type.Optional(
      Type.Boolean({
        description: 'If true, the organizer will not be able to record the meeting',
        default: false,
      }),
    ),
    disableRecordingForGuests: Type.Optional(
      Type.Boolean({
        description: 'If true, the guests will not be able to record the meeting',
        default: false,
      }),
    ),
    redirectUrlOnExit: Type.Optional(
      Type.Object(
        {},
        { description: 'URL to which participants are redirected when they exit the call' },
      ),
    ),
    enableAutomaticRecordingForOrganizer: Type.Optional(
      Type.Boolean({
        description:
          'If true, enables the automatic recording for the event when organizer joins the call',
        default: false,
      }),
    ),
    enableAutomaticTranscription: Type.Optional(
      Type.Boolean({
        description:
          'If true, enables the automatic transcription for the event whenever someone joins the call',
        default: false,
      }),
    ),
    disableTranscriptionForGuests: Type.Optional(
      Type.Boolean({
        description: 'If true, the guests will not be able to receive transcription of the meeting',
        default: false,
      }),
    ),
    disableTranscriptionForOrganizer: Type.Optional(
      Type.Boolean({
        description:
          'If true, the organizer will not be able to receive transcription of the meeting',
        default: false,
      }),
    ),
    sendTranscriptionEmails: Type.Optional(
      Type.Boolean({
        description: 'Send emails with the transcription of the Cal Video after the meeting ends.',
        default: true,
      }),
    ),
  },
  { ref: 'CalVideoSettings' },
)

export type CalVideoSettings = Static<typeof CalVideoSettingsSchema>

export const CreateEventTypeInput20240614Schema = Type.Object(
  {
    lengthInMinutes: Type.Number({ examples: [60] }),
    lengthInMinutesOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
        examples: [[15, 30, 60]],
      }),
    ),
    title: Type.String({ examples: ['Learn the secrets of masterchief!'] }),
    slug: Type.String({ examples: ['learn-the-secrets-of-masterchief'] }),
    description: Type.Optional(
      Type.String({
        examples: ['Discover the culinary wonders of the Argentina by making the best flan ever!'],
      }),
    ),
    bookingFields: Type.Optional(
      Type.Array(
        Type.Union([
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
    disableGuests: Type.Optional(
      Type.Boolean({
        description: "If true, person booking this event can't add guests via their emails.",
      }),
    ),
    slotInterval: Type.Optional(
      Type.Number({
        description:
          'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
      }),
    ),
    minimumBookingNotice: Type.Optional(
      Type.Number({
        description: 'Minimum number of minutes before the event that a booking can be made.',
      }),
    ),
    beforeEventBuffer: Type.Optional(
      Type.Number({
        description:
          'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
      }),
    ),
    afterEventBuffer: Type.Optional(
      Type.Number({
        description:
          'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
      }),
    ),
    scheduleId: Type.Optional(
      Type.Number({
        description:
          "If you want that this event has different schedule than user's default one you can specify it here.",
      }),
    ),
    bookingLimitsCount: Type.Optional(
      Type.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema], {
        description: 'Limit how many times this event can be booked',
      }),
    ),
    bookerActiveBookingsLimit: Type.Optional(
      Type.Union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema], {
        description: 'Limit the number of active bookings a booker can make for this event type.',
      }),
    ),
    onlyShowFirstAvailableSlot: Type.Optional(
      Type.Boolean({
        description:
          'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
      }),
    ),
    bookingLimitsDuration: Type.Optional(
      Type.Union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema], {
        description: 'Limit total amount of time that this event can be booked',
      }),
    ),
    bookingWindow: Type.Optional(
      Type.Union(
        [
          BusinessDaysWindow20240614Schema,
          CalendarDaysWindow20240614Schema,
          RangeWindow20240614Schema,
          Disabled20240614Schema,
        ],
        { description: 'Limit how far in the future this event can be booked' },
      ),
    ),
    offsetStart: Type.Optional(
      Type.Number({
        description: 'Offset timeslots shown to bookers by a specified number of minutes',
      }),
    ),
    bookerLayouts: Type.Optional(BookerLayouts20240614Schema),
    confirmationPolicy: Type.Optional(
      Type.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema], {
        description:
          'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Union([Recurrence20240614Schema, Disabled20240614Schema], {
        description: 'Create a recurring event type.',
      }),
    ),
    requiresBookerEmailVerification: Type.Optional(Type.Boolean()),
    hideCalendarNotes: Type.Optional(Type.Boolean()),
    lockTimeZoneToggleOnBookingPage: Type.Optional(Type.Boolean()),
    color: Type.Optional(EventTypeColor20240614Schema),
    seats: Type.Optional(
      Type.Union([Seats20240614Schema, Disabled20240614Schema], {
        description: 'Create an event type with multiple seats.',
      }),
    ),
    customName: Type.Optional(
      Type.String({
        description:
          'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
        examples: ['{Event type title} between {Organiser} and {Scheduler}'],
      }),
    ),
    destinationCalendar: Type.Optional(DestinationCalendar20240614Schema),
    useDestinationCalendarEmail: Type.Optional(Type.Boolean()),
    hideCalendarEventDetails: Type.Optional(Type.Boolean()),
    successRedirectUrl: Type.Optional(
      Type.String({
        description:
          'A valid URL where the booker will redirect to, once the booking is completed successfully',
        examples: ['https://masterchief.com/argentina/flan/video/9129412'],
      }),
    ),
    hideOrganizerEmail: Type.Optional(
      Type.Boolean({
        description:
          "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      }),
    ),
    calVideoSettings: Type.Optional(CalVideoSettingsSchema),
    hidden: Type.Optional(Type.Boolean()),
    bookingRequiresAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
        default: false,
      }),
    ),
    disableCancelling: Type.Optional(DisableCancelling20240614Schema),
    disableRescheduling: Type.Optional(DisableRescheduling20240614Schema),
    interfaceLanguage: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('en'),
          Type.Literal('ar'),
          Type.Literal('az'),
          Type.Literal('bg'),
          Type.Literal('bn'),
          Type.Literal('ca'),
          Type.Literal('cs'),
          Type.Literal('da'),
          Type.Literal('de'),
          Type.Literal('el'),
          Type.Literal('es'),
          Type.Literal('es-419'),
          Type.Literal('eu'),
          Type.Literal('et'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('he'),
          Type.Literal('hu'),
          Type.Literal('it'),
          Type.Literal('ja'),
          Type.Literal('km'),
          Type.Literal('ko'),
          Type.Literal('nl'),
          Type.Literal('no'),
          Type.Literal('pl'),
          Type.Literal('pt-BR'),
          Type.Literal('pt'),
          Type.Literal('ro'),
          Type.Literal('ru'),
          Type.Literal('sk-SK'),
          Type.Literal('sr'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('uk'),
          Type.Literal('vi'),
          Type.Literal('zh-CN'),
          Type.Literal('zh-TW'),
        ],
        {
          description:
            "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
        },
      ),
    ),
    allowReschedulingPastBookings: Type.Optional(
      Type.Boolean({
        description: 'Enabling this option allows for past events to be rescheduled.',
        default: false,
      }),
    ),
    allowReschedulingCancelledBookings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
        default: false,
      }),
    ),
    showOptimizedSlots: Type.Optional(
      Type.Boolean({ description: 'Arrange time slots to optimize availability.', default: false }),
    ),
    locations: Type.Optional(
      Type.Array(
        Type.Union([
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
  },
  { ref: 'CreateEventTypeInput_2024_06_14' },
)

export type CreateEventTypeInput20240614 = Static<typeof CreateEventTypeInput20240614Schema>

export const OutputAddressLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `address`',
      examples: ['address'],
    }),
    address: Type.String({ examples: ['123 Example St, City, Country'] }),
    public: Type.Boolean(),
  },
  { ref: 'OutputAddressLocation_2024_06_14' },
)

export type OutputAddressLocation20240614 = Static<typeof OutputAddressLocation20240614Schema>

export const OutputLinkLocation20240614Schema = Type.Object(
  {
    type: Type.String({ description: 'only allowed value for type is `link`', examples: ['link'] }),
    link: Type.String({ examples: ['https://customvideo.com/join/123456'] }),
    public: Type.Boolean(),
  },
  { ref: 'OutputLinkLocation_2024_06_14' },
)

export type OutputLinkLocation20240614 = Static<typeof OutputLinkLocation20240614Schema>

export const OutputIntegrationLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'Only allowed value for type is `integration`',
      examples: ['integration'],
    }),
    integration: Type.Union(
      [
        Type.Literal('cal-video'),
        Type.Literal('google-meet'),
        Type.Literal('zoom'),
        Type.Literal('whereby-video'),
        Type.Literal('whatsapp-video'),
        Type.Literal('webex-video'),
        Type.Literal('telegram-video'),
        Type.Literal('tandem'),
        Type.Literal('sylaps-video'),
        Type.Literal('skype-video'),
        Type.Literal('sirius-video'),
        Type.Literal('signal-video'),
        Type.Literal('shimmer-video'),
        Type.Literal('salesroom-video'),
        Type.Literal('roam-video'),
        Type.Literal('riverside-video'),
        Type.Literal('ping-video'),
        Type.Literal('office365-video'),
        Type.Literal('mirotalk-video'),
        Type.Literal('jitsi'),
        Type.Literal('jelly-video'),
        Type.Literal('jelly-conferencing'),
        Type.Literal('huddle'),
        Type.Literal('facetime-video'),
        Type.Literal('element-call-video'),
        Type.Literal('eightxeight-video'),
        Type.Literal('discord-video'),
        Type.Literal('demodesk-video'),
        Type.Literal('campfire-video'),
      ],
      { examples: ['cal-video'] },
    ),
    link: Type.Optional(Type.String({ examples: ['https://example.com'] })),
    credentialId: Type.Optional(
      Type.Number({ description: 'Credential ID associated with the integration' }),
    ),
  },
  { ref: 'OutputIntegrationLocation_2024_06_14' },
)

export type OutputIntegrationLocation20240614 = Static<
  typeof OutputIntegrationLocation20240614Schema
>

export const OutputPhoneLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `phone`',
      examples: ['phone'],
    }),
    phone: Type.String({ examples: ['+37120993151'] }),
    public: Type.Boolean(),
  },
  { ref: 'OutputPhoneLocation_2024_06_14' },
)

export type OutputPhoneLocation20240614 = Static<typeof OutputPhoneLocation20240614Schema>

export const OutputOrganizersDefaultAppLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `organizersDefaultApp`',
      examples: ['organizersDefaultApp'],
    }),
  },
  { ref: 'OutputOrganizersDefaultAppLocation_2024_06_14' },
)

export type OutputOrganizersDefaultAppLocation20240614 = Static<
  typeof OutputOrganizersDefaultAppLocation20240614Schema
>

export const OutputUnknownLocation20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `unknown`',
      examples: ['unknown'],
    }),
    location: Type.String(),
  },
  { ref: 'OutputUnknownLocation_2024_06_14' },
)

export type OutputUnknownLocation20240614 = Static<typeof OutputUnknownLocation20240614Schema>

export const EmailDefaultFieldOutput20240614Schema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'only allowed value for type is `email`',
        examples: ['email'],
        default: 'email',
      }),
    ),
    label: Type.String(),
    required: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
        },
      ),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both. Can only be hidden\n      for organization team event types when also providing attendee phone number booking field.",
      }),
    ),
    placeholder: Type.String(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    slug: Type.Optional(Type.String({ default: 'email' })),
  },
  { ref: 'EmailDefaultFieldOutput_2024_06_14' },
)

export type EmailDefaultFieldOutput20240614 = Static<typeof EmailDefaultFieldOutput20240614Schema>

export const NameDefaultFieldOutput20240614Schema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
        examples: ['name'],
        default: 'name',
      }),
    ),
    label: Type.String(),
    placeholder: Type.String(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
      }),
    ),
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    slug: Type.Optional(Type.String({ default: 'name' })),
    required: Type.Boolean(),
  },
  { ref: 'NameDefaultFieldOutput_2024_06_14' },
)

export type NameDefaultFieldOutput20240614 = Static<typeof NameDefaultFieldOutput20240614Schema>

export const LocationDefaultFieldOutput20240614Schema = Type.Object(
  {
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    slug: Type.Optional(
      Type.String({
        description:
          'This booking field is returned only if the event type has more than one location. The purpose of this field is to allow the user to select the location where the event will take place.',
        default: 'location',
      }),
    ),
    type: Type.Optional(Type.String({ default: 'radioInput' })),
    required: Type.Boolean(),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    label: Type.String(),
  },
  { ref: 'LocationDefaultFieldOutput_2024_06_14' },
)

export type LocationDefaultFieldOutput20240614 = Static<
  typeof LocationDefaultFieldOutput20240614Schema
>

export const RescheduleReasonDefaultFieldOutput20240614Schema = Type.Object(
  {
    slug: Type.Optional(
      Type.String({
        description: 'only allowed value for type is `rescheduleReason`',
        examples: ['rescheduleReason'],
        default: 'rescheduleReason',
      }),
    ),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=busy`,      the reschedule reason field will be prefilled with this value and disabled.',
      }),
    ),
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    type: Type.Optional(Type.String({ default: 'textarea' })),
  },
  { ref: 'RescheduleReasonDefaultFieldOutput_2024_06_14' },
)

export type RescheduleReasonDefaultFieldOutput20240614 = Static<
  typeof RescheduleReasonDefaultFieldOutput20240614Schema
>

export const TitleDefaultFieldOutput20240614Schema = Type.Object(
  {
    slug: Type.Optional(
      Type.String({
        description: 'only allowed value for type is `title`',
        examples: ['title'],
        default: 'title',
      }),
    ),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=masterclass`,      the title field will be prefilled with this value and disabled.',
      }),
    ),
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    type: Type.Optional(Type.String({ default: 'text' })),
  },
  { ref: 'TitleDefaultFieldOutput_2024_06_14' },
)

export type TitleDefaultFieldOutput20240614 = Static<typeof TitleDefaultFieldOutput20240614Schema>

export const NotesDefaultFieldOutput20240614Schema = Type.Object(
  {
    slug: Type.Optional(
      Type.String({
        description: 'only allowed value for type is `notes`',
        examples: ['notes'],
        default: 'notes',
      }),
    ),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=hello`,      the notes field will be prefilled with this value and disabled.',
      }),
    ),
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    type: Type.Optional(Type.String({ default: 'textarea' })),
  },
  { ref: 'NotesDefaultFieldOutput_2024_06_14' },
)

export type NotesDefaultFieldOutput20240614 = Static<typeof NotesDefaultFieldOutput20240614Schema>

export const GuestsDefaultFieldOutput20240614Schema = Type.Object(
  {
    slug: Type.Optional(
      Type.String({
        description: 'only allowed value for type is `guests`',
        examples: ['guests'],
        default: 'guests',
      }),
    ),
    required: Type.Optional(Type.Boolean()),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      }),
    ),
    label: Type.Optional(Type.String()),
    placeholder: Type.Optional(Type.String()),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=lauris@cal.com`,      the guests field will be prefilled with this value and disabled.',
      }),
    ),
    isDefault: Type.Object(
      {},
      {
        description: "This property is always true because it's a default field",
        examples: [true],
      },
    ),
    type: Type.Optional(Type.String({ default: 'multiemail' })),
  },
  { ref: 'GuestsDefaultFieldOutput_2024_06_14' },
)

export type GuestsDefaultFieldOutput20240614 = Static<typeof GuestsDefaultFieldOutput20240614Schema>

export const AddressFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `address`',
      examples: ['address'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter your address'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., 1234 Main St'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'AddressFieldOutput_2024_06_14' },
)

export type AddressFieldOutput20240614 = Static<typeof AddressFieldOutput20240614Schema>

export const BooleanFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `boolean`',
      examples: ['boolean'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Agree to terms?'] }),
    required: Type.Boolean(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'BooleanFieldOutput_2024_06_14' },
)

export type BooleanFieldOutput20240614 = Static<typeof BooleanFieldOutput20240614Schema>

export const CheckboxGroupFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `checkbox`',
      examples: ['checkbox'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Select all that apply'] }),
    required: Type.Boolean(),
    options: Type.Array(Type.String(), { examples: [['Checkbox 1', 'Checkbox 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'CheckboxGroupFieldOutput_2024_06_14' },
)

export type CheckboxGroupFieldOutput20240614 = Static<typeof CheckboxGroupFieldOutput20240614Schema>

export const MultiEmailFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `multiemail`',
      examples: ['multiemail'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter multiple emails'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., example@example.com'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'MultiEmailFieldOutput_2024_06_14' },
)

export type MultiEmailFieldOutput20240614 = Static<typeof MultiEmailFieldOutput20240614Schema>

export const MultiSelectFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `multiselect`',
      examples: ['multiselect'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please select multiple options'] }),
    required: Type.Boolean(),
    options: Type.Array(Type.String(), { examples: [['Option 1', 'Option 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'MultiSelectFieldOutput_2024_06_14' },
)

export type MultiSelectFieldOutput20240614 = Static<typeof MultiSelectFieldOutput20240614Schema>

export const UrlFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({ description: 'only allowed value for type is `url`', examples: ['url'] }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter your text'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., Enter url here'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'UrlFieldOutput_2024_06_14' },
)

export type UrlFieldOutput20240614 = Static<typeof UrlFieldOutput20240614Schema>

export const NumberFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `number`',
      examples: ['number'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter a number'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., 100'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'NumberFieldOutput_2024_06_14' },
)

export type NumberFieldOutput20240614 = Static<typeof NumberFieldOutput20240614Schema>

export const PhoneFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `phone`',
      examples: ['phone'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
      examples: ['some-slug'],
    }),
    label: Type.String(),
    required: Type.Boolean(),
    placeholder: Type.String(),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'PhoneFieldOutput_2024_06_14' },
)

export type PhoneFieldOutput20240614 = Static<typeof PhoneFieldOutput20240614Schema>

export const RadioGroupFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `radio`',
      examples: ['radio'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Select one option'] }),
    required: Type.Boolean(),
    options: Type.Array(Type.String(), { examples: [['Radio 1', 'Radio 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'RadioGroupFieldOutput_2024_06_14' },
)

export type RadioGroupFieldOutput20240614 = Static<typeof RadioGroupFieldOutput20240614Schema>

export const SelectFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `select`',
      examples: ['select'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please select an option'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['Select...'] }),
    options: Type.Array(Type.String(), { examples: [['Option 1', 'Option 2']] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'SelectFieldOutput_2024_06_14' },
)

export type SelectFieldOutput20240614 = Static<typeof SelectFieldOutput20240614Schema>

export const TextAreaFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `textarea`',
      examples: ['textarea'],
    }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter detailed information'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., Detailed description here...'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'TextAreaFieldOutput_2024_06_14' },
)

export type TextAreaFieldOutput20240614 = Static<typeof TextAreaFieldOutput20240614Schema>

export const TextFieldOutput20240614Schema = Type.Object(
  {
    type: Type.String({ description: 'only allowed value for type is `text`', examples: ['text'] }),
    slug: Type.String({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
    label: Type.String({ examples: ['Please enter your text'] }),
    required: Type.Boolean(),
    placeholder: Type.String({ examples: ['e.g., Enter text here'] }),
    disableOnPrefill: Type.Optional(
      Type.Boolean({
        description:
          "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      }),
    ),
    hidden: Type.Boolean({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
    isDefault: Type.Object(
      {},
      {
        description:
          "This property is always false because it's not default field but custom field",
        examples: [false],
      },
    ),
  },
  { ref: 'TextFieldOutput_2024_06_14' },
)

export type TextFieldOutput20240614 = Static<typeof TextFieldOutput20240614Schema>

export const BookerActiveBookingsLimitOutput20240614Schema = Type.Object(
  {
    maximumActiveBookings: Type.Optional(
      Type.Number({
        description: 'The maximum number of active bookings a booker can have for this event type.',
        examples: [3],
      }),
    ),
    offerReschedule: Type.Optional(
      Type.Boolean({
        description:
          'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
      }),
    ),
  },
  { ref: 'BookerActiveBookingsLimitOutput_2024_06_14' },
)

export type BookerActiveBookingsLimitOutput20240614 = Static<
  typeof BookerActiveBookingsLimitOutput20240614Schema
>

export const DisableCancellingOutput20240614Schema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, cancelling is always disabled for this event type.',
        examples: [true],
      }),
    ),
  },
  { ref: 'DisableCancellingOutput_2024_06_14' },
)

export type DisableCancellingOutput20240614 = Static<typeof DisableCancellingOutput20240614Schema>

export const DisableReschedulingOutput20240614Schema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, rescheduling is always disabled for this event type.',
        examples: [true],
      }),
    ),
    minutesBefore: Type.Optional(
      Type.Number({
        description:
          'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
        examples: [60],
      }),
    ),
  },
  { ref: 'DisableReschedulingOutput_2024_06_14' },
)

export type DisableReschedulingOutput20240614 = Static<
  typeof DisableReschedulingOutput20240614Schema
>

export const EventTypeOutput20240614Schema = Type.Object(
  {
    id: Type.Number({ examples: [1] }),
    lengthInMinutes: Type.Number({ examples: [60] }),
    lengthInMinutesOptions: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
        examples: [[15, 30, 60]],
      }),
    ),
    title: Type.String({ examples: ['Learn the secrets of masterchief!'] }),
    slug: Type.String({ examples: ['learn-the-secrets-of-masterchief'] }),
    description: Type.String({
      examples: ['Discover the culinary wonders of Argentina by making the best flan ever!'],
    }),
    locations: Type.Array(
      Type.Union([
        OutputAddressLocation20240614Schema,
        OutputLinkLocation20240614Schema,
        OutputIntegrationLocation20240614Schema,
        OutputPhoneLocation20240614Schema,
        OutputOrganizersDefaultAppLocation20240614Schema,
        OutputUnknownLocation20240614Schema,
      ]),
    ),
    bookingFields: Type.Array(
      Type.Union([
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
    disableGuests: Type.Boolean(),
    slotInterval: Type.Optional(Type.Union([Type.Object({}, { examples: [60] }), Type.Null()])),
    minimumBookingNotice: Type.Optional(Type.Number({ examples: [0] })),
    beforeEventBuffer: Type.Optional(Type.Number({ examples: [0] })),
    afterEventBuffer: Type.Optional(Type.Number({ examples: [0] })),
    recurrence: Type.Union([Recurrence20240614Schema, Type.Null()]),
    metadata: Type.Object({}),
    price: Type.Number(),
    currency: Type.String(),
    lockTimeZoneToggleOnBookingPage: Type.Boolean(),
    seatsPerTimeSlot: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    forwardParamsSuccessRedirect: Type.Union([Type.Object({}), Type.Null()]),
    successRedirectUrl: Type.Union([Type.Object({}), Type.Null()]),
    isInstantEvent: Type.Boolean(),
    seatsShowAvailabilityCount: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    scheduleId: Type.Union([Type.Number(), Type.Null()]),
    bookingLimitsCount: Type.Optional(Type.Object({})),
    bookerActiveBookingsLimit: Type.Optional(BookerActiveBookingsLimitOutput20240614Schema),
    onlyShowFirstAvailableSlot: Type.Optional(Type.Boolean()),
    bookingLimitsDuration: Type.Optional(Type.Object({})),
    bookingWindow: Type.Optional(
      Type.Array(
        Type.Union([
          BusinessDaysWindow20240614Schema,
          CalendarDaysWindow20240614Schema,
          RangeWindow20240614Schema,
        ]),
        { description: 'Limit how far in the future this event can be booked' },
      ),
    ),
    bookerLayouts: Type.Optional(BookerLayouts20240614Schema),
    confirmationPolicy: Type.Optional(Type.Object({})),
    requiresBookerEmailVerification: Type.Optional(Type.Boolean()),
    hideCalendarNotes: Type.Optional(Type.Boolean()),
    color: Type.Optional(EventTypeColor20240614Schema),
    seats: Type.Optional(Seats20240614Schema),
    offsetStart: Type.Optional(Type.Number()),
    customName: Type.Optional(Type.String()),
    destinationCalendar: Type.Optional(DestinationCalendar20240614Schema),
    useDestinationCalendarEmail: Type.Optional(Type.Boolean()),
    hideCalendarEventDetails: Type.Optional(Type.Boolean()),
    hideOrganizerEmail: Type.Optional(
      Type.Boolean({
        description:
          "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      }),
    ),
    calVideoSettings: Type.Optional(CalVideoSettingsSchema),
    hidden: Type.Boolean(),
    bookingRequiresAuthentication: Type.Boolean({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    }),
    disableCancelling: Type.Optional(DisableCancellingOutput20240614Schema),
    disableRescheduling: Type.Optional(DisableReschedulingOutput20240614Schema),
    interfaceLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Set preferred language for the booking interface.' }),
        Type.Null(),
      ]),
    ),
    allowReschedulingPastBookings: Type.Optional(
      Type.Boolean({
        description: 'Enabling this option allows for past events to be rescheduled.',
      }),
    ),
    allowReschedulingCancelledBookings: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
        }),
        Type.Null(),
      ]),
    ),
    showOptimizedSlots: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Arrange time slots to optimize availability.' }),
        Type.Null(),
      ]),
    ),
    ownerId: Type.Number({ examples: [10] }),
    users: Type.Array(Type.String()),
    bookingUrl: Type.String({
      format: 'uri',
      description: 'Full URL to the booking page for this event type',
      examples: ['https://cal.com/john-doe/30min'],
    }),
  },
  { ref: 'EventTypeOutput_2024_06_14' },
)

export type EventTypeOutput20240614 = Static<typeof EventTypeOutput20240614Schema>

export const CreateEventTypeOutput20240614Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: EventTypeOutput20240614Schema,
  },
  { ref: 'CreateEventTypeOutput_2024_06_14' },
)

export type CreateEventTypeOutput20240614 = Static<typeof CreateEventTypeOutput20240614Schema>

export const EventTypeTeamSchema = Type.Object(
  {
    id: Type.Number(),
    slug: Type.String(),
    bannerUrl: Type.String(),
    name: Type.String(),
    logoUrl: Type.String(),
    weekStart: Type.String(),
    brandColor: Type.String(),
    darkBrandColor: Type.String(),
    theme: Type.String(),
  },
  { ref: 'EventTypeTeam' },
)

export type EventTypeTeam = Static<typeof EventTypeTeamSchema>

export const TeamEventTypeOutput20240614Schema = Type.Object(
  {
    id: Type.Number({ examples: [1] }),
    lengthInMinutes: Type.Number({ examples: [60] }),
    lengthInMinutesOptions: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
        examples: [[15, 30, 60]],
      }),
    ),
    title: Type.String({ examples: ['Learn the secrets of masterchief!'] }),
    slug: Type.String({ examples: ['learn-the-secrets-of-masterchief'] }),
    description: Type.String({
      examples: ['Discover the culinary wonders of Argentina by making the best flan ever!'],
    }),
    locations: Type.Array(
      Type.Union([
        OutputAddressLocation20240614Schema,
        OutputLinkLocation20240614Schema,
        OutputIntegrationLocation20240614Schema,
        OutputPhoneLocation20240614Schema,
        OutputOrganizersDefaultAppLocation20240614Schema,
        OutputUnknownLocation20240614Schema,
      ]),
    ),
    bookingFields: Type.Array(
      Type.Union([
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
    disableGuests: Type.Boolean(),
    slotInterval: Type.Optional(Type.Union([Type.Object({}, { examples: [60] }), Type.Null()])),
    minimumBookingNotice: Type.Optional(Type.Number({ examples: [0] })),
    beforeEventBuffer: Type.Optional(Type.Number({ examples: [0] })),
    afterEventBuffer: Type.Optional(Type.Number({ examples: [0] })),
    recurrence: Type.Union([Recurrence20240614Schema, Type.Null()]),
    metadata: Type.Object({}),
    price: Type.Number(),
    currency: Type.String(),
    lockTimeZoneToggleOnBookingPage: Type.Boolean(),
    seatsPerTimeSlot: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    forwardParamsSuccessRedirect: Type.Union([Type.Object({}), Type.Null()]),
    successRedirectUrl: Type.Union([Type.Object({}), Type.Null()]),
    isInstantEvent: Type.Boolean(),
    seatsShowAvailabilityCount: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    scheduleId: Type.Union([Type.Number(), Type.Null()]),
    bookingLimitsCount: Type.Optional(Type.Object({})),
    bookerActiveBookingsLimit: Type.Optional(BookerActiveBookingsLimitOutput20240614Schema),
    onlyShowFirstAvailableSlot: Type.Optional(Type.Boolean()),
    bookingLimitsDuration: Type.Optional(Type.Object({})),
    bookingWindow: Type.Optional(
      Type.Array(
        Type.Union([
          BusinessDaysWindow20240614Schema,
          CalendarDaysWindow20240614Schema,
          RangeWindow20240614Schema,
        ]),
        { description: 'Limit how far in the future this event can be booked' },
      ),
    ),
    bookerLayouts: Type.Optional(BookerLayouts20240614Schema),
    confirmationPolicy: Type.Optional(Type.Object({})),
    requiresBookerEmailVerification: Type.Optional(Type.Boolean()),
    hideCalendarNotes: Type.Optional(Type.Boolean()),
    color: Type.Optional(EventTypeColor20240614Schema),
    seats: Type.Optional(Seats20240614Schema),
    offsetStart: Type.Optional(Type.Number()),
    customName: Type.Optional(Type.String()),
    destinationCalendar: Type.Optional(DestinationCalendar20240614Schema),
    useDestinationCalendarEmail: Type.Optional(Type.Boolean()),
    hideCalendarEventDetails: Type.Optional(Type.Boolean()),
    hideOrganizerEmail: Type.Optional(
      Type.Boolean({
        description:
          "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      }),
    ),
    calVideoSettings: Type.Optional(CalVideoSettingsSchema),
    hidden: Type.Boolean(),
    bookingRequiresAuthentication: Type.Boolean({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    }),
    disableCancelling: Type.Optional(DisableCancellingOutput20240614Schema),
    disableRescheduling: Type.Optional(DisableReschedulingOutput20240614Schema),
    interfaceLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Set preferred language for the booking interface.' }),
        Type.Null(),
      ]),
    ),
    allowReschedulingPastBookings: Type.Optional(
      Type.Boolean({
        description: 'Enabling this option allows for past events to be rescheduled.',
      }),
    ),
    allowReschedulingCancelledBookings: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
        }),
        Type.Null(),
      ]),
    ),
    showOptimizedSlots: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Arrange time slots to optimize availability.' }),
        Type.Null(),
      ]),
    ),
    teamId: Type.Number(),
    ownerId: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    parentEventTypeId: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'For managed event types, parent event type is the event type that this event type is based on',
          },
        ),
        Type.Null(),
      ]),
    ),
    hosts: Type.Array(Type.String()),
    assignAllTeamMembers: Type.Optional(Type.Boolean()),
    schedulingType: Type.Union([
      Type.Literal('roundRobin'),
      Type.Literal('collective'),
      Type.Literal('managed'),
    ]),
    team: EventTypeTeamSchema,
    emailSettings: Type.Optional(EmailSettings20240614Schema),
    rescheduleWithSameRoundRobinHost: Type.Optional(
      Type.Boolean({
        description: 'Rescheduled events will be assigned to the same host as initially scheduled.',
      }),
    ),
  },
  { ref: 'TeamEventTypeOutput_2024_06_14' },
)

export type TeamEventTypeOutput20240614 = Static<typeof TeamEventTypeOutput20240614Schema>

export const GetEventTypeOutput20240614Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union([EventTypeOutput20240614Schema, TeamEventTypeOutput20240614Schema]),
  },
  { ref: 'GetEventTypeOutput_2024_06_14' },
)

export type GetEventTypeOutput20240614 = Static<typeof GetEventTypeOutput20240614Schema>

export const GetEventTypesOutput20240614Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(EventTypeOutput20240614Schema),
  },
  { ref: 'GetEventTypesOutput_2024_06_14' },
)

export type GetEventTypesOutput20240614 = Static<typeof GetEventTypesOutput20240614Schema>

export const UpdateEventTypeInput20240614Schema = Type.Object(
  {
    lengthInMinutes: Type.Optional(Type.Number({ examples: [60] })),
    lengthInMinutesOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
        examples: [[15, 30, 60]],
      }),
    ),
    title: Type.Optional(Type.String({ examples: ['Learn the secrets of masterchief!'] })),
    slug: Type.Optional(Type.String({ examples: ['learn-the-secrets-of-masterchief'] })),
    description: Type.Optional(
      Type.String({
        examples: ['Discover the culinary wonders of the Argentina by making the best flan ever!'],
      }),
    ),
    bookingFields: Type.Optional(
      Type.Array(
        Type.Union([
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
    disableGuests: Type.Optional(
      Type.Boolean({
        description: "If true, person booking this event can't add guests via their emails.",
      }),
    ),
    slotInterval: Type.Optional(
      Type.Number({
        description:
          'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
      }),
    ),
    minimumBookingNotice: Type.Optional(
      Type.Number({
        description: 'Minimum number of minutes before the event that a booking can be made.',
      }),
    ),
    beforeEventBuffer: Type.Optional(
      Type.Number({
        description:
          'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
      }),
    ),
    afterEventBuffer: Type.Optional(
      Type.Number({
        description:
          'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
      }),
    ),
    scheduleId: Type.Optional(
      Type.Number({
        description:
          "If you want that this event has different schedule than user's default one you can specify it here.",
      }),
    ),
    bookingLimitsCount: Type.Optional(
      Type.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema], {
        description: 'Limit how many times this event can be booked',
      }),
    ),
    bookerActiveBookingsLimit: Type.Optional(
      Type.Union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema], {
        description: 'Limit the number of active bookings a booker can make for this event type.',
      }),
    ),
    onlyShowFirstAvailableSlot: Type.Optional(
      Type.Boolean({
        description:
          'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
      }),
    ),
    bookingLimitsDuration: Type.Optional(
      Type.Union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema], {
        description: 'Limit total amount of time that this event can be booked',
      }),
    ),
    bookingWindow: Type.Optional(
      Type.Union(
        [
          BusinessDaysWindow20240614Schema,
          CalendarDaysWindow20240614Schema,
          RangeWindow20240614Schema,
          Disabled20240614Schema,
        ],
        { description: 'Limit how far in the future this event can be booked' },
      ),
    ),
    offsetStart: Type.Optional(
      Type.Number({
        description: 'Offset timeslots shown to bookers by a specified number of minutes',
      }),
    ),
    bookerLayouts: Type.Optional(BookerLayouts20240614Schema),
    confirmationPolicy: Type.Optional(
      Type.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema], {
        description:
          'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Union([Recurrence20240614Schema, Disabled20240614Schema], {
        description: 'Create a recurring event type.',
      }),
    ),
    requiresBookerEmailVerification: Type.Optional(Type.Boolean()),
    hideCalendarNotes: Type.Optional(Type.Boolean()),
    lockTimeZoneToggleOnBookingPage: Type.Optional(Type.Boolean()),
    color: Type.Optional(EventTypeColor20240614Schema),
    seats: Type.Optional(
      Type.Union([Seats20240614Schema, Disabled20240614Schema], {
        description: 'Create an event type with multiple seats.',
      }),
    ),
    customName: Type.Optional(
      Type.String({
        description:
          'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
        examples: ['{Event type title} between {Organiser} and {Scheduler}'],
      }),
    ),
    destinationCalendar: Type.Optional(DestinationCalendar20240614Schema),
    useDestinationCalendarEmail: Type.Optional(Type.Boolean()),
    hideCalendarEventDetails: Type.Optional(Type.Boolean()),
    successRedirectUrl: Type.Optional(
      Type.String({
        description:
          'A valid URL where the booker will redirect to, once the booking is completed successfully',
        examples: ['https://masterchief.com/argentina/flan/video/9129412'],
      }),
    ),
    hideOrganizerEmail: Type.Optional(
      Type.Boolean({
        description:
          "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      }),
    ),
    calVideoSettings: Type.Optional(CalVideoSettingsSchema),
    hidden: Type.Optional(Type.Boolean()),
    bookingRequiresAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
        default: false,
      }),
    ),
    disableCancelling: Type.Optional(DisableCancelling20240614Schema),
    disableRescheduling: Type.Optional(DisableRescheduling20240614Schema),
    interfaceLanguage: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('en'),
          Type.Literal('ar'),
          Type.Literal('az'),
          Type.Literal('bg'),
          Type.Literal('bn'),
          Type.Literal('ca'),
          Type.Literal('cs'),
          Type.Literal('da'),
          Type.Literal('de'),
          Type.Literal('el'),
          Type.Literal('es'),
          Type.Literal('es-419'),
          Type.Literal('eu'),
          Type.Literal('et'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('he'),
          Type.Literal('hu'),
          Type.Literal('it'),
          Type.Literal('ja'),
          Type.Literal('km'),
          Type.Literal('ko'),
          Type.Literal('nl'),
          Type.Literal('no'),
          Type.Literal('pl'),
          Type.Literal('pt-BR'),
          Type.Literal('pt'),
          Type.Literal('ro'),
          Type.Literal('ru'),
          Type.Literal('sk-SK'),
          Type.Literal('sr'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('uk'),
          Type.Literal('vi'),
          Type.Literal('zh-CN'),
          Type.Literal('zh-TW'),
        ],
        {
          description:
            "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
        },
      ),
    ),
    allowReschedulingPastBookings: Type.Optional(
      Type.Boolean({
        description: 'Enabling this option allows for past events to be rescheduled.',
        default: false,
      }),
    ),
    allowReschedulingCancelledBookings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
        default: false,
      }),
    ),
    showOptimizedSlots: Type.Optional(
      Type.Boolean({ description: 'Arrange time slots to optimize availability.', default: false }),
    ),
    locations: Type.Optional(
      Type.Array(
        Type.Union([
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
  },
  { ref: 'UpdateEventTypeInput_2024_06_14' },
)

export type UpdateEventTypeInput20240614 = Static<typeof UpdateEventTypeInput20240614Schema>

export const UpdateEventTypeOutput20240614Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: EventTypeOutput20240614Schema,
  },
  { ref: 'UpdateEventTypeOutput_2024_06_14' },
)

export type UpdateEventTypeOutput20240614 = Static<typeof UpdateEventTypeOutput20240614Schema>

export const DeleteData20240614Schema = Type.Object(
  {
    id: Type.Number({ examples: [1] }),
    lengthInMinutes: Type.Number({ examples: [60] }),
    title: Type.String({ examples: ['Learn the secrets of masterchief!'] }),
    slug: Type.String(),
  },
  { ref: 'DeleteData_2024_06_14' },
)

export type DeleteData20240614 = Static<typeof DeleteData20240614Schema>

export const DeleteEventTypeOutput20240614Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: DeleteData20240614Schema,
  },
  { ref: 'DeleteEventTypeOutput_2024_06_14' },
)

export type DeleteEventTypeOutput20240614 = Static<typeof DeleteEventTypeOutput20240614Schema>

export const SelectedCalendarsInputDtoSchema = Type.Object(
  {
    integration: Type.String(),
    externalId: Type.String(),
    credentialId: Type.Number(),
    delegationCredentialId: Type.Optional(Type.String()),
  },
  { ref: 'SelectedCalendarsInputDto' },
)

export type SelectedCalendarsInputDto = Static<typeof SelectedCalendarsInputDtoSchema>

export const SelectedCalendarOutputDtoSchema = Type.Object(
  {
    userId: Type.Number(),
    integration: Type.String(),
    externalId: Type.String(),
    credentialId: Type.Union([Type.Number(), Type.Null()]),
  },
  { ref: 'SelectedCalendarOutputDto' },
)

export type SelectedCalendarOutputDto = Static<typeof SelectedCalendarOutputDtoSchema>

export const SelectedCalendarOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: SelectedCalendarOutputDtoSchema,
  },
  { ref: 'SelectedCalendarOutputResponseDto' },
)

export type SelectedCalendarOutputResponseDto = Static<
  typeof SelectedCalendarOutputResponseDtoSchema
>

export const StripConnectOutputDtoSchema = Type.Object(
  { authUrl: Type.String() },
  { ref: 'StripConnectOutputDto' },
)

export type StripConnectOutputDto = Static<typeof StripConnectOutputDtoSchema>

export const StripConnectOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: StripConnectOutputDtoSchema,
  },
  { ref: 'StripConnectOutputResponseDto' },
)

export type StripConnectOutputResponseDto = Static<typeof StripConnectOutputResponseDtoSchema>

export const StripCredentialsSaveOutputResponseDtoSchema = Type.Object(
  { url: Type.String() },
  { ref: 'StripCredentialsSaveOutputResponseDto' },
)

export type StripCredentialsSaveOutputResponseDto = Static<
  typeof StripCredentialsSaveOutputResponseDtoSchema
>

export const StripCredentialsCheckOutputResponseDtoSchema = Type.Object(
  { status: Type.Object({}, { examples: ['success'] }) },
  { ref: 'StripCredentialsCheckOutputResponseDto' },
)

export type StripCredentialsCheckOutputResponseDto = Static<
  typeof StripCredentialsCheckOutputResponseDtoSchema
>

export const ScheduleAvailabilityInput20240611Schema = Type.Object(
  {
    days: Type.Array(
      Type.Union([
        Type.Literal('Monday'),
        Type.Literal('Tuesday'),
        Type.Literal('Wednesday'),
        Type.Literal('Thursday'),
        Type.Literal('Friday'),
        Type.Literal('Saturday'),
        Type.Literal('Sunday'),
      ]),
      { description: 'Array of days when schedule is active.', examples: [['Monday', 'Tuesday']] },
    ),
    startTime: Type.String({
      description: 'startTime must be a valid time in format HH:MM e.g. 08:00',
      examples: ['08:00'],
    }),
    endTime: Type.String({
      description: 'endTime must be a valid time in format HH:MM e.g. 15:00',
      examples: ['15:00'],
    }),
  },
  { ref: 'ScheduleAvailabilityInput_2024_06_11' },
)

export type ScheduleAvailabilityInput20240611 = Static<
  typeof ScheduleAvailabilityInput20240611Schema
>

export const ScheduleOverrideInput20240611Schema = Type.Object(
  {
    date: Type.String({ examples: ['2024-05-20'] }),
    startTime: Type.String({
      description: 'startTime must be a valid time in format HH:MM e.g. 12:00',
      examples: ['12:00'],
    }),
    endTime: Type.String({
      description: 'endTime must be a valid time in format HH:MM e.g. 13:00',
      examples: ['13:00'],
    }),
  },
  { ref: 'ScheduleOverrideInput_2024_06_11' },
)

export type ScheduleOverrideInput20240611 = Static<typeof ScheduleOverrideInput20240611Schema>

export const CreateScheduleInput20240611Schema = Type.Object(
  {
    name: Type.String({ examples: ['Catch up hours'] }),
    timeZone: Type.String({
      description:
        'Timezone is used to calculate available times when an event using the schedule is booked.',
      examples: ['Europe/Rome'],
    }),
    availability: Type.Optional(
      Type.Array(ScheduleAvailabilityInput20240611Schema, {
        description:
          'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
        examples: [
          [
            { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
            { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
          ],
        ],
      }),
    ),
    isDefault: Type.Boolean({
      description:
        'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone.\n    Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
      examples: [true],
    }),
    overrides: Type.Optional(
      Type.Array(ScheduleOverrideInput20240611Schema, {
        description: 'Need to change availability for a specific date? Add an override.',
        examples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]],
      }),
    ),
  },
  { ref: 'CreateScheduleInput_2024_06_11' },
)

export type CreateScheduleInput20240611 = Static<typeof CreateScheduleInput20240611Schema>

export const ScheduleOutput20240611Schema = Type.Object(
  {
    id: Type.Number({ examples: [254] }),
    ownerId: Type.Number({ examples: [478] }),
    name: Type.String({ examples: ['Catch up hours'] }),
    timeZone: Type.String({ examples: ['Europe/Rome'] }),
    availability: Type.Array(ScheduleAvailabilityInput20240611Schema, {
      examples: [
        [
          { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
          { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
        ],
      ],
    }),
    isDefault: Type.Boolean({ examples: [true] }),
    overrides: Type.Array(ScheduleOverrideInput20240611Schema, {
      examples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]],
    }),
  },
  { ref: 'ScheduleOutput_2024_06_11' },
)

export type ScheduleOutput20240611 = Static<typeof ScheduleOutput20240611Schema>

export const CreateScheduleOutput20240611Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ScheduleOutput20240611Schema,
  },
  { ref: 'CreateScheduleOutput_2024_06_11' },
)

export type CreateScheduleOutput20240611 = Static<typeof CreateScheduleOutput20240611Schema>

export const GetDefaultScheduleOutput20240611Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ScheduleOutput20240611Schema,
  },
  { ref: 'GetDefaultScheduleOutput_2024_06_11' },
)

export type GetDefaultScheduleOutput20240611 = Static<typeof GetDefaultScheduleOutput20240611Schema>

export const GetScheduleOutput20240611Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union([ScheduleOutput20240611Schema, Type.Null()]),
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'GetScheduleOutput_2024_06_11' },
)

export type GetScheduleOutput20240611 = Static<typeof GetScheduleOutput20240611Schema>

export const GetSchedulesOutput20240611Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(ScheduleOutput20240611Schema),
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'GetSchedulesOutput_2024_06_11' },
)

export type GetSchedulesOutput20240611 = Static<typeof GetSchedulesOutput20240611Schema>

export const UpdateScheduleInput20240611Schema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['One-on-one coaching'] })),
    timeZone: Type.Optional(Type.String({ examples: ['Europe/Rome'] })),
    availability: Type.Optional(
      Type.Array(ScheduleAvailabilityInput20240611Schema, {
        examples: [[{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }]],
      }),
    ),
    isDefault: Type.Optional(Type.Boolean({ examples: [true] })),
    overrides: Type.Optional(
      Type.Array(ScheduleOverrideInput20240611Schema, {
        examples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]],
      }),
    ),
  },
  { ref: 'UpdateScheduleInput_2024_06_11' },
)

export type UpdateScheduleInput20240611 = Static<typeof UpdateScheduleInput20240611Schema>

export const UpdateScheduleOutput20240611Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ScheduleOutput20240611Schema,
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'UpdateScheduleOutput_2024_06_11' },
)

export type UpdateScheduleOutput20240611 = Static<typeof UpdateScheduleOutput20240611Schema>

export const DeleteScheduleOutput20240611Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
  },
  { ref: 'DeleteScheduleOutput_2024_06_11' },
)

export type DeleteScheduleOutput20240611 = Static<typeof DeleteScheduleOutput20240611Schema>

export const CreatePrivateLinkInputSchema = Type.Object(
  {
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Expiration date for time-based links',
        examples: ['2024-12-31T23:59:59.000Z'],
      }),
    ),
    maxUsageCount: Type.Optional(
      Type.Number({
        minimum: 1,
        description:
          'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
        examples: [10],
        default: 1,
      }),
    ),
  },
  { ref: 'CreatePrivateLinkInput' },
)

export type CreatePrivateLinkInput = Static<typeof CreatePrivateLinkInputSchema>

export const TimeBasedPrivateLinkOutputSchema = Type.Object(
  {
    linkId: Type.String({ description: 'The private link ID', examples: ['abc123def456'] }),
    eventTypeId: Type.Number({
      description: 'Event type ID this link belongs to',
      examples: [123],
    }),
    isExpired: Type.Boolean({
      description: 'Whether the link is currently expired',
      examples: [false],
    }),
    bookingUrl: Type.String({
      format: 'uri',
      description: 'Full booking URL for this private link',
      examples: ['https://cal.com/d/abc123def456/30min'],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'Expiration date for this time-based link',
      examples: ['2025-12-31T23:59:59.000Z'],
    }),
  },
  { ref: 'TimeBasedPrivateLinkOutput' },
)

export type TimeBasedPrivateLinkOutput = Static<typeof TimeBasedPrivateLinkOutputSchema>

export const UsageBasedPrivateLinkOutputSchema = Type.Object(
  {
    linkId: Type.String({ description: 'The private link ID', examples: ['abc123def456'] }),
    eventTypeId: Type.Number({
      description: 'Event type ID this link belongs to',
      examples: [123],
    }),
    isExpired: Type.Boolean({
      description: 'Whether the link is currently expired',
      examples: [false],
    }),
    bookingUrl: Type.String({
      format: 'uri',
      description: 'Full booking URL for this private link',
      examples: ['https://cal.com/d/abc123def456/30min'],
    }),
    maxUsageCount: Type.Number({
      description: 'Maximum number of times this link can be used',
      examples: [10],
    }),
    usageCount: Type.Number({ description: 'Current usage count for this link', examples: [3] }),
  },
  { ref: 'UsageBasedPrivateLinkOutput' },
)

export type UsageBasedPrivateLinkOutput = Static<typeof UsageBasedPrivateLinkOutputSchema>

export const CreatePrivateLinkOutputSchema = Type.Object(
  {
    status: Type.String({ description: 'Response status', examples: ['success'] }),
    data: Type.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema], {
      description: 'Created private link data (either time-based or usage-based)',
    }),
  },
  { ref: 'CreatePrivateLinkOutput' },
)

export type CreatePrivateLinkOutput = Static<typeof CreatePrivateLinkOutputSchema>

export const GetPrivateLinksOutputSchema = Type.Object(
  {
    status: Type.String({ description: 'Response status', examples: ['success'] }),
    data: Type.Array(
      Type.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema]),
      {
        description:
          'Array of private links for the event type (mix of time-based and usage-based)',
      },
    ),
  },
  { ref: 'GetPrivateLinksOutput' },
)

export type GetPrivateLinksOutput = Static<typeof GetPrivateLinksOutputSchema>

export const UpdatePrivateLinkBodySchema = Type.Object(
  {
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'New expiration date for time-based links',
        examples: ['2024-12-31T23:59:59.000Z'],
      }),
    ),
    maxUsageCount: Type.Optional(
      Type.Number({
        minimum: 1,
        description: 'New maximum number of times the link can be used',
        examples: [10],
      }),
    ),
  },
  { ref: 'UpdatePrivateLinkBody' },
)

export type UpdatePrivateLinkBody = Static<typeof UpdatePrivateLinkBodySchema>

export const UpdatePrivateLinkOutputSchema = Type.Object(
  {
    status: Type.String({ description: 'Response status', examples: ['success'] }),
    data: Type.Union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema], {
      description: 'Updated private link data (either time-based or usage-based)',
    }),
  },
  { ref: 'UpdatePrivateLinkOutput' },
)

export type UpdatePrivateLinkOutput = Static<typeof UpdatePrivateLinkOutputSchema>

export const DeletePrivateLinkOutputSchema = Type.Object(
  {
    status: Type.String({ description: 'Response status', examples: ['success'] }),
    data: Type.Object(
      {
        linkId: Type.Optional(Type.String({ examples: ['abc123def456'] })),
        message: Type.Optional(Type.String({ examples: ['Private link deleted successfully'] })),
      },
      { description: 'Deleted link information' },
    ),
  },
  { ref: 'DeletePrivateLinkOutput' },
)

export type DeletePrivateLinkOutput = Static<typeof DeletePrivateLinkOutputSchema>

export const MeOrgOutputSchema = Type.Object(
  { isPlatform: Type.Boolean(), id: Type.Number() },
  { ref: 'MeOrgOutput' },
)

export type MeOrgOutput = Static<typeof MeOrgOutputSchema>

export const MeOutputSchema = Type.Object(
  {
    id: Type.Number(),
    username: Type.String(),
    email: Type.String(),
    name: Type.Union([Type.String(), Type.Null()]),
    avatarUrl: Type.Union([Type.String(), Type.Null()]),
    bio: Type.Union([Type.String(), Type.Null()]),
    timeFormat: Type.Number(),
    defaultScheduleId: Type.Union([Type.Number(), Type.Null()]),
    weekStart: Type.String(),
    timeZone: Type.String(),
    organizationId: Type.Union([Type.Number(), Type.Null()]),
    organization: Type.Optional(MeOrgOutputSchema),
  },
  { ref: 'MeOutput' },
)

export type MeOutput = Static<typeof MeOutputSchema>

export const GetMeOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: MeOutputSchema,
  },
  { ref: 'GetMeOutput' },
)

export type GetMeOutput = Static<typeof GetMeOutputSchema>

export const UpdateMeOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: MeOutputSchema,
  },
  { ref: 'UpdateMeOutput' },
)

export type UpdateMeOutput = Static<typeof UpdateMeOutputSchema>

export const CreateIcsFeedInputDtoSchema = Type.Object(
  {
    urls: Type.Array(Type.String({ examples: ['https://cal.com/ics/feed.ics'] }), {
      description: 'An array of ICS URLs',
      examples: [['https://cal.com/ics/feed.ics', 'http://cal.com/ics/feed.ics']],
    }),
    readOnly: Type.Optional(
      Type.Boolean({
        description: 'Whether to allowing writing to the calendar or not',
        examples: [false],
        default: true,
      }),
    ),
  },
  { ref: 'CreateIcsFeedInputDto' },
)

export type CreateIcsFeedInputDto = Static<typeof CreateIcsFeedInputDtoSchema>

export const CreateIcsFeedOutputSchema = Type.Object(
  {
    id: Type.Number({ description: 'The id of the calendar credential', examples: [1234567890] }),
    type: Type.String({ description: 'The type of the calendar', examples: ['ics-feed_calendar'] }),
    userId: Type.Union([
      Type.Integer({
        description: 'The user id of the user that created the calendar',
        examples: [1234567890],
      }),
      Type.Null(),
    ]),
    teamId: Type.Union([
      Type.Integer({
        description: 'The team id of the user that created the calendar',
        examples: [1234567890],
      }),
      Type.Null(),
    ]),
    appId: Type.Union([
      Type.String({ description: 'The slug of the calendar', examples: ['ics-feed'] }),
      Type.Null(),
    ]),
    invalid: Type.Union([
      Type.Boolean({
        description: 'Whether the calendar credentials are valid or not',
        examples: [false],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'CreateIcsFeedOutput' },
)

export type CreateIcsFeedOutput = Static<typeof CreateIcsFeedOutputSchema>

export const CreateIcsFeedOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: CreateIcsFeedOutputSchema,
  },
  { ref: 'CreateIcsFeedOutputResponseDto' },
)

export type CreateIcsFeedOutputResponseDto = Static<typeof CreateIcsFeedOutputResponseDtoSchema>

export const BusyTimesOutputSchema = Type.Object(
  {
    start: Type.String({ format: 'date-time' }),
    end: Type.String({ format: 'date-time' }),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusyTimesOutput' },
)

export type BusyTimesOutput = Static<typeof BusyTimesOutputSchema>

export const GetBusyTimesOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(BusyTimesOutputSchema),
  },
  { ref: 'GetBusyTimesOutput' },
)

export type GetBusyTimesOutput = Static<typeof GetBusyTimesOutputSchema>

export const IntegrationSchema = Type.Object(
  {
    appData: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    dirName: Type.Optional(Type.String()),
    __template: Type.Optional(Type.String()),
    name: Type.String(),
    description: Type.String(),
    installed: Type.Optional(Type.Boolean()),
    type: Type.String(),
    title: Type.Optional(Type.String()),
    variant: Type.String(),
    category: Type.Optional(Type.String()),
    categories: Type.Array(Type.String()),
    logo: Type.String(),
    publisher: Type.String(),
    slug: Type.String(),
    url: Type.String(),
    email: Type.String(),
    locationOption: Type.Union([Type.Object({}), Type.Null()]),
  },
  { ref: 'Integration' },
)

export type Integration = Static<typeof IntegrationSchema>

export const PrimarySchema = Type.Object(
  {
    externalId: Type.String(),
    integration: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    primary: Type.Union([Type.Boolean(), Type.Null()]),
    readOnly: Type.Boolean(),
    email: Type.Optional(Type.String()),
    isSelected: Type.Boolean(),
    credentialId: Type.Number(),
    delegationCredentialId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Primary' },
)

export type Primary = Static<typeof PrimarySchema>

export const CalendarSchema = Type.Object(
  {
    externalId: Type.String(),
    integration: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    primary: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    readOnly: Type.Boolean(),
    email: Type.Optional(Type.String()),
    isSelected: Type.Boolean(),
    credentialId: Type.Number(),
    delegationCredentialId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Calendar' },
)

export type Calendar = Static<typeof CalendarSchema>

export const ConnectedCalendarSchema = Type.Object(
  {
    integration: IntegrationSchema,
    credentialId: Type.Number(),
    delegationCredentialId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary: Type.Optional(PrimarySchema),
    calendars: Type.Optional(Type.Array(CalendarSchema)),
  },
  { ref: 'ConnectedCalendar' },
)

export type ConnectedCalendar = Static<typeof ConnectedCalendarSchema>

export const DestinationCalendarSchema = Type.Object(
  {
    id: Type.Object({}),
    integration: Type.String(),
    externalId: Type.String(),
    primaryEmail: Type.Union([Type.String(), Type.Null()]),
    userId: Type.Union([Type.Number(), Type.Null()]),
    eventTypeId: Type.Union([Type.Number(), Type.Null()]),
    credentialId: Type.Union([Type.Number(), Type.Null()]),
    delegationCredentialId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary: Type.Optional(Type.Boolean()),
    readOnly: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String()),
    integrationTitle: Type.Optional(Type.String()),
  },
  { ref: 'DestinationCalendar' },
)

export type DestinationCalendar = Static<typeof DestinationCalendarSchema>

export const ConnectedCalendarsDataSchema = Type.Object(
  {
    connectedCalendars: Type.Array(ConnectedCalendarSchema),
    destinationCalendar: DestinationCalendarSchema,
  },
  { ref: 'ConnectedCalendarsData' },
)

export type ConnectedCalendarsData = Static<typeof ConnectedCalendarsDataSchema>

export const ConnectedCalendarsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ConnectedCalendarsDataSchema,
  },
  { ref: 'ConnectedCalendarsOutput' },
)

export type ConnectedCalendarsOutput = Static<typeof ConnectedCalendarsOutputSchema>

export const CreateCalendarCredentialsInputSchema = Type.Object(
  { username: Type.String(), password: Type.String() },
  { ref: 'CreateCalendarCredentialsInput' },
)

export type CreateCalendarCredentialsInput = Static<typeof CreateCalendarCredentialsInputSchema>

export const DeleteCalendarCredentialsInputBodyDtoSchema = Type.Object(
  {
    id: Type.Integer({
      description:
        'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
      examples: [10],
    }),
  },
  { ref: 'DeleteCalendarCredentialsInputBodyDto' },
)

export type DeleteCalendarCredentialsInputBodyDto = Static<
  typeof DeleteCalendarCredentialsInputBodyDtoSchema
>

export const DeletedCalendarCredentialsOutputDtoSchema = Type.Object(
  {
    id: Type.Number(),
    type: Type.String(),
    userId: Type.Union([Type.Number(), Type.Null()]),
    teamId: Type.Union([Type.Number(), Type.Null()]),
    appId: Type.Union([Type.String(), Type.Null()]),
    invalid: Type.Union([Type.Boolean(), Type.Null()]),
  },
  { ref: 'DeletedCalendarCredentialsOutputDto' },
)

export type DeletedCalendarCredentialsOutputDto = Static<
  typeof DeletedCalendarCredentialsOutputDtoSchema
>

export const DeletedCalendarCredentialsOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: DeletedCalendarCredentialsOutputDtoSchema,
  },
  { ref: 'DeletedCalendarCredentialsOutputResponseDto' },
)

export type DeletedCalendarCredentialsOutputResponseDto = Static<
  typeof DeletedCalendarCredentialsOutputResponseDtoSchema
>

export const BookingInputAddressLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `address` - it refers to address defined by the organizer.',
      examples: ['address'],
    }),
  },
  { ref: 'BookingInputAddressLocation_2024_08_13' },
)

export type BookingInputAddressLocation20240813 = Static<
  typeof BookingInputAddressLocation20240813Schema
>

export const BookingInputAttendeeAddressLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeeAddress`',
      examples: ['attendeeAddress'],
    }),
    address: Type.String({ examples: ['123 Example St, City, Country'] }),
  },
  { ref: 'BookingInputAttendeeAddressLocation_2024_08_13' },
)

export type BookingInputAttendeeAddressLocation20240813 = Static<
  typeof BookingInputAttendeeAddressLocation20240813Schema
>

export const BookingInputAttendeeDefinedLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeeDefined`',
      examples: ['attendeeDefined'],
    }),
    location: Type.String({ examples: ['321 Example St, City, Country'] }),
  },
  { ref: 'BookingInputAttendeeDefinedLocation_2024_08_13' },
)

export type BookingInputAttendeeDefinedLocation20240813 = Static<
  typeof BookingInputAttendeeDefinedLocation20240813Schema
>

export const BookingInputAttendeePhoneLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeePhone`',
      examples: ['attendeePhone'],
    }),
    phone: Type.String({ examples: ['+37120993151'] }),
  },
  { ref: 'BookingInputAttendeePhoneLocation_2024_08_13' },
)

export type BookingInputAttendeePhoneLocation20240813 = Static<
  typeof BookingInputAttendeePhoneLocation20240813Schema
>

export const BookingInputIntegrationLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `integration`',
      examples: ['integration'],
    }),
    integration: Type.Union(
      [
        Type.Literal('cal-video'),
        Type.Literal('google-meet'),
        Type.Literal('zoom'),
        Type.Literal('whereby-video'),
        Type.Literal('whatsapp-video'),
        Type.Literal('webex-video'),
        Type.Literal('telegram-video'),
        Type.Literal('tandem'),
        Type.Literal('sylaps-video'),
        Type.Literal('skype-video'),
        Type.Literal('sirius-video'),
        Type.Literal('signal-video'),
        Type.Literal('shimmer-video'),
        Type.Literal('salesroom-video'),
        Type.Literal('roam-video'),
        Type.Literal('riverside-video'),
        Type.Literal('ping-video'),
        Type.Literal('office365-video'),
        Type.Literal('mirotalk-video'),
        Type.Literal('jitsi'),
        Type.Literal('jelly-video'),
        Type.Literal('jelly-conferencing'),
        Type.Literal('huddle'),
        Type.Literal('facetime-video'),
        Type.Literal('element-call-video'),
        Type.Literal('eightxeight-video'),
        Type.Literal('discord-video'),
        Type.Literal('demodesk-video'),
        Type.Literal('campfire-video'),
      ],
      { examples: ['cal-video'] },
    ),
  },
  { ref: 'BookingInputIntegrationLocation_2024_08_13' },
)

export type BookingInputIntegrationLocation20240813 = Static<
  typeof BookingInputIntegrationLocation20240813Schema
>

export const BookingInputLinkLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `link` - it refers to link defined by the organizer.',
      examples: ['link'],
    }),
  },
  { ref: 'BookingInputLinkLocation_2024_08_13' },
)

export type BookingInputLinkLocation20240813 = Static<typeof BookingInputLinkLocation20240813Schema>

export const BookingInputPhoneLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
      examples: ['phone'],
    }),
  },
  { ref: 'BookingInputPhoneLocation_2024_08_13' },
)

export type BookingInputPhoneLocation20240813 = Static<
  typeof BookingInputPhoneLocation20240813Schema
>

export const BookingInputOrganizersDefaultAppLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only available for team event types and the only allowed value for type is `organizersDefaultApp` - it refers to the default app defined by the organizer.',
      examples: ['organizersDefaultApp'],
    }),
  },
  { ref: 'BookingInputOrganizersDefaultAppLocation_2024_08_13' },
)

export type BookingInputOrganizersDefaultAppLocation20240813 = Static<
  typeof BookingInputOrganizersDefaultAppLocation20240813Schema
>

export const ValidateBookingLocation20240813Schema = Type.Object(
  {},
  { ref: 'ValidateBookingLocation_2024_08_13' },
)

export type ValidateBookingLocation20240813 = Static<typeof ValidateBookingLocation20240813Schema>

export const CreateBookingAttendeeSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the attendee.', examples: ['John Doe'] }),
    timeZone: Type.String({
      description: 'The time zone of the attendee.',
      examples: ['America/New_York'],
    }),
    phoneNumber: Type.Optional(
      Type.String({
        description: 'The phone number of the attendee in international format.',
        examples: ['+919876543210'],
      }),
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        {
          description: 'The preferred language of the attendee. Used for booking confirmation.',
          examples: ['it'],
          default: 'en',
        },
      ),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email of the attendee.',
        examples: ['john.doe@example.com'],
      }),
    ),
  },
  { ref: 'CreateBookingAttendee' },
)

export type CreateBookingAttendee = Static<typeof CreateBookingAttendeeSchema>

export const RoutingSchema = Type.Object(
  {
    responseId: Type.Number({
      description: 'The ID of the routing form response that determined this booking assignment.',
      examples: [123],
    }),
    teamMemberIds: Type.Array(Type.Number(), {
      description: 'Array of team member IDs that were routed to handle this booking.',
      examples: [[101, 102]],
    }),
    teamMemberEmail: Type.Optional(
      Type.String({
        description: 'The email of the team member assigned to handle this booking.',
        examples: ['john.doe@example.com'],
      }),
    ),
    skipContactOwner: Type.Optional(
      Type.Boolean({
        description: 'Whether to skip contact owner assignment from CRM integration.',
        examples: [true],
      }),
    ),
    crmAppSlug: Type.Optional(
      Type.String({
        description: 'The CRM application slug for integration.',
        examples: ['salesforce'],
      }),
    ),
    crmOwnerRecordType: Type.Optional(
      Type.String({
        description: 'The CRM owner record type for contact assignment.',
        examples: ['Account'],
      }),
    ),
  },
  { ref: 'Routing' },
)

export type Routing = Static<typeof RoutingSchema>

export const CreateBookingInput20240813Schema = Type.Object(
  {
    start: Type.String({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
    attendee: CreateBookingAttendeeSchema,
    bookingFieldsResponses: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
          examples: [{ customField: 'customValue' }],
        },
      ),
    ),
    eventTypeId: Type.Optional(
      Type.Number({
        description:
          'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
        examples: [123],
      }),
    ),
    eventTypeSlug: Type.Optional(
      Type.String({
        description:
          'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
        examples: ['my-event-type'],
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
        examples: ['john-doe'],
      }),
    ),
    teamSlug: Type.Optional(
      Type.String({
        description:
          'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
        examples: ['john-doe'],
      }),
    ),
    organizationSlug: Type.Optional(
      Type.String({
        description:
          'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
        examples: ['acme-corp'],
      }),
    ),
    guests: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An optional list of guest emails attending the event.',
        examples: [['guest1@example.com', 'guest2@example.com']],
      }),
    ),
    meetingUrl: Type.Optional(
      Type.String({
        description:
          "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
        examples: ['https://example.com/meeting'],
        deprecated: true,
      }),
    ),
    location: Type.Optional(
      Type.Union(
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
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
          examples: [{ key: 'value' }],
        },
      ),
    ),
    lengthInMinutes: Type.Optional(
      Type.Number({
        description:
          'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
        examples: [30],
      }),
    ),
    routing: Type.Optional(RoutingSchema),
    emailVerificationCode: Type.Optional(
      Type.String({
        description:
          'Email verification code required when event type has email verification enabled.',
        examples: ['123456'],
      }),
    ),
  },
  { ref: 'CreateBookingInput_2024_08_13' },
)

export type CreateBookingInput20240813 = Static<typeof CreateBookingInput20240813Schema>

export const CreateRecurringBookingInput20240813Schema = Type.Object(
  {
    start: Type.String({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
    attendee: CreateBookingAttendeeSchema,
    bookingFieldsResponses: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
          examples: [{ customField: 'customValue' }],
        },
      ),
    ),
    eventTypeId: Type.Optional(
      Type.Number({
        description:
          'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
        examples: [123],
      }),
    ),
    eventTypeSlug: Type.Optional(
      Type.String({
        description:
          'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
        examples: ['my-event-type'],
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
        examples: ['john-doe'],
      }),
    ),
    teamSlug: Type.Optional(
      Type.String({
        description:
          'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
        examples: ['john-doe'],
      }),
    ),
    organizationSlug: Type.Optional(
      Type.String({
        description:
          'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
        examples: ['acme-corp'],
      }),
    ),
    guests: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An optional list of guest emails attending the event.',
        examples: [['guest1@example.com', 'guest2@example.com']],
      }),
    ),
    meetingUrl: Type.Optional(
      Type.String({
        description:
          "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
        examples: ['https://example.com/meeting'],
        deprecated: true,
      }),
    ),
    location: Type.Optional(
      Type.Union(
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
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
          examples: [{ key: 'value' }],
        },
      ),
    ),
    lengthInMinutes: Type.Optional(
      Type.Number({
        description:
          'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
        examples: [30],
      }),
    ),
    routing: Type.Optional(RoutingSchema),
    emailVerificationCode: Type.Optional(
      Type.String({
        description:
          'Email verification code required when event type has email verification enabled.',
        examples: ['123456'],
      }),
    ),
    recurrenceCount: Type.Optional(
      Type.Number({
        description:
          "The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than\n    event type recurrence count",
        examples: [5],
      }),
    ),
  },
  { ref: 'CreateRecurringBookingInput_2024_08_13' },
)

export type CreateRecurringBookingInput20240813 = Static<
  typeof CreateRecurringBookingInput20240813Schema
>

export const BookingHostSchema = Type.Object(
  {
    id: Type.Number({ examples: [1] }),
    name: Type.String({ examples: ['Jane Doe'] }),
    email: Type.String({ examples: ['jane100@example.com'] }),
    displayEmail: Type.String({
      description: 'Clean email for display purposes',
      examples: ['jane100@example.com'],
    }),
    username: Type.String({ examples: ['jane100'] }),
    timeZone: Type.String({ examples: ['America/Los_Angeles'] }),
  },
  { ref: 'BookingHost' },
)

export type BookingHost = Static<typeof BookingHostSchema>

export const EventTypeSchema = Type.Object(
  { id: Type.Number({ examples: [1] }), slug: Type.String({ examples: ['some-event'] }) },
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const BookingAttendeeSchema = Type.Object(
  {
    name: Type.String({ examples: ['John Doe'] }),
    email: Type.String({ examples: ['john@example.com'] }),
    displayEmail: Type.String({
      description: 'Clean email for display purposes',
      examples: ['john@example.com'],
    }),
    timeZone: Type.String({ examples: ['America/New_York'] }),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    absent: Type.Boolean({ examples: [false] }),
    phoneNumber: Type.Optional(Type.String({ examples: ['+1234567890'] })),
  },
  { ref: 'BookingAttendee' },
)

export type BookingAttendee = Static<typeof BookingAttendeeSchema>

export const BookingOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    uid: Type.String({ examples: ['booking_uid_123'] }),
    title: Type.String({ examples: ['Consultation'] }),
    description: Type.String({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
    hosts: Type.Array(BookingHostSchema),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
        Type.Literal('pending'),
      ],
      { examples: ['accepted'] },
    ),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelledByEmail: Type.Optional(Type.String({ examples: ['canceller@example.com'] })),
    reschedulingReason: Type.Optional(Type.String({ examples: ['User rescheduled the event'] })),
    rescheduledByEmail: Type.Optional(Type.String({ examples: ['rescheduler@example.com'] })),
    rescheduledFromUid: Type.Optional(
      Type.String({
        description: 'UID of the previous booking from which this booking was rescheduled.',
        examples: ['previous_uid_123'],
      }),
    ),
    rescheduledToUid: Type.Optional(
      Type.String({
        description: 'UID of the new booking to which this booking was rescheduled.',
        examples: ['new_uid_456'],
      }),
    ),
    start: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    end: Type.String({ examples: ['2024-08-13T16:30:00Z'] }),
    duration: Type.Number({ examples: [60] }),
    eventTypeId: Type.Number({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
    eventType: EventTypeSchema,
    meetingUrl: Type.Optional(
      Type.String({
        description: "Deprecated - rely on 'location' field instead.",
        examples: ['https://example.com/recurring-meeting'],
        deprecated: true,
      }),
    ),
    location: Type.String({ examples: ['https://example.com/meeting'] }),
    absentHost: Type.Boolean({ examples: [true] }),
    createdAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    updatedAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
    rating: Type.Optional(Type.Number({ examples: [4] })),
    icsUid: Type.Optional(
      Type.String({ description: 'UID of ICS event.', examples: ['ics_uid_123'] }),
    ),
    attendees: Type.Array(BookingAttendeeSchema),
    guests: Type.Optional(
      Type.Array(Type.String(), { examples: [['guest1@example.com', 'guest2@example.com']] }),
    ),
    bookingFieldsResponses: Type.Object(
      {},
      {
        description:
          'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
        examples: [{ customField: 'customValue' }],
      },
    ),
  },
  { ref: 'BookingOutput_2024_08_13' },
)

export type BookingOutput20240813 = Static<typeof BookingOutput20240813Schema>

export const RecurringBookingOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    uid: Type.String({ examples: ['booking_uid_123'] }),
    title: Type.String({ examples: ['Consultation'] }),
    description: Type.String({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
    hosts: Type.Array(BookingHostSchema),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
        Type.Literal('pending'),
      ],
      { examples: ['accepted'] },
    ),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelledByEmail: Type.Optional(Type.String({ examples: ['canceller@example.com'] })),
    reschedulingReason: Type.Optional(Type.String({ examples: ['User rescheduled the event'] })),
    rescheduledByEmail: Type.Optional(Type.String({ examples: ['rescheduler@example.com'] })),
    rescheduledFromUid: Type.Optional(
      Type.String({
        description: 'UID of the previous booking from which this booking was rescheduled.',
        examples: ['previous_uid_123'],
      }),
    ),
    rescheduledToUid: Type.Optional(
      Type.String({
        description: 'UID of the new booking to which this booking was rescheduled.',
        examples: ['new_uid_456'],
      }),
    ),
    start: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    end: Type.String({ examples: ['2024-08-13T16:30:00Z'] }),
    duration: Type.Number({ examples: [60] }),
    eventTypeId: Type.Number({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
    eventType: EventTypeSchema,
    meetingUrl: Type.Optional(
      Type.String({
        description: "Deprecated - rely on 'location' field instead.",
        examples: ['https://example.com/recurring-meeting'],
        deprecated: true,
      }),
    ),
    location: Type.String({ examples: ['https://example.com/meeting'] }),
    absentHost: Type.Boolean({ examples: [true] }),
    createdAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    updatedAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
    rating: Type.Optional(Type.Number({ examples: [4] })),
    icsUid: Type.Optional(
      Type.String({ description: 'UID of ICS event.', examples: ['ics_uid_123'] }),
    ),
    attendees: Type.Array(BookingAttendeeSchema),
    guests: Type.Optional(
      Type.Array(Type.String(), { examples: [['guest1@example.com', 'guest2@example.com']] }),
    ),
    bookingFieldsResponses: Type.Object(
      {},
      {
        description:
          'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
        examples: [{ customField: 'customValue' }],
      },
    ),
    recurringBookingUid: Type.String({ examples: ['recurring_uid_987'] }),
  },
  { ref: 'RecurringBookingOutput_2024_08_13' },
)

export type RecurringBookingOutput20240813 = Static<typeof RecurringBookingOutput20240813Schema>

export const SeatedAttendeeSchema = Type.Object(
  {
    name: Type.String({ examples: ['John Doe'] }),
    email: Type.String({ examples: ['john@example.com'] }),
    displayEmail: Type.String({
      description: 'Clean email for display purposes',
      examples: ['john@example.com'],
    }),
    timeZone: Type.String({ examples: ['America/New_York'] }),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    absent: Type.Boolean({ examples: [false] }),
    phoneNumber: Type.Optional(Type.String({ examples: ['+1234567890'] })),
    seatUid: Type.String({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
    bookingFieldsResponses: Type.Object(
      {},
      {
        description:
          'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
        examples: [{ customField: 'customValue' }],
      },
    ),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
  },
  { ref: 'SeatedAttendee' },
)

export type SeatedAttendee = Static<typeof SeatedAttendeeSchema>

export const CreateSeatedBookingOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    uid: Type.String({ examples: ['booking_uid_123'] }),
    title: Type.String({ examples: ['Consultation'] }),
    description: Type.String({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
    hosts: Type.Array(BookingHostSchema),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
        Type.Literal('pending'),
      ],
      { examples: ['accepted'] },
    ),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelledByEmail: Type.Optional(Type.String({ examples: ['canceller@example.com'] })),
    reschedulingReason: Type.Optional(Type.String({ examples: ['User rescheduled the event'] })),
    rescheduledByEmail: Type.Optional(Type.String({ examples: ['rescheduler@example.com'] })),
    rescheduledFromUid: Type.Optional(
      Type.String({
        description: 'UID of the previous booking from which this booking was rescheduled.',
        examples: ['previous_uid_123'],
      }),
    ),
    rescheduledToUid: Type.Optional(
      Type.String({
        description: 'UID of the new booking to which this booking was rescheduled.',
        examples: ['new_uid_456'],
      }),
    ),
    start: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    end: Type.String({ examples: ['2024-08-13T16:30:00Z'] }),
    duration: Type.Number({ examples: [60] }),
    eventTypeId: Type.Number({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
    eventType: EventTypeSchema,
    meetingUrl: Type.Optional(
      Type.String({
        description: "Deprecated - rely on 'location' field instead.",
        examples: ['https://example.com/recurring-meeting'],
        deprecated: true,
      }),
    ),
    location: Type.String({ examples: ['https://example.com/meeting'] }),
    absentHost: Type.Boolean({ examples: [true] }),
    createdAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    updatedAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
    rating: Type.Optional(Type.Number({ examples: [4] })),
    icsUid: Type.Optional(
      Type.String({ description: 'UID of ICS event.', examples: ['ics_uid_123'] }),
    ),
    seatUid: Type.String({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
    attendees: Type.Array(SeatedAttendeeSchema),
  },
  { ref: 'CreateSeatedBookingOutput_2024_08_13' },
)

export type CreateSeatedBookingOutput20240813 = Static<
  typeof CreateSeatedBookingOutput20240813Schema
>

export const CreateRecurringSeatedBookingOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    uid: Type.String({ examples: ['booking_uid_123'] }),
    title: Type.String({ examples: ['Consultation'] }),
    description: Type.String({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
    hosts: Type.Array(BookingHostSchema),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
        Type.Literal('pending'),
      ],
      { examples: ['accepted'] },
    ),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelledByEmail: Type.Optional(Type.String({ examples: ['canceller@example.com'] })),
    reschedulingReason: Type.Optional(Type.String({ examples: ['User rescheduled the event'] })),
    rescheduledByEmail: Type.Optional(Type.String({ examples: ['rescheduler@example.com'] })),
    rescheduledFromUid: Type.Optional(
      Type.String({
        description: 'UID of the previous booking from which this booking was rescheduled.',
        examples: ['previous_uid_123'],
      }),
    ),
    rescheduledToUid: Type.Optional(
      Type.String({
        description: 'UID of the new booking to which this booking was rescheduled.',
        examples: ['new_uid_456'],
      }),
    ),
    start: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    end: Type.String({ examples: ['2024-08-13T16:30:00Z'] }),
    duration: Type.Number({ examples: [60] }),
    eventTypeId: Type.Number({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
    eventType: EventTypeSchema,
    meetingUrl: Type.Optional(
      Type.String({
        description: "Deprecated - rely on 'location' field instead.",
        examples: ['https://example.com/recurring-meeting'],
        deprecated: true,
      }),
    ),
    location: Type.String({ examples: ['https://example.com/meeting'] }),
    absentHost: Type.Boolean({ examples: [true] }),
    createdAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    updatedAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
    rating: Type.Optional(Type.Number({ examples: [4] })),
    icsUid: Type.Optional(
      Type.String({ description: 'UID of ICS event.', examples: ['ics_uid_123'] }),
    ),
    seatUid: Type.String({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
    attendees: Type.Array(SeatedAttendeeSchema),
    recurringBookingUid: Type.String({ examples: ['recurring_uid_987'] }),
  },
  { ref: 'CreateRecurringSeatedBookingOutput_2024_08_13' },
)

export type CreateRecurringSeatedBookingOutput20240813 = Static<
  typeof CreateRecurringSeatedBookingOutput20240813Schema
>

export const CreateBookingOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union(
      [
        BookingOutput20240813Schema,
        Type.Array(RecurringBookingOutput20240813Schema),
        CreateSeatedBookingOutput20240813Schema,
        Type.Array(CreateRecurringSeatedBookingOutput20240813Schema),
      ],
      {
        description:
          'Booking data, which can be either a BookingOutput object or an array of RecurringBookingOutput objects',
      },
    ),
  },
  { ref: 'CreateBookingOutput_2024_08_13' },
)

export type CreateBookingOutput20240813 = Static<typeof CreateBookingOutput20240813Schema>

export const GetSeatedBookingOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    uid: Type.String({ examples: ['booking_uid_123'] }),
    title: Type.String({ examples: ['Consultation'] }),
    description: Type.String({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
    hosts: Type.Array(BookingHostSchema),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
        Type.Literal('pending'),
      ],
      { examples: ['accepted'] },
    ),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelledByEmail: Type.Optional(Type.String({ examples: ['canceller@example.com'] })),
    reschedulingReason: Type.Optional(Type.String({ examples: ['User rescheduled the event'] })),
    rescheduledByEmail: Type.Optional(Type.String({ examples: ['rescheduler@example.com'] })),
    rescheduledFromUid: Type.Optional(
      Type.String({
        description: 'UID of the previous booking from which this booking was rescheduled.',
        examples: ['previous_uid_123'],
      }),
    ),
    rescheduledToUid: Type.Optional(
      Type.String({
        description: 'UID of the new booking to which this booking was rescheduled.',
        examples: ['new_uid_456'],
      }),
    ),
    start: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    end: Type.String({ examples: ['2024-08-13T16:30:00Z'] }),
    duration: Type.Number({ examples: [60] }),
    eventTypeId: Type.Number({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
    eventType: EventTypeSchema,
    meetingUrl: Type.Optional(
      Type.String({
        description: "Deprecated - rely on 'location' field instead.",
        examples: ['https://example.com/recurring-meeting'],
        deprecated: true,
      }),
    ),
    location: Type.String({ examples: ['https://example.com/meeting'] }),
    absentHost: Type.Boolean({ examples: [true] }),
    createdAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    updatedAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
    rating: Type.Optional(Type.Number({ examples: [4] })),
    icsUid: Type.Optional(
      Type.String({ description: 'UID of ICS event.', examples: ['ics_uid_123'] }),
    ),
    attendees: Type.Array(SeatedAttendeeSchema),
  },
  { ref: 'GetSeatedBookingOutput_2024_08_13' },
)

export type GetSeatedBookingOutput20240813 = Static<typeof GetSeatedBookingOutput20240813Schema>

export const GetRecurringSeatedBookingOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    uid: Type.String({ examples: ['booking_uid_123'] }),
    title: Type.String({ examples: ['Consultation'] }),
    description: Type.String({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
    hosts: Type.Array(BookingHostSchema),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
        Type.Literal('pending'),
      ],
      { examples: ['accepted'] },
    ),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelledByEmail: Type.Optional(Type.String({ examples: ['canceller@example.com'] })),
    reschedulingReason: Type.Optional(Type.String({ examples: ['User rescheduled the event'] })),
    rescheduledByEmail: Type.Optional(Type.String({ examples: ['rescheduler@example.com'] })),
    rescheduledFromUid: Type.Optional(
      Type.String({
        description: 'UID of the previous booking from which this booking was rescheduled.',
        examples: ['previous_uid_123'],
      }),
    ),
    rescheduledToUid: Type.Optional(
      Type.String({
        description: 'UID of the new booking to which this booking was rescheduled.',
        examples: ['new_uid_456'],
      }),
    ),
    start: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    end: Type.String({ examples: ['2024-08-13T16:30:00Z'] }),
    duration: Type.Number({ examples: [60] }),
    eventTypeId: Type.Number({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
    eventType: EventTypeSchema,
    meetingUrl: Type.Optional(
      Type.String({
        description: "Deprecated - rely on 'location' field instead.",
        examples: ['https://example.com/recurring-meeting'],
        deprecated: true,
      }),
    ),
    location: Type.String({ examples: ['https://example.com/meeting'] }),
    absentHost: Type.Boolean({ examples: [true] }),
    createdAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    updatedAt: Type.String({ examples: ['2024-08-13T15:30:00Z'] }),
    metadata: Type.Optional(Type.Object({}, { examples: [{ key: 'value' }] })),
    rating: Type.Optional(Type.Number({ examples: [4] })),
    icsUid: Type.Optional(
      Type.String({ description: 'UID of ICS event.', examples: ['ics_uid_123'] }),
    ),
    attendees: Type.Array(SeatedAttendeeSchema),
    recurringBookingUid: Type.String({ examples: ['recurring_uid_987'] }),
  },
  { ref: 'GetRecurringSeatedBookingOutput_2024_08_13' },
)

export type GetRecurringSeatedBookingOutput20240813 = Static<
  typeof GetRecurringSeatedBookingOutput20240813Schema
>

export const GetBookingOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union(
      [
        BookingOutput20240813Schema,
        RecurringBookingOutput20240813Schema,
        Type.Array(RecurringBookingOutput20240813Schema),
        GetSeatedBookingOutput20240813Schema,
        GetRecurringSeatedBookingOutput20240813Schema,
        Type.Array(GetRecurringSeatedBookingOutput20240813Schema),
      ],
      {
        description:
          'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
      },
    ),
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'GetBookingOutput_2024_08_13' },
)

export type GetBookingOutput20240813 = Static<typeof GetBookingOutput20240813Schema>

export const RecordingItemSchema = Type.Object(
  {
    id: Type.String({ examples: ['1234567890'] }),
    roomName: Type.String({ examples: ['daily-video-room-123'] }),
    startTs: Type.Number({ examples: [1678901234] }),
    status: Type.String({ examples: ['completed'] }),
    maxParticipants: Type.Optional(Type.Number({ examples: [10] })),
    duration: Type.Number({ examples: [3600] }),
    shareToken: Type.String({ examples: ['share-token-123'] }),
    downloadLink: Type.Optional(
      Type.Union([
        Type.String({
          examples: ['https://cal-video-recordings.s3.us-east-2.amazonaws.com/meetco/123s'],
        }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(Type.Union([Type.String({ examples: ['Error message'] }), Type.Null()])),
  },
  { ref: 'RecordingItem' },
)

export type RecordingItem = Static<typeof RecordingItemSchema>

export const GetBookingRecordingsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    error: Type.Optional(Type.Object({})),
    data: Type.Array(RecordingItemSchema),
  },
  { ref: 'GetBookingRecordingsOutput' },
)

export type GetBookingRecordingsOutput = Static<typeof GetBookingRecordingsOutputSchema>

export const GetBookingTranscriptsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(Type.String(), {
      examples: [['https://transcript1.com', 'https://transcript2.com']],
    }),
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'GetBookingTranscriptsOutput' },
)

export type GetBookingTranscriptsOutput = Static<typeof GetBookingTranscriptsOutputSchema>

export const PaginationMetaDtoSchema = Type.Object(
  {
    totalItems: Type.Number({
      minimum: 0,
      description:
        'The total number of items available across all pages, matching the query criteria.',
      examples: [123],
    }),
    remainingItems: Type.Number({
      minimum: 0,
      description:
        'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
      examples: [103],
    }),
    returnedItems: Type.Number({
      description: 'The number of items returned in the current page.',
      examples: [10],
    }),
    itemsPerPage: Type.Number({
      minimum: 1,
      description: 'The maximum number of items requested per page.',
      examples: [10],
    }),
    currentPage: Type.Number({
      minimum: 1,
      description: 'The current page number being returned.',
      examples: [2],
    }),
    totalPages: Type.Number({
      minimum: 0,
      description: 'The total number of pages available.',
      examples: [13],
    }),
    hasNextPage: Type.Boolean({
      description: 'Indicates if there is a subsequent page available after the current one.',
      examples: [true],
    }),
    hasPreviousPage: Type.Boolean({
      description: 'Indicates if there is a preceding page available before the current one.',
      examples: [true],
    }),
  },
  { ref: 'PaginationMetaDto' },
)

export type PaginationMetaDto = Static<typeof PaginationMetaDtoSchema>

export const GetBookingsOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(
      Type.Union([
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
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'GetBookingsOutput_2024_08_13' },
)

export type GetBookingsOutput20240813 = Static<typeof GetBookingsOutput20240813Schema>

export const RescheduleBookingInput20240813Schema = Type.Object(
  {
    start: Type.String({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
    rescheduledBy: Type.Optional(
      Type.String({
        description:
          'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
      }),
    ),
    reschedulingReason: Type.Optional(
      Type.String({
        description: 'Reason for rescheduling the booking',
        examples: ['User requested reschedule'],
      }),
    ),
    emailVerificationCode: Type.Optional(
      Type.String({
        description:
          'Email verification code required when event type has email verification enabled.',
        examples: ['123456'],
      }),
    ),
  },
  { ref: 'RescheduleBookingInput_2024_08_13' },
)

export type RescheduleBookingInput20240813 = Static<typeof RescheduleBookingInput20240813Schema>

export const RescheduleSeatedBookingInput20240813Schema = Type.Object(
  {
    start: Type.String({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
    rescheduledBy: Type.Optional(
      Type.String({
        description:
          'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
      }),
    ),
    seatUid: Type.String({
      description: 'Uid of the specific seat within booking.',
      examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'],
    }),
    emailVerificationCode: Type.Optional(
      Type.String({
        description:
          'Email verification code required when event type has email verification enabled.',
        examples: ['123456'],
      }),
    ),
  },
  { ref: 'RescheduleSeatedBookingInput_2024_08_13' },
)

export type RescheduleSeatedBookingInput20240813 = Static<
  typeof RescheduleSeatedBookingInput20240813Schema
>

export const RescheduleBookingOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union(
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
  },
  { ref: 'RescheduleBookingOutput_2024_08_13' },
)

export type RescheduleBookingOutput20240813 = Static<typeof RescheduleBookingOutput20240813Schema>

export const CancelBookingInput20240813Schema = Type.Object(
  {
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
    cancelSubsequentBookings: Type.Optional(
      Type.Boolean({
        description:
          'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
      }),
    ),
  },
  { ref: 'CancelBookingInput_2024_08_13' },
)

export type CancelBookingInput20240813 = Static<typeof CancelBookingInput20240813Schema>

export const CancelSeatedBookingInput20240813Schema = Type.Object(
  {
    seatUid: Type.String({
      description: 'Uid of the specific seat within booking.',
      examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'],
    }),
    cancellationReason: Type.Optional(Type.String({ examples: ['User requested cancellation'] })),
  },
  { ref: 'CancelSeatedBookingInput_2024_08_13' },
)

export type CancelSeatedBookingInput20240813 = Static<typeof CancelSeatedBookingInput20240813Schema>

export const CancelBookingOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union(
      [
        BookingOutput20240813Schema,
        RecurringBookingOutput20240813Schema,
        Type.Array(RecurringBookingOutput20240813Schema),
        GetSeatedBookingOutput20240813Schema,
        GetRecurringSeatedBookingOutput20240813Schema,
        Type.Array(GetRecurringSeatedBookingOutput20240813Schema),
      ],
      {
        description:
          'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
      },
    ),
  },
  { ref: 'CancelBookingOutput_2024_08_13' },
)

export type CancelBookingOutput20240813 = Static<typeof CancelBookingOutput20240813Schema>

export const MarkAbsentAttendeeSchema = Type.Object(
  { email: Type.String(), absent: Type.Boolean() },
  { ref: 'MarkAbsentAttendee' },
)

export type MarkAbsentAttendee = Static<typeof MarkAbsentAttendeeSchema>

export const MarkAbsentBookingInput20240813Schema = Type.Object(
  {
    host: Type.Optional(
      Type.Boolean({ description: 'Whether the host was absent', examples: [false] }),
    ),
    attendees: Type.Optional(Type.Array(MarkAbsentAttendeeSchema)),
  },
  { ref: 'MarkAbsentBookingInput_2024_08_13' },
)

export type MarkAbsentBookingInput20240813 = Static<typeof MarkAbsentBookingInput20240813Schema>

export const MarkAbsentBookingOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union([BookingOutput20240813Schema, RecurringBookingOutput20240813Schema], {
      description:
        'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    }),
  },
  { ref: 'MarkAbsentBookingOutput_2024_08_13' },
)

export type MarkAbsentBookingOutput20240813 = Static<typeof MarkAbsentBookingOutput20240813Schema>

export const ReassignedToDtoSchema = Type.Object(
  {
    id: Type.Number({ examples: [123] }),
    name: Type.String({ examples: ['John Doe'] }),
    email: Type.String({ examples: ['john.doe@example.com'] }),
    displayEmail: Type.String({
      description: 'Clean email for display purposes',
      examples: ['john.doe@example.com'],
    }),
  },
  { ref: 'ReassignedToDto' },
)

export type ReassignedToDto = Static<typeof ReassignedToDtoSchema>

export const ReassignBookingOutput20240813Schema = Type.Cyclic(
  {
    ReassignBookingOutput20240813Schema: Type.Object({
      status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
        examples: ['success'],
      }),
      data: Type.Union([Type.Ref('ReassignBookingOutput20240813Schema')], {
        description:
          'Booking data, which can be either a ReassignAutoBookingOutput object or a ReassignManualBookingOutput object',
      }),
    }),
  },
  'ReassignBookingOutput20240813Schema',
  { ref: 'ReassignBookingOutput_2024_08_13' },
)

export type ReassignBookingOutput20240813 = Static<typeof ReassignBookingOutput20240813Schema>

export const ReassignToUserBookingInput20240813Schema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description: 'Reason for reassigning the booking',
        examples: ['Host has to take another call'],
      }),
    ),
  },
  { ref: 'ReassignToUserBookingInput_2024_08_13' },
)

export type ReassignToUserBookingInput20240813 = Static<
  typeof ReassignToUserBookingInput20240813Schema
>

export const DeclineBookingInput20240813Schema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description: 'Reason for declining a booking that requires a confirmation',
        examples: ['Host has to take another call'],
      }),
    ),
  },
  { ref: 'DeclineBookingInput_2024_08_13' },
)

export type DeclineBookingInput20240813 = Static<typeof DeclineBookingInput20240813Schema>

export const CalendarLinkSchema = Type.Object(
  {
    label: Type.String({ description: 'The label of the calendar link' }),
    link: Type.String({ description: 'The link to the calendar' }),
  },
  { ref: 'CalendarLink' },
)

export type CalendarLink = Static<typeof CalendarLinkSchema>

export const CalendarLinksOutput20240813Schema = Type.Object(
  {
    status: Type.Object(
      {},
      {
        description: "The status of the request, always 'success' for successful responses",
        examples: ['success'],
      },
    ),
    data: Type.Array(CalendarLinkSchema, { description: 'Calendar links for the booking' }),
  },
  { ref: 'CalendarLinksOutput_2024_08_13' },
)

export type CalendarLinksOutput20240813 = Static<typeof CalendarLinksOutput20240813Schema>

export const BookingReferenceSchema = Type.Object(
  {
    type: Type.String({ description: 'The type of the booking reference' }),
    eventUid: Type.String({ description: 'The event uid of the booking' }),
    destinationCalendarId: Type.Union([
      Type.String({ description: 'The id of the calendar the event is created in' }),
      Type.Null(),
    ]),
    id: Type.Number({ description: 'The id of the booking reference' }),
  },
  { ref: 'BookingReference' },
)

export type BookingReference = Static<typeof BookingReferenceSchema>

export const BookingReferencesOutput20240813Schema = Type.Object(
  {
    status: Type.Object(
      {},
      {
        description: "The status of the request, always 'success' for successful responses",
        examples: ['success'],
      },
    ),
    data: Type.Array(BookingReferenceSchema, { description: 'Booking References' }),
  },
  { ref: 'BookingReferencesOutput_2024_08_13' },
)

export type BookingReferencesOutput20240813 = Static<typeof BookingReferencesOutput20240813Schema>

export const CalMeetingParticipantSchema = Type.Object(
  {
    userId: Type.Union([Type.String({ examples: ['user123'] }), Type.Null()]),
    userName: Type.Union([Type.String({ examples: ['John Doe'] }), Type.Null()]),
    joinTime: Type.Number({ examples: [1678901234] }),
    duration: Type.Number({ examples: [3600] }),
  },
  { ref: 'CalMeetingParticipant' },
)

export type CalMeetingParticipant = Static<typeof CalMeetingParticipantSchema>

export const CalMeetingSessionSchema = Type.Object(
  {
    id: Type.String({ examples: ['session123'] }),
    room: Type.String({ examples: ['daily-video-room-123'] }),
    startTime: Type.Number({ examples: [1678901234] }),
    duration: Type.Number({ examples: [3600] }),
    ongoing: Type.Boolean({ examples: [false] }),
    maxParticipants: Type.Number({ examples: [10] }),
    participants: Type.Array(CalMeetingParticipantSchema),
  },
  { ref: 'CalMeetingSession' },
)

export type CalMeetingSession = Static<typeof CalMeetingSessionSchema>

export const GetBookingVideoSessionsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(CalMeetingSessionSchema),
    error: Type.Optional(Type.Object({})),
  },
  { ref: 'GetBookingVideoSessionsOutput' },
)

export type GetBookingVideoSessionsOutput = Static<typeof GetBookingVideoSessionsOutputSchema>

export const BookingAttendeeWithId20240813Schema = Type.Object(
  {
    name: Type.String({ examples: ['John Doe'] }),
    email: Type.String({ examples: ['john@example.com'] }),
    displayEmail: Type.String({
      description: 'Clean email for display purposes',
      examples: ['john@example.com'],
    }),
    timeZone: Type.String({ examples: ['America/New_York'] }),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    absent: Type.Boolean({ examples: [false] }),
    phoneNumber: Type.Optional(Type.String({ examples: ['+1234567890'] })),
    id: Type.Number({ examples: [251] }),
  },
  { ref: 'BookingAttendeeWithId_2024_08_13' },
)

export type BookingAttendeeWithId20240813 = Static<typeof BookingAttendeeWithId20240813Schema>

export const GetBookingAttendeesOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(BookingAttendeeWithId20240813Schema),
  },
  { ref: 'GetBookingAttendeesOutput_2024_08_13' },
)

export type GetBookingAttendeesOutput20240813 = Static<
  typeof GetBookingAttendeesOutput20240813Schema
>

export const GetBookingAttendeeOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: BookingAttendeeWithId20240813Schema,
  },
  { ref: 'GetBookingAttendeeOutput_2024_08_13' },
)

export type GetBookingAttendeeOutput20240813 = Static<typeof GetBookingAttendeeOutput20240813Schema>

export const AddAttendeeInput20240813Schema = Type.Object(
  {
    name: Type.String({ description: 'The name of the attendee.', examples: ['John Doe'] }),
    timeZone: Type.String({
      description: 'The time zone of the attendee.',
      examples: ['America/New_York'],
    }),
    phoneNumber: Type.Optional(
      Type.String({
        description: 'The phone number of the attendee in international format.',
        examples: ['+919876543210'],
      }),
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        {
          description: 'The preferred language of the attendee. Used for booking confirmation.',
          examples: ['it'],
          default: 'en',
        },
      ),
    ),
    email: Type.String({
      description: 'The email of the attendee.',
      examples: ['john.doe@example.com'],
    }),
  },
  { ref: 'AddAttendeeInput_2024_08_13' },
)

export type AddAttendeeInput20240813 = Static<typeof AddAttendeeInput20240813Schema>

export const BookingAttendeeOutput20240813Schema = Type.Object(
  {
    name: Type.String({ examples: ['John Doe'] }),
    email: Type.String({ examples: ['john@example.com'] }),
    displayEmail: Type.String({
      description: 'Clean email for display purposes',
      examples: ['john@example.com'],
    }),
    timeZone: Type.String({ examples: ['America/New_York'] }),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        { examples: ['en'] },
      ),
    ),
    absent: Type.Boolean({ examples: [false] }),
    phoneNumber: Type.Optional(Type.String({ examples: ['+1234567890'] })),
    id: Type.Number({ examples: [251] }),
    bookingId: Type.Number({ examples: [313] }),
  },
  { ref: 'BookingAttendeeOutput_2024_08_13' },
)

export type BookingAttendeeOutput20240813 = Static<typeof BookingAttendeeOutput20240813Schema>

export const AddAttendeeOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: BookingAttendeeOutput20240813Schema,
  },
  { ref: 'AddAttendeeOutput_2024_08_13' },
)

export type AddAttendeeOutput20240813 = Static<typeof AddAttendeeOutput20240813Schema>

export const RemovedAttendeeOutput20240813Schema = Type.Object(
  {
    id: Type.Number({ description: 'The ID of the attendee.', examples: [123] }),
    bookingId: Type.Number({ description: 'The ID of the booking.', examples: [456] }),
    name: Type.String({ description: 'The name of the attendee.', examples: ['John Doe'] }),
    email: Type.String({
      description: 'The email of the attendee.',
      examples: ['john.doe@example.com'],
    }),
    timeZone: Type.String({
      description: 'The time zone of the attendee.',
      examples: ['America/New_York'],
    }),
  },
  { ref: 'RemovedAttendeeOutput_2024_08_13' },
)

export type RemovedAttendeeOutput20240813 = Static<typeof RemovedAttendeeOutput20240813Schema>

export const RemoveAttendeeOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: RemovedAttendeeOutput20240813Schema,
  },
  { ref: 'RemoveAttendeeOutput_2024_08_13' },
)

export type RemoveAttendeeOutput20240813 = Static<typeof RemoveAttendeeOutput20240813Schema>

export const GuestSchema = Type.Object(
  {
    email: Type.String({
      description: 'The email of the guest.',
      examples: ['john.doe@example.com'],
    }),
    name: Type.Optional(
      Type.String({ description: 'The name of the guest.', examples: ['John Doe'] }),
    ),
    timeZone: Type.Optional(
      Type.String({ description: 'The time zone of the guest.', examples: ['America/New_York'] }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description: 'The phone number of the guest in international format.',
        examples: ['+919876543210'],
      }),
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar'),
          Type.Literal('ca'),
          Type.Literal('de'),
          Type.Literal('es'),
          Type.Literal('eu'),
          Type.Literal('he'),
          Type.Literal('id'),
          Type.Literal('ja'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ro'),
          Type.Literal('sr'),
          Type.Literal('th'),
          Type.Literal('vi'),
          Type.Literal('az'),
          Type.Literal('cs'),
          Type.Literal('el'),
          Type.Literal('es-419'),
          Type.Literal('fi'),
          Type.Literal('hr'),
          Type.Literal('it'),
          Type.Literal('km'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('zh-CN'),
          Type.Literal('bg'),
          Type.Literal('da'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fr'),
          Type.Literal('hu'),
          Type.Literal('iw'),
          Type.Literal('ko'),
          Type.Literal('no'),
          Type.Literal('pt-BR'),
          Type.Literal('sk'),
          Type.Literal('ta'),
          Type.Literal('uk'),
          Type.Literal('zh-TW'),
          Type.Literal('bn'),
        ],
        {
          description: 'The preferred language of the guest. Used for booking confirmation.',
          examples: ['it'],
          default: 'en',
        },
      ),
    ),
  },
  { ref: 'Guest' },
)

export type Guest = Static<typeof GuestSchema>

export const AddGuestsInput20240813Schema = Type.Object(
  {
    guests: Type.Array(GuestSchema, {
      description: 'Array of guests to add to the booking. Maximum 10 guests per request.',
      examples: [
        [
          { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
          { email: 'jane.smith@example.com', name: 'Jane Smith' },
        ],
      ],
    }),
  },
  { ref: 'AddGuestsInput_2024_08_13' },
)

export type AddGuestsInput20240813 = Static<typeof AddGuestsInput20240813Schema>

export const AddGuestsOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union(
      [
        BookingOutput20240813Schema,
        RecurringBookingOutput20240813Schema,
        Type.Array(RecurringBookingOutput20240813Schema),
        GetSeatedBookingOutput20240813Schema,
        GetRecurringSeatedBookingOutput20240813Schema,
        Type.Array(GetRecurringSeatedBookingOutput20240813Schema),
      ],
      {
        description:
          'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
      },
    ),
  },
  { ref: 'AddGuestsOutput_2024_08_13' },
)

export type AddGuestsOutput20240813 = Static<typeof AddGuestsOutput20240813Schema>

export const UpdateInputAddressLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `address` - it refers to address defined by the organizer.',
      examples: ['address'],
    }),
    address: Type.String({ examples: ['123 Example St, City, Country'] }),
  },
  { ref: 'UpdateInputAddressLocation_2024_08_13' },
)

export type UpdateInputAddressLocation20240813 = Static<
  typeof UpdateInputAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeAddressLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeeAddress`',
      examples: ['attendeeAddress'],
    }),
    address: Type.String({ examples: ['123 Example St, City, Country'] }),
  },
  { ref: 'UpdateBookingInputAttendeeAddressLocation_2024_08_13' },
)

export type UpdateBookingInputAttendeeAddressLocation20240813 = Static<
  typeof UpdateBookingInputAttendeeAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeDefinedLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeeDefined`',
      examples: ['attendeeDefined'],
    }),
    location: Type.String({ examples: ['321 Example St, City, Country'] }),
  },
  { ref: 'UpdateBookingInputAttendeeDefinedLocation_2024_08_13' },
)

export type UpdateBookingInputAttendeeDefinedLocation20240813 = Static<
  typeof UpdateBookingInputAttendeeDefinedLocation20240813Schema
>

export const UpdateBookingInputAttendeePhoneLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `attendeePhone`',
      examples: ['attendeePhone'],
    }),
    phone: Type.String({ examples: ['+37120993151'] }),
  },
  { ref: 'UpdateBookingInputAttendeePhoneLocation_2024_08_13' },
)

export type UpdateBookingInputAttendeePhoneLocation20240813 = Static<
  typeof UpdateBookingInputAttendeePhoneLocation20240813Schema
>

export const UpdateBookingInputLinkLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `link` - it refers to link defined by the organizer.',
      examples: ['link'],
    }),
    link: Type.String({ examples: ['https://meet.google.com/txi-fein-xyz'] }),
  },
  { ref: 'UpdateBookingInputLinkLocation_2024_08_13' },
)

export type UpdateBookingInputLinkLocation20240813 = Static<
  typeof UpdateBookingInputLinkLocation20240813Schema
>

export const UpdateBookingInputPhoneLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description:
        'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
      examples: ['phone'],
    }),
    phone: Type.String({ examples: ['+37120993151'] }),
  },
  { ref: 'UpdateBookingInputPhoneLocation_2024_08_13' },
)

export type UpdateBookingInputPhoneLocation20240813 = Static<
  typeof UpdateBookingInputPhoneLocation20240813Schema
>

export const UpdateBookingInputIntegrationLocation20240813Schema = Type.Object(
  {
    type: Type.String({
      description: 'only allowed value for type is `integration`',
      examples: ['integration'],
    }),
    integration: Type.Union(
      [
        Type.Literal('cal-video'),
        Type.Literal('google-meet'),
        Type.Literal('zoom'),
        Type.Literal('whereby-video'),
        Type.Literal('whatsapp-video'),
        Type.Literal('webex-video'),
        Type.Literal('telegram-video'),
        Type.Literal('tandem'),
        Type.Literal('sylaps-video'),
        Type.Literal('skype-video'),
        Type.Literal('sirius-video'),
        Type.Literal('signal-video'),
        Type.Literal('shimmer-video'),
        Type.Literal('salesroom-video'),
        Type.Literal('roam-video'),
        Type.Literal('riverside-video'),
        Type.Literal('ping-video'),
        Type.Literal('office365-video'),
        Type.Literal('mirotalk-video'),
        Type.Literal('jitsi'),
        Type.Literal('jelly-video'),
        Type.Literal('jelly-conferencing'),
        Type.Literal('huddle'),
        Type.Literal('facetime-video'),
        Type.Literal('element-call-video'),
        Type.Literal('eightxeight-video'),
        Type.Literal('discord-video'),
        Type.Literal('demodesk-video'),
        Type.Literal('campfire-video'),
      ],
      { examples: ['cal-video'] },
    ),
  },
  { ref: 'UpdateBookingInputIntegrationLocation_2024_08_13' },
)

export type UpdateBookingInputIntegrationLocation20240813 = Static<
  typeof UpdateBookingInputIntegrationLocation20240813Schema
>

export const UpdateBookingLocationInput20240813Schema = Type.Object(
  {
    location: Type.Optional(
      Type.Union(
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
  },
  { ref: 'UpdateBookingLocationInput_2024_08_13' },
)

export type UpdateBookingLocationInput20240813 = Static<
  typeof UpdateBookingLocationInput20240813Schema
>

export const UpdateBookingLocationOutput20240813Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Union(
      [
        BookingOutput20240813Schema,
        RecurringBookingOutput20240813Schema,
        Type.Array(RecurringBookingOutput20240813Schema),
        GetSeatedBookingOutput20240813Schema,
        GetRecurringSeatedBookingOutput20240813Schema,
        Type.Array(GetRecurringSeatedBookingOutput20240813Schema),
      ],
      {
        description:
          'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
      },
    ),
  },
  { ref: 'UpdateBookingLocationOutput_2024_08_13' },
)

export type UpdateBookingLocationOutput20240813 = Static<
  typeof UpdateBookingLocationOutput20240813Schema
>

export const ReserveSlotInput20240904Schema = Type.Object(
  {
    eventTypeId: Type.Number({
      description: 'The ID of the event type for which slot should be reserved.',
      examples: [1],
    }),
    slotStart: Type.String({
      description: 'ISO 8601 datestring in UTC timezone representing available slot.',
      examples: ['2024-09-04T09:00:00Z'],
    }),
    slotDuration: Type.Optional(
      Type.Number({
        description:
          "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
        examples: ['30'],
      }),
    ),
    reservationDuration: Type.Optional(
      Type.Number({
        description:
          'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
        examples: [5],
      }),
    ),
  },
  { ref: 'ReserveSlotInput_2024_09_04' },
)

export type ReserveSlotInput20240904 = Static<typeof ReserveSlotInput20240904Schema>

export const ReserveSlotOutput20240904Schema = Type.Object(
  {
    eventTypeId: Type.Number({
      description: 'The ID of the event type for which slot was reserved.',
      examples: [1],
    }),
    slotStart: Type.String({
      description: 'ISO 8601 datestring in UTC timezone representing available slot.',
      examples: ['2024-09-04T09:00:00Z'],
    }),
    slotEnd: Type.String({
      description: 'ISO 8601 datestring in UTC timezone representing slot end.',
      examples: ['2024-09-04T10:00:00Z'],
    }),
    slotDuration: Type.Number({
      description:
        "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
      examples: ['30'],
    }),
    reservationUid: Type.String({
      description:
        'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
      examples: ['e84be5a3-4696-49e3-acc7-b2f3999c3b94'],
    }),
    reservationDuration: Type.Number({
      description:
        'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
      examples: [5],
    }),
    reservationUntil: Type.String({
      description:
        'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
      examples: ['2023-09-04T10:00:00Z'],
    }),
  },
  { ref: 'ReserveSlotOutput_2024_09_04' },
)

export type ReserveSlotOutput20240904 = Static<typeof ReserveSlotOutput20240904Schema>

export const ReserveSlotOutputResponse20240904Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ReserveSlotOutput20240904Schema,
  },
  { ref: 'ReserveSlotOutputResponse_2024_09_04' },
)

export type ReserveSlotOutputResponse20240904 = Static<
  typeof ReserveSlotOutputResponse20240904Schema
>

export const GetReservedSlotOutput20240904Schema = Type.Cyclic(
  {
    GetReservedSlotOutput20240904Schema: Type.Object({
      status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
        examples: ['success'],
      }),
      data: Type.Union([Type.Ref('GetReservedSlotOutput20240904Schema'), Type.Null()]),
    }),
  },
  'GetReservedSlotOutput20240904Schema',
  { ref: 'GetReservedSlotOutput_2024_09_04' },
)

export type GetReservedSlotOutput20240904 = Static<typeof GetReservedSlotOutput20240904Schema>

export const CreateWebhookInputDtoSchema = Type.Object(
  {
    payloadTemplate: Type.Optional(
      Type.String({
        description:
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        examples: [
          '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
        ],
      }),
    ),
    active: Type.Boolean(),
    subscriberUrl: Type.String(),
    triggers: Type.Array(
      Type.Union([
        Type.Literal('BOOKING_CREATED'),
        Type.Literal('BOOKING_PAYMENT_INITIATED'),
        Type.Literal('BOOKING_PAID'),
        Type.Literal('BOOKING_RESCHEDULED'),
        Type.Literal('BOOKING_REQUESTED'),
        Type.Literal('BOOKING_CANCELLED'),
        Type.Literal('BOOKING_REJECTED'),
        Type.Literal('BOOKING_NO_SHOW_UPDATED'),
        Type.Literal('FORM_SUBMITTED'),
        Type.Literal('MEETING_ENDED'),
        Type.Literal('MEETING_STARTED'),
        Type.Literal('RECORDING_READY'),
        Type.Literal('INSTANT_MEETING'),
        Type.Literal('RECORDING_TRANSCRIPTION_GENERATED'),
        Type.Literal('OOO_CREATED'),
        Type.Literal('AFTER_HOSTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('AFTER_GUESTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('FORM_SUBMITTED_NO_EVENT'),
        Type.Literal('DELEGATION_CREDENTIAL_ERROR'),
        Type.Literal('WRONG_ASSIGNMENT_REPORT'),
      ]),
      {
        examples: [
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
      },
    ),
    secret: Type.Optional(Type.String()),
    version: Type.Optional(
      Type.Literal('2021-10-20', {
        description: 'The version of the webhook',
        examples: ['2021-10-20'],
      }),
    ),
  },
  { ref: 'CreateWebhookInputDto' },
)

export type CreateWebhookInputDto = Static<typeof CreateWebhookInputDtoSchema>

export const UserWebhookOutputDtoSchema = Type.Object(
  {
    payloadTemplate: Type.String({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
    triggers: Type.Array(
      Type.Union([
        Type.Literal('BOOKING_CREATED'),
        Type.Literal('BOOKING_PAYMENT_INITIATED'),
        Type.Literal('BOOKING_PAID'),
        Type.Literal('BOOKING_RESCHEDULED'),
        Type.Literal('BOOKING_REQUESTED'),
        Type.Literal('BOOKING_CANCELLED'),
        Type.Literal('BOOKING_REJECTED'),
        Type.Literal('BOOKING_NO_SHOW_UPDATED'),
        Type.Literal('FORM_SUBMITTED'),
        Type.Literal('MEETING_ENDED'),
        Type.Literal('MEETING_STARTED'),
        Type.Literal('RECORDING_READY'),
        Type.Literal('INSTANT_MEETING'),
        Type.Literal('RECORDING_TRANSCRIPTION_GENERATED'),
        Type.Literal('OOO_CREATED'),
        Type.Literal('AFTER_HOSTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('AFTER_GUESTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('FORM_SUBMITTED_NO_EVENT'),
        Type.Literal('DELEGATION_CREDENTIAL_ERROR'),
        Type.Literal('WRONG_ASSIGNMENT_REPORT'),
      ]),
    ),
    userId: Type.Number(),
    id: Type.Number(),
    subscriberUrl: Type.String(),
    active: Type.Boolean(),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'UserWebhookOutputDto' },
)

export type UserWebhookOutputDto = Static<typeof UserWebhookOutputDtoSchema>

export const UserWebhookOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: UserWebhookOutputDtoSchema,
  },
  { ref: 'UserWebhookOutputResponseDto' },
)

export type UserWebhookOutputResponseDto = Static<typeof UserWebhookOutputResponseDtoSchema>

export const UpdateWebhookInputDtoSchema = Type.Object(
  {
    payloadTemplate: Type.Optional(
      Type.String({
        description:
          'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
        examples: [
          '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
        ],
      }),
    ),
    active: Type.Optional(Type.Boolean()),
    subscriberUrl: Type.Optional(Type.String()),
    triggers: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BOOKING_CREATED'),
          Type.Literal('BOOKING_PAYMENT_INITIATED'),
          Type.Literal('BOOKING_PAID'),
          Type.Literal('BOOKING_RESCHEDULED'),
          Type.Literal('BOOKING_REQUESTED'),
          Type.Literal('BOOKING_CANCELLED'),
          Type.Literal('BOOKING_REJECTED'),
          Type.Literal('BOOKING_NO_SHOW_UPDATED'),
          Type.Literal('FORM_SUBMITTED'),
          Type.Literal('MEETING_ENDED'),
          Type.Literal('MEETING_STARTED'),
          Type.Literal('RECORDING_READY'),
          Type.Literal('INSTANT_MEETING'),
          Type.Literal('RECORDING_TRANSCRIPTION_GENERATED'),
          Type.Literal('OOO_CREATED'),
          Type.Literal('AFTER_HOSTS_CAL_VIDEO_NO_SHOW'),
          Type.Literal('AFTER_GUESTS_CAL_VIDEO_NO_SHOW'),
          Type.Literal('FORM_SUBMITTED_NO_EVENT'),
          Type.Literal('DELEGATION_CREDENTIAL_ERROR'),
          Type.Literal('WRONG_ASSIGNMENT_REPORT'),
        ]),
        {
          examples: [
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
        },
      ),
    ),
    secret: Type.Optional(Type.String()),
    version: Type.Optional(
      Type.Literal('2021-10-20', {
        description: 'The version of the webhook',
        examples: ['2021-10-20'],
      }),
    ),
  },
  { ref: 'UpdateWebhookInputDto' },
)

export type UpdateWebhookInputDto = Static<typeof UpdateWebhookInputDtoSchema>

export const UserWebhooksOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(UserWebhookOutputDtoSchema),
  },
  { ref: 'UserWebhooksOutputResponseDto' },
)

export type UserWebhooksOutputResponseDto = Static<typeof UserWebhooksOutputResponseDtoSchema>

export const EventTypeWebhookOutputDtoSchema = Type.Object(
  {
    payloadTemplate: Type.String({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
    triggers: Type.Array(
      Type.Union([
        Type.Literal('BOOKING_CREATED'),
        Type.Literal('BOOKING_PAYMENT_INITIATED'),
        Type.Literal('BOOKING_PAID'),
        Type.Literal('BOOKING_RESCHEDULED'),
        Type.Literal('BOOKING_REQUESTED'),
        Type.Literal('BOOKING_CANCELLED'),
        Type.Literal('BOOKING_REJECTED'),
        Type.Literal('BOOKING_NO_SHOW_UPDATED'),
        Type.Literal('FORM_SUBMITTED'),
        Type.Literal('MEETING_ENDED'),
        Type.Literal('MEETING_STARTED'),
        Type.Literal('RECORDING_READY'),
        Type.Literal('INSTANT_MEETING'),
        Type.Literal('RECORDING_TRANSCRIPTION_GENERATED'),
        Type.Literal('OOO_CREATED'),
        Type.Literal('AFTER_HOSTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('AFTER_GUESTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('FORM_SUBMITTED_NO_EVENT'),
        Type.Literal('DELEGATION_CREDENTIAL_ERROR'),
        Type.Literal('WRONG_ASSIGNMENT_REPORT'),
      ]),
    ),
    eventTypeId: Type.Number(),
    id: Type.Number(),
    subscriberUrl: Type.String(),
    active: Type.Boolean(),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'EventTypeWebhookOutputDto' },
)

export type EventTypeWebhookOutputDto = Static<typeof EventTypeWebhookOutputDtoSchema>

export const EventTypeWebhookOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: EventTypeWebhookOutputDtoSchema,
  },
  { ref: 'EventTypeWebhookOutputResponseDto' },
)

export type EventTypeWebhookOutputResponseDto = Static<
  typeof EventTypeWebhookOutputResponseDtoSchema
>

export const EventTypeWebhooksOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(EventTypeWebhookOutputDtoSchema),
  },
  { ref: 'EventTypeWebhooksOutputResponseDto' },
)

export type EventTypeWebhooksOutputResponseDto = Static<
  typeof EventTypeWebhooksOutputResponseDtoSchema
>

export const DeleteManyWebhooksOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.String(),
  },
  { ref: 'DeleteManyWebhooksOutputResponseDto' },
)

export type DeleteManyWebhooksOutputResponseDto = Static<
  typeof DeleteManyWebhooksOutputResponseDtoSchema
>

export const OAuthClientWebhookOutputDtoSchema = Type.Object(
  {
    payloadTemplate: Type.String({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
    triggers: Type.Array(
      Type.Union([
        Type.Literal('BOOKING_CREATED'),
        Type.Literal('BOOKING_PAYMENT_INITIATED'),
        Type.Literal('BOOKING_PAID'),
        Type.Literal('BOOKING_RESCHEDULED'),
        Type.Literal('BOOKING_REQUESTED'),
        Type.Literal('BOOKING_CANCELLED'),
        Type.Literal('BOOKING_REJECTED'),
        Type.Literal('BOOKING_NO_SHOW_UPDATED'),
        Type.Literal('FORM_SUBMITTED'),
        Type.Literal('MEETING_ENDED'),
        Type.Literal('MEETING_STARTED'),
        Type.Literal('RECORDING_READY'),
        Type.Literal('INSTANT_MEETING'),
        Type.Literal('RECORDING_TRANSCRIPTION_GENERATED'),
        Type.Literal('OOO_CREATED'),
        Type.Literal('AFTER_HOSTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('AFTER_GUESTS_CAL_VIDEO_NO_SHOW'),
        Type.Literal('FORM_SUBMITTED_NO_EVENT'),
        Type.Literal('DELEGATION_CREDENTIAL_ERROR'),
        Type.Literal('WRONG_ASSIGNMENT_REPORT'),
      ]),
    ),
    oAuthClientId: Type.String(),
    id: Type.Number(),
    subscriberUrl: Type.String(),
    active: Type.Boolean(),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'OAuthClientWebhookOutputDto' },
)

export type OAuthClientWebhookOutputDto = Static<typeof OAuthClientWebhookOutputDtoSchema>

export const OAuthClientWebhookOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: OAuthClientWebhookOutputDtoSchema,
  },
  { ref: 'OAuthClientWebhookOutputResponseDto' },
)

export type OAuthClientWebhookOutputResponseDto = Static<
  typeof OAuthClientWebhookOutputResponseDtoSchema
>

export const OAuthClientWebhooksOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(OAuthClientWebhookOutputDtoSchema),
  },
  { ref: 'OAuthClientWebhooksOutputResponseDto' },
)

export type OAuthClientWebhooksOutputResponseDto = Static<
  typeof OAuthClientWebhooksOutputResponseDtoSchema
>

export const DestinationCalendarsInputBodyDtoSchema = Type.Object(
  {
    integration: Type.Union(
      [
        Type.Literal('apple_calendar'),
        Type.Literal('google_calendar'),
        Type.Literal('office365_calendar'),
      ],
      {
        description:
          'The calendar service you want to integrate, as returned by the /calendars endpoint',
        examples: ['apple_calendar'],
      },
    ),
    externalId: Type.String({
      description:
        'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
      examples: [
        'https://caldav.icloud.com/26962146906/calendars/1644422A-1945-4438-BBC0-4F0Q23A57R7S/',
      ],
    }),
    delegationCredentialId: Type.Optional(Type.String()),
  },
  { ref: 'DestinationCalendarsInputBodyDto' },
)

export type DestinationCalendarsInputBodyDto = Static<typeof DestinationCalendarsInputBodyDtoSchema>

export const DestinationCalendarsOutputDtoSchema = Type.Object(
  {
    userId: Type.Number(),
    integration: Type.String(),
    externalId: Type.String(),
    credentialId: Type.Union([Type.Number(), Type.Null()]),
  },
  { ref: 'DestinationCalendarsOutputDto' },
)

export type DestinationCalendarsOutputDto = Static<typeof DestinationCalendarsOutputDtoSchema>

export const DestinationCalendarsOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: DestinationCalendarsOutputDtoSchema,
  },
  { ref: 'DestinationCalendarsOutputResponseDto' },
)

export type DestinationCalendarsOutputResponseDto = Static<
  typeof DestinationCalendarsOutputResponseDtoSchema
>

export const ConferencingAppsOutputDtoSchema = Type.Object(
  {
    id: Type.Number({ description: 'Id of the conferencing app credentials' }),
    type: Type.String({ description: 'Type of conferencing app', examples: ['google_video'] }),
    userId: Type.Number({ description: 'Id of the user associated to the conferencing app' }),
    invalid: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether if the connection is working or not.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConferencingAppsOutputDto' },
)

export type ConferencingAppsOutputDto = Static<typeof ConferencingAppsOutputDtoSchema>

export const ConferencingAppOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
    data: ConferencingAppsOutputDtoSchema,
  },
  { ref: 'ConferencingAppOutputResponseDto' },
)

export type ConferencingAppOutputResponseDto = Static<typeof ConferencingAppOutputResponseDtoSchema>

export const GetConferencingAppsOauthUrlResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
  },
  { ref: 'GetConferencingAppsOauthUrlResponseDto' },
)

export type GetConferencingAppsOauthUrlResponseDto = Static<
  typeof GetConferencingAppsOauthUrlResponseDtoSchema
>

export const ConferencingAppsOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
    data: Type.Array(ConferencingAppsOutputDtoSchema),
  },
  { ref: 'ConferencingAppsOutputResponseDto' },
)

export type ConferencingAppsOutputResponseDto = Static<
  typeof ConferencingAppsOutputResponseDtoSchema
>

export const SetDefaultConferencingAppOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
  },
  { ref: 'SetDefaultConferencingAppOutputResponseDto' },
)

export type SetDefaultConferencingAppOutputResponseDto = Static<
  typeof SetDefaultConferencingAppOutputResponseDtoSchema
>

export const DefaultConferencingAppsOutputDtoSchema = Type.Object(
  { appSlug: Type.Optional(Type.String()), appLink: Type.Optional(Type.String()) },
  { ref: 'DefaultConferencingAppsOutputDto' },
)

export type DefaultConferencingAppsOutputDto = Static<typeof DefaultConferencingAppsOutputDtoSchema>

export const GetDefaultConferencingAppOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Optional(DefaultConferencingAppsOutputDtoSchema),
  },
  { ref: 'GetDefaultConferencingAppOutputResponseDto' },
)

export type GetDefaultConferencingAppOutputResponseDto = Static<
  typeof GetDefaultConferencingAppOutputResponseDtoSchema
>

export const DisconnectConferencingAppOutputResponseDtoSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
  },
  { ref: 'DisconnectConferencingAppOutputResponseDto' },
)

export type DisconnectConferencingAppOutputResponseDto = Static<
  typeof DisconnectConferencingAppOutputResponseDtoSchema
>

export const CalendarConnectionItemSchema = Type.Object(
  {
    connectionId: Type.String({
      description: 'Stable ID for this calendar connection (use in connection-scoped endpoints)',
      examples: ['123'],
    }),
    type: Type.Union([Type.Literal('google'), Type.Literal('office365'), Type.Literal('apple')], {
      description: 'Calendar provider type',
      examples: ['google'],
    }),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Primary email for this connection (null if unavailable)',
          examples: ['user@gmail.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CalendarConnectionItem' },
)

export type CalendarConnectionItem = Static<typeof CalendarConnectionItemSchema>

export const ListConnectionsDataSchema = Type.Object(
  { connections: Type.Array(CalendarConnectionItemSchema) },
  { ref: 'ListConnectionsData' },
)

export type ListConnectionsData = Static<typeof ListConnectionsDataSchema>

export const ListConnectionsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: ListConnectionsDataSchema,
  },
  { ref: 'ListConnectionsOutput' },
)

export type ListConnectionsOutput = Static<typeof ListConnectionsOutputSchema>

export const CalendarEventVideoLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('video', {
        description: 'Indicates this is a video conference location',
        default: 'video',
      }),
    ),
    url: Type.String({ description: 'URL for joining the video conference' }),
    label: Type.Optional(
      Type.Union([
        Type.String({ description: 'Display name for the video conference' }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.Union([
        Type.String({ description: 'Password required to join the video conference' }),
        Type.Null(),
      ]),
    ),
    meetingCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Meeting code or ID required to join the conference' }),
        Type.Null(),
      ]),
    ),
    accessCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Access code required to join the conference' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CalendarEventVideoLocation' },
)

export type CalendarEventVideoLocation = Static<typeof CalendarEventVideoLocationSchema>

export const CalendarEventPhoneLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('phone', {
        description: 'Indicates this is a phone conference location',
        default: 'phone',
      }),
    ),
    url: Type.String({ description: 'Phone number or URL for dialing into the conference' }),
    label: Type.Optional(
      Type.Union([
        Type.String({ description: 'Display name for the phone conference' }),
        Type.Null(),
      ]),
    ),
    pin: Type.Optional(
      Type.Union([
        Type.String({ description: 'PIN number required for the phone conference' }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.Union([
        Type.String({ description: 'Password required for the phone conference' }),
        Type.Null(),
      ]),
    ),
    accessCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Access code required for the phone conference' }),
        Type.Null(),
      ]),
    ),
    regionCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Country/region code for the phone number' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CalendarEventPhoneLocation' },
)

export type CalendarEventPhoneLocation = Static<typeof CalendarEventPhoneLocationSchema>

export const CalendarEventSipLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('sip', {
        description: 'Indicates this is a SIP (Session Initiation Protocol) conference location',
        default: 'sip',
      }),
    ),
    url: Type.String({ description: 'SIP URL for joining the conference' }),
    label: Type.Optional(
      Type.Union([
        Type.String({ description: 'Display name for the SIP conference' }),
        Type.Null(),
      ]),
    ),
    pin: Type.Optional(
      Type.Union([
        Type.String({ description: 'PIN number required for the SIP conference' }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.Union([
        Type.String({ description: 'Password required for the SIP conference' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CalendarEventSipLocation' },
)

export type CalendarEventSipLocation = Static<typeof CalendarEventSipLocationSchema>

export const CalendarEventMoreLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('more', {
        description: 'Indicates this is an additional conference location type',
        default: 'more',
      }),
    ),
    url: Type.String({ description: 'URL for accessing this location' }),
    label: Type.Optional(
      Type.Union([Type.String({ description: 'Display name for this location' }), Type.Null()]),
    ),
  },
  { ref: 'CalendarEventMoreLocation' },
)

export type CalendarEventMoreLocation = Static<typeof CalendarEventMoreLocationSchema>

export const CalendarEventResponseStatusSchema = Type.Union(
  [
    Type.Literal('accepted'),
    Type.Literal('pending'),
    Type.Literal('declined'),
    Type.Literal('needsAction'),
  ],
  { ref: 'CalendarEventResponseStatus', description: 'Response status of the attendee' },
)

export type CalendarEventResponseStatus = Static<typeof CalendarEventResponseStatusSchema>

export const CalendarEventAttendeeSchema = Type.Object(
  {
    email: Type.String({ description: 'Email address of the attendee' }),
    name: Type.Optional(Type.String({ description: 'Display name of the attendee' })),
    responseStatus: Type.Optional(Type.Union([CalendarEventResponseStatusSchema, Type.Null()])),
    self: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if this attendee is the current user' }),
        Type.Null(),
      ]),
    ),
    optional: Type.Optional(
      Type.Union([
        Type.Boolean({ description: "Indicates if this attendee's attendance is optional" }),
        Type.Null(),
      ]),
    ),
    host: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if this attendee is the host' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CalendarEventAttendee' },
)

export type CalendarEventAttendee = Static<typeof CalendarEventAttendeeSchema>

export const CalendarEventStatusSchema = Type.Union(
  [
    Type.Literal('accepted'),
    Type.Literal('pending'),
    Type.Literal('declined'),
    Type.Literal('cancelled'),
  ],
  {
    ref: 'CalendarEventStatus',
    description: 'Status of the event (accepted, pending, declined, cancelled)',
  },
)

export type CalendarEventStatus = Static<typeof CalendarEventStatusSchema>

export const CalendarEventHostSchema = Type.Object(
  {
    email: Type.String({ description: 'Email address of the event host' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name of the event host' }), Type.Null()]),
    ),
    responseStatus: Type.Optional(Type.Union([CalendarEventResponseStatusSchema, Type.Null()])),
  },
  { ref: 'CalendarEventHost' },
)

export type CalendarEventHost = Static<typeof CalendarEventHostSchema>

export const CalendarEventOwnerSchema = Type.Object(
  {
    email: Type.String({ description: 'Email address of the event host' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name of the event host' }), Type.Null()]),
    ),
  },
  { ref: 'calendarEventOwner' },
)

export type CalendarEventOwner = Static<typeof CalendarEventOwnerSchema>

export const CalendarSourceSchema = Type.Union(
  [Type.Literal('google'), Type.Literal('office365'), Type.Literal('apple')],
  {
    ref: 'CalendarSource',
    description:
      'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
  },
)

export type CalendarSource = Static<typeof CalendarSourceSchema>

export const UnifiedCalendarEventOutputSchema = Type.Object(
  {
    start: Type.Object(
      {
        time: Type.Optional(Type.String({ format: 'date-time' })),
        timeZone: Type.Optional(Type.String()),
      },
      { description: 'Start date and time of the calendar event with timezone information' },
    ),
    end: Type.Object(
      {
        time: Type.Optional(Type.String({ format: 'date-time' })),
        timeZone: Type.Optional(Type.String()),
      },
      { description: 'End date and time of the calendar event with timezone information' },
    ),
    id: Type.String({ description: 'Unique identifier of the calendar event' }),
    title: Type.String({ description: 'Title of the calendar event' }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of the calendar event' }),
        Type.Null(),
      ]),
    ),
    locations: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              CalendarEventVideoLocationSchema,
              Type.Object({ type: Type.Literal('CalendarEventVideoLocation') }),
            ]),
            Type.Intersect([
              CalendarEventPhoneLocationSchema,
              Type.Object({ type: Type.Literal('CalendarEventPhoneLocation') }),
            ]),
            Type.Intersect([
              CalendarEventSipLocationSchema,
              Type.Object({ type: Type.Literal('CalendarEventSipLocation') }),
            ]),
            Type.Intersect([
              CalendarEventMoreLocationSchema,
              Type.Object({ type: Type.Literal('CalendarEventMoreLocation') }),
            ]),
          ]),
          { description: 'Conference locations with entry points (video, phone, sip, more)' },
        ),
        Type.Null(),
      ]),
    ),
    attendees: Type.Optional(
      Type.Union([
        Type.Array(CalendarEventAttendeeSchema, {
          description: 'List of attendees with their response status',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.Union([CalendarEventStatusSchema, Type.Null()])),
    hosts: Type.Optional(
      Type.Union([
        Type.Array(CalendarEventHostSchema, {
          description: 'Information about the event hosts (organizers)',
        }),
        Type.Null(),
      ]),
    ),
    calendarEventOwner: Type.Optional(Type.Union([CalendarEventOwnerSchema, Type.Null()])),
    source: CalendarSourceSchema,
  },
  { ref: 'UnifiedCalendarEventOutput' },
)

export type UnifiedCalendarEventOutput = Static<typeof UnifiedCalendarEventOutputSchema>

export const ListUnifiedCalendarEventsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(UnifiedCalendarEventOutputSchema),
  },
  { ref: 'ListUnifiedCalendarEventsOutput' },
)

export type ListUnifiedCalendarEventsOutput = Static<typeof ListUnifiedCalendarEventsOutputSchema>

export const CreateEventDateTimeWithZoneSchema = Type.Object(
  {
    time: Type.String({ format: 'date-time', description: 'Start or end time in ISO 8601 format' }),
    timeZone: Type.String({ description: 'IANA time zone (e.g. America/New_York)' }),
  },
  { ref: 'CreateEventDateTimeWithZone' },
)

export type CreateEventDateTimeWithZone = Static<typeof CreateEventDateTimeWithZoneSchema>

export const CreateEventAttendeeSchema = Type.Object(
  {
    email: Type.String({ description: 'Email address of the attendee' }),
    name: Type.Optional(Type.String({ description: 'Display name of the attendee' })),
  },
  { ref: 'CreateEventAttendee' },
)

export type CreateEventAttendee = Static<typeof CreateEventAttendeeSchema>

export const CreateUnifiedCalendarEventInputSchema = Type.Object(
  {
    title: Type.String({ description: 'Title of the calendar event' }),
    start: CreateEventDateTimeWithZoneSchema,
    end: CreateEventDateTimeWithZoneSchema,
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the event' }), Type.Null()]),
    ),
    attendees: Type.Optional(
      Type.Array(CreateEventAttendeeSchema, { description: 'List of attendees' }),
    ),
  },
  { ref: 'CreateUnifiedCalendarEventInput' },
)

export type CreateUnifiedCalendarEventInput = Static<typeof CreateUnifiedCalendarEventInputSchema>

export const GetUnifiedCalendarEventOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: UnifiedCalendarEventOutputSchema,
  },
  { ref: 'GetUnifiedCalendarEventOutput' },
)

export type GetUnifiedCalendarEventOutput = Static<typeof GetUnifiedCalendarEventOutputSchema>

export const UpdateCalendarEventAttendeeSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Email address of the attendee' })),
    name: Type.Optional(Type.String({ description: 'Display name of the attendee' })),
    responseStatus: Type.Optional(Type.Union([CalendarEventResponseStatusSchema, Type.Null()])),
    self: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if this attendee is the current user' }),
        Type.Null(),
      ]),
    ),
    optional: Type.Optional(
      Type.Union([
        Type.Boolean({ description: "Indicates if this attendee's attendance is optional" }),
        Type.Null(),
      ]),
    ),
    host: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if this attendee is the host' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateCalendarEventAttendee' },
)

export type UpdateCalendarEventAttendee = Static<typeof UpdateCalendarEventAttendeeSchema>

export const UpdateUnifiedCalendarEventInputSchema = Type.Object(
  {
    start: Type.Optional(
      Type.Object(
        {
          time: Type.Optional(Type.String({ format: 'date-time' })),
          timeZone: Type.Optional(Type.String()),
        },
        { description: 'Start date and time of the calendar event with timezone information' },
      ),
    ),
    end: Type.Optional(
      Type.Object(
        {
          time: Type.Optional(Type.String({ format: 'date-time' })),
          timeZone: Type.Optional(Type.String()),
        },
        { description: 'End date and time of the calendar event with timezone information' },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the calendar event' })),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of the calendar event' }),
        Type.Null(),
      ]),
    ),
    attendees: Type.Optional(
      Type.Union([
        Type.Array(UpdateCalendarEventAttendeeSchema, {
          description:
            'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.Union([CalendarEventStatusSchema, Type.Null()])),
  },
  { ref: 'UpdateUnifiedCalendarEventInput' },
)

export type UpdateUnifiedCalendarEventInput = Static<typeof UpdateUnifiedCalendarEventInputSchema>

export const RequestEmailVerificationInputSchema = Type.Object(
  { email: Type.String({ description: 'Email to verify.', examples: ['acme@example.com'] }) },
  { ref: 'RequestEmailVerificationInput' },
)

export type RequestEmailVerificationInput = Static<typeof RequestEmailVerificationInputSchema>

export const RequestEmailVerificationOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
  },
  { ref: 'RequestEmailVerificationOutput' },
)

export type RequestEmailVerificationOutput = Static<typeof RequestEmailVerificationOutputSchema>

export const RequestPhoneVerificationInputSchema = Type.Object(
  { phone: Type.String({ description: 'Phone number to verify.', examples: ['+372 5555 6666'] }) },
  { ref: 'RequestPhoneVerificationInput' },
)

export type RequestPhoneVerificationInput = Static<typeof RequestPhoneVerificationInputSchema>

export const RequestPhoneVerificationOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
  },
  { ref: 'RequestPhoneVerificationOutput' },
)

export type RequestPhoneVerificationOutput = Static<typeof RequestPhoneVerificationOutputSchema>

export const VerifyEmailInputSchema = Type.Object(
  {
    email: Type.String({ description: 'Email to verify.', examples: ['example@acme.com'] }),
    code: Type.String({
      description: 'verification code sent to the email to verify',
      examples: ['1ABG2C'],
    }),
  },
  { ref: 'VerifyEmailInput' },
)

export type VerifyEmailInput = Static<typeof VerifyEmailInputSchema>

export const UserVerifiedEmailOutputDataSchema = Type.Object(
  {
    id: Type.Number({
      description: 'The unique identifier for the verified email.',
      examples: [789],
    }),
    email: Type.String({
      format: 'email',
      description: 'The verified email address.',
      examples: ['user@example.com'],
    }),
    userId: Type.Number({
      description: 'The ID of the associated user, if applicable.',
      examples: [45],
    }),
  },
  { ref: 'UserVerifiedEmailOutputData' },
)

export type UserVerifiedEmailOutputData = Static<typeof UserVerifiedEmailOutputDataSchema>

export const UserVerifiedEmailOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: UserVerifiedEmailOutputDataSchema,
  },
  { ref: 'UserVerifiedEmailOutput' },
)

export type UserVerifiedEmailOutput = Static<typeof UserVerifiedEmailOutputSchema>

export const VerifyPhoneInputSchema = Type.Object(
  {
    phone: Type.String({ description: 'phone number to verify.', examples: ['+37255556666'] }),
    code: Type.String({
      description: 'verification code sent to the phone number to verify',
      examples: ['1ABG2C'],
    }),
  },
  { ref: 'VerifyPhoneInput' },
)

export type VerifyPhoneInput = Static<typeof VerifyPhoneInputSchema>

export const UserVerifiedPhoneOutputDataSchema = Type.Object(
  {
    id: Type.Number({
      description: 'The unique identifier for the verified email.',
      examples: [789],
    }),
    phoneNumber: Type.String({
      description: 'The verified phone number.',
      examples: ['+37255556666'],
    }),
    userId: Type.Number({
      description: 'The ID of the associated user, if applicable.',
      examples: [45],
    }),
  },
  { ref: 'UserVerifiedPhoneOutputData' },
)

export type UserVerifiedPhoneOutputData = Static<typeof UserVerifiedPhoneOutputDataSchema>

export const UserVerifiedPhoneOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: UserVerifiedPhoneOutputDataSchema,
  },
  { ref: 'UserVerifiedPhoneOutput' },
)

export type UserVerifiedPhoneOutput = Static<typeof UserVerifiedPhoneOutputSchema>

export const UserVerifiedEmailsOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(UserVerifiedEmailOutputDataSchema),
  },
  { ref: 'UserVerifiedEmailsOutput' },
)

export type UserVerifiedEmailsOutput = Static<typeof UserVerifiedEmailsOutputSchema>

export const UserVerifiedPhonesOutputSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], { examples: ['success'] }),
    data: Type.Array(UserVerifiedPhoneOutputDataSchema),
  },
  { ref: 'UserVerifiedPhonesOutput' },
)

export type UserVerifiedPhonesOutput = Static<typeof UserVerifiedPhonesOutputSchema>
