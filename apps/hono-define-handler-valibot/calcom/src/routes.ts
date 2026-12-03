import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OAuth2ClientDtoSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The OAuth client ID'),
    v.metadata({ examples: ['clxxxxxxxxxxxxxxxx'] }),
  ),
  redirect_uris: v.pipe(
    v.array(v.string()),
    v.description('The redirect URIs for the OAuth client'),
    v.metadata({ examples: [['https://example.com/callback']] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the OAuth client'),
    v.metadata({ examples: ['My App'] }),
  ),
  logo: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The logo URL of the OAuth client')),
  ),
  is_trusted: v.pipe(
    v.boolean(),
    v.description('Whether the OAuth client is trusted'),
    v.metadata({ examples: [false] }),
  ),
  client_type: v.pipe(
    v.picklist(['CONFIDENTIAL', 'PUBLIC']),
    v.description('The type of OAuth client (CONFIDENTIAL or PUBLIC)'),
    v.metadata({ examples: ['CONFIDENTIAL'] }),
  ),
})

export type OAuth2ClientDto = v.InferOutput<typeof OAuth2ClientDtoSchema>

export const OAuth2ClientResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: OAuth2ClientDtoSchema,
})

export type OAuth2ClientResponseDto = v.InferOutput<typeof OAuth2ClientResponseDtoSchema>

export const OAuth2ExchangeConfidentialInputSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The client identifier'),
    v.metadata({ examples: ['my-client-id'] }),
  ),
  grant_type: v.pipe(
    v.literal('authorization_code'),
    v.description("The grant type — must be 'authorization_code'"),
    v.metadata({ examples: ['authorization_code'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('The authorization code received from the authorize endpoint'),
    v.metadata({ examples: ['abc123'] }),
  ),
  redirect_uri: v.pipe(
    v.string(),
    v.description('The redirect URI used in the authorization request'),
    v.metadata({ examples: ['https://example.com/callback'] }),
  ),
  client_secret: v.pipe(v.string(), v.description('The client secret for confidential clients')),
})

export type OAuth2ExchangeConfidentialInput = v.InferOutput<
  typeof OAuth2ExchangeConfidentialInputSchema
>

export const OAuth2ExchangePublicInputSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The client identifier'),
    v.metadata({ examples: ['my-client-id'] }),
  ),
  grant_type: v.pipe(
    v.literal('authorization_code'),
    v.description("The grant type — must be 'authorization_code'"),
    v.metadata({ examples: ['authorization_code'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('The authorization code received from the authorize endpoint'),
    v.metadata({ examples: ['abc123'] }),
  ),
  redirect_uri: v.pipe(
    v.string(),
    v.description('The redirect URI used in the authorization request'),
    v.metadata({ examples: ['https://example.com/callback'] }),
  ),
  code_verifier: v.pipe(
    v.string(),
    v.description('PKCE code verifier (required for public clients that used code_challenge)'),
  ),
})

export type OAuth2ExchangePublicInput = v.InferOutput<typeof OAuth2ExchangePublicInputSchema>

export const OAuth2RefreshConfidentialInputSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The client identifier'),
    v.metadata({ examples: ['my-client-id'] }),
  ),
  grant_type: v.pipe(
    v.literal('refresh_token'),
    v.description("The grant type — must be 'refresh_token'"),
    v.metadata({ examples: ['refresh_token'] }),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description('The refresh token'),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
  ),
  client_secret: v.pipe(v.string(), v.description('The client secret for confidential clients')),
})

export type OAuth2RefreshConfidentialInput = v.InferOutput<
  typeof OAuth2RefreshConfidentialInputSchema
>

export const OAuth2RefreshPublicInputSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The client identifier'),
    v.metadata({ examples: ['my-client-id'] }),
  ),
  grant_type: v.pipe(
    v.literal('refresh_token'),
    v.description("The grant type — must be 'refresh_token'"),
    v.metadata({ examples: ['refresh_token'] }),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description('The refresh token'),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
  ),
})

export type OAuth2RefreshPublicInput = v.InferOutput<typeof OAuth2RefreshPublicInputSchema>

export const OAuth2TokensDtoSchema = v.object({
  access_token: v.pipe(
    v.string(),
    v.description('The access token'),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
  ),
  token_type: v.pipe(
    v.string(),
    v.description('The token type'),
    v.metadata({ examples: ['bearer'] }),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description('The refresh token'),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
  ),
  expires_in: v.pipe(
    v.number(),
    v.description('The number of seconds until the access token expires'),
    v.metadata({ examples: [1800] }),
  ),
})

export type OAuth2TokensDto = v.InferOutput<typeof OAuth2TokensDtoSchema>

export const ManagedUserOutputSchema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1] })),
  email: v.pipe(
    v.string(),
    v.metadata({ examples: ['alice+cluo37fwd0001khkzqqynkpj3@example.com'] }),
  ),
  username: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['alice'] })),
  name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['alice'] })),
  bio: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['bio'] })),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
  weekStart: v.pipe(v.string(), v.metadata({ examples: ['Sunday'] })),
  createdDate: v.pipe(v.string(), v.metadata({ examples: ['2024-04-01T00:00:00.000Z'] })),
  timeFormat: v.pipe(v.nullable(v.number()), v.metadata({ examples: [12] })),
  defaultScheduleId: v.pipe(v.nullable(v.number()), v.metadata({ examples: [null] })),
  locale: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  avatarUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("URL of the user's avatar image"),
      v.metadata({
        examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
      }),
    ),
  ),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
})

export type ManagedUserOutput = v.InferOutput<typeof ManagedUserOutputSchema>

export const GetManagedUsersOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(ManagedUserOutputSchema),
})

export type GetManagedUsersOutput = v.InferOutput<typeof GetManagedUsersOutputSchema>

export const CreateManagedUserInputSchema = v.object({
  email: v.pipe(v.string(), v.metadata({ examples: ['alice@example.com'] })),
  name: v.pipe(
    v.string(),
    v.description("Managed user's name is used in emails"),
    v.metadata({ examples: ['Alice Smith'] }),
  ),
  timeFormat: v.optional(
    v.pipe(
      v.union([v.literal(12), v.literal(24)]),
      v.description('Must be a number 12 or 24'),
      v.metadata({ examples: [12] }),
    ),
  ),
  weekStart: v.optional(
    v.pipe(
      v.picklist(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
      v.metadata({ examples: ['Monday'] }),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
      ),
      v.metadata({ examples: ['America/New_York'] }),
    ),
  ),
  locale: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  avatarUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("URL of the user's avatar image"),
      v.metadata({
        examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
      }),
    ),
  ),
  bio: v.optional(
    v.pipe(v.string(), v.description('Bio'), v.metadata({ examples: ['I am a bio'] })),
  ),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      ),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  ),
})

export type CreateManagedUserInput = v.InferOutput<typeof CreateManagedUserInputSchema>

export const CreateManagedUserDataSchema = v.object({
  accessToken: v.pipe(
    v.string(),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  ),
  refreshToken: v.pipe(
    v.string(),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  ),
  user: ManagedUserOutputSchema,
  accessTokenExpiresAt: v.number(),
  refreshTokenExpiresAt: v.number(),
})

export type CreateManagedUserData = v.InferOutput<typeof CreateManagedUserDataSchema>

export const CreateManagedUserOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: CreateManagedUserDataSchema,
  error: v.optional(v.object({})),
})

export type CreateManagedUserOutput = v.InferOutput<typeof CreateManagedUserOutputSchema>

export const GetManagedUserOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ManagedUserOutputSchema,
})

export type GetManagedUserOutput = v.InferOutput<typeof GetManagedUserOutputSchema>

export const UpdateManagedUserInputSchema = v.partial(
  v.object({
    email: v.string(),
    name: v.string(),
    timeFormat: v.pipe(
      v.union([v.literal(12), v.literal(24)]),
      v.description('Must be 12 or 24'),
      v.metadata({ examples: [12] }),
    ),
    defaultScheduleId: v.number(),
    weekStart: v.pipe(
      v.picklist(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
      v.metadata({ examples: ['Monday'] }),
    ),
    timeZone: v.string(),
    locale: v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
    avatarUrl: v.pipe(
      v.string(),
      v.description("URL of the user's avatar image"),
      v.metadata({
        examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
      }),
    ),
    bio: v.pipe(v.string(), v.description('Bio'), v.metadata({ examples: ['I am a bio'] })),
    metadata: v.pipe(
      v.object({}),
      v.description(
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      ),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  }),
)

export type UpdateManagedUserInput = v.InferOutput<typeof UpdateManagedUserInputSchema>

export const KeysDtoSchema = v.object({
  accessToken: v.pipe(
    v.string(),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  ),
  refreshToken: v.pipe(
    v.string(),
    v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  ),
  accessTokenExpiresAt: v.number(),
  refreshTokenExpiresAt: v.number(),
})

export type KeysDto = v.InferOutput<typeof KeysDtoSchema>

export const KeysResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: KeysDtoSchema,
})

export type KeysResponseDto = v.InferOutput<typeof KeysResponseDtoSchema>

export const CreateOAuthClientInputSchema = v.object({
  logo: v.optional(v.string()),
  name: v.string(),
  redirectUris: v.array(v.string()),
  permissions: v.pipe(
    v.array(
      v.picklist([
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
    ),
    v.description(
      'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]. Use ["*"] to grant all permissions.',
    ),
  ),
  bookingRedirectUri: v.optional(v.string()),
  bookingCancelRedirectUri: v.optional(v.string()),
  bookingRescheduleRedirectUri: v.optional(v.string()),
  areEmailsEnabled: v.optional(v.boolean()),
  areDefaultEventTypesEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
    ),
  ),
  areCalendarEventsEnabled: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    ),
  ),
})

export type CreateOAuthClientInput = v.InferOutput<typeof CreateOAuthClientInputSchema>

export const CreateOAuthClientOutputSchema = v.object({
  clientId: v.pipe(v.string(), v.metadata({ examples: ['clsx38nbl0001vkhlwin9fmt0'] })),
  clientSecret: v.pipe(
    v.string(),
    v.metadata({
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi'],
    }),
  ),
})

export type CreateOAuthClientOutput = v.InferOutput<typeof CreateOAuthClientOutputSchema>

export const CreateOAuthClientResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    CreateOAuthClientOutputSchema,
    v.metadata({
      examples: [
        {
          clientId: 'clsx38nbl0001vkhlwin9fmt0',
          clientSecret: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi',
        },
      ],
    }),
  ),
})

export type CreateOAuthClientResponseDto = v.InferOutput<typeof CreateOAuthClientResponseDtoSchema>

export const PlatformOAuthClientDtoSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['clsx38nbl0001vkhlwin9fmt0'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['MyClient'] })),
  secret: v.pipe(v.string(), v.metadata({ examples: ['secretValue'] })),
  permissions: v.pipe(
    v.array(
      v.picklist([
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
    ),
    v.description('Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]'),
    v.metadata({ examples: [['BOOKING_READ', 'BOOKING_WRITE']] }),
  ),
  logo: v.optional(
    v.pipe(v.object({}), v.metadata({ examples: ['https://example.com/logo.png'] })),
  ),
  redirectUris: v.pipe(
    v.array(v.string()),
    v.metadata({ examples: [['https://example.com/callback']] }),
  ),
  organizationId: v.pipe(v.number(), v.metadata({ examples: [1] })),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2024-03-23T08:33:21.851Z'] }),
  ),
  areEmailsEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  areDefaultEventTypesEnabled: v.pipe(
    v.boolean(),
    v.description(
      'If enabled, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Leave this disabled if you want to create a managed user and then manually create event types for the user.',
    ),
    v.metadata({ examples: [true] }),
  ),
  areCalendarEventsEnabled: v.pipe(
    v.boolean(),
    v.description(
      'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    ),
    v.metadata({ examples: [true] }),
  ),
  bookingRedirectUri: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['https://example.com/booking-redirect'] })),
  ),
  bookingCancelRedirectUri: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['https://example.com/booking-cancel'] })),
  ),
  bookingRescheduleRedirectUri: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['https://example.com/booking-reschedule'] })),
  ),
})

export type PlatformOAuthClientDto = v.InferOutput<typeof PlatformOAuthClientDtoSchema>

export const GetOAuthClientsResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(PlatformOAuthClientDtoSchema),
})

export type GetOAuthClientsResponseDto = v.InferOutput<typeof GetOAuthClientsResponseDtoSchema>

export const GetOAuthClientResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: PlatformOAuthClientDtoSchema,
})

export type GetOAuthClientResponseDto = v.InferOutput<typeof GetOAuthClientResponseDtoSchema>

export const UpdateOAuthClientInputSchema = v.partial(
  v.object({
    logo: v.string(),
    name: v.string(),
    redirectUris: v.array(v.string()),
    bookingRedirectUri: v.string(),
    bookingCancelRedirectUri: v.string(),
    bookingRescheduleRedirectUri: v.string(),
    areEmailsEnabled: v.boolean(),
    areDefaultEventTypesEnabled: v.pipe(
      v.boolean(),
      v.description(
        'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
      ),
    ),
    areCalendarEventsEnabled: v.pipe(
      v.boolean(),
      v.description(
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
      ),
    ),
  }),
)

export type UpdateOAuthClientInput = v.InferOutput<typeof UpdateOAuthClientInputSchema>

export const RefreshTokenInputSchema = v.object({
  refreshToken: v.pipe(v.string(), v.description("Managed user's refresh token.")),
})

export type RefreshTokenInput = v.InferOutput<typeof RefreshTokenInputSchema>

export const RefreshApiKeyInputSchema = v.object({
  apiKeyDaysValid: v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(1)), 30),
    v.description('For how many days is managed organization api key valid. Defaults to 30 days.'),
    v.metadata({ examples: [60] }),
  ),
  apiKeyNeverExpires: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, organization api key never expires.'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type RefreshApiKeyInput = v.InferOutput<typeof RefreshApiKeyInputSchema>

export const ApiKeyOutputSchema = v.object({ apiKey: v.string() })

export type ApiKeyOutput = v.InferOutput<typeof ApiKeyOutputSchema>

export const RefreshApiKeyOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ApiKeyOutputSchema,
})

export type RefreshApiKeyOutput = v.InferOutput<typeof RefreshApiKeyOutputSchema>

export const BookerLayouts20240614Schema = v.object({
  defaultLayout: v.picklist(['month', 'week', 'column']),
  enabledLayouts: v.pipe(
    v.array(v.picklist(['month', 'week', 'column'])),
    v.description('Array of valid layouts - month, week or column'),
  ),
})

export type BookerLayouts20240614 = v.InferOutput<typeof BookerLayouts20240614Schema>

export const EventTypeColor20240614Schema = v.object({
  lightThemeHex: v.pipe(
    v.string(),
    v.description('Color used for event types in light theme'),
    v.metadata({ examples: ['#292929'] }),
  ),
  darkThemeHex: v.pipe(
    v.string(),
    v.description('Color used for event types in dark theme'),
    v.metadata({ examples: ['#fafafa'] }),
  ),
})

export type EventTypeColor20240614 = v.InferOutput<typeof EventTypeColor20240614Schema>

export const DestinationCalendar20240614Schema = v.object({
  integration: v.pipe(
    v.string(),
    v.description(
      'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
    ),
  ),
  externalId: v.pipe(
    v.string(),
    v.description(
      'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
    ),
  ),
})

export type DestinationCalendar20240614 = v.InferOutput<typeof DestinationCalendar20240614Schema>

export const InputAddressLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `address`'),
    v.metadata({ examples: ['address'] }),
  ),
  address: v.pipe(v.string(), v.metadata({ examples: ['123 Example St, City, Country'] })),
  public: v.boolean(),
})

export type InputAddressLocation20240614 = v.InferOutput<typeof InputAddressLocation20240614Schema>

export const InputLinkLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `link`'),
    v.metadata({ examples: ['link'] }),
  ),
  link: v.pipe(v.string(), v.metadata({ examples: ['https://customvideo.com/join/123456'] })),
  public: v.boolean(),
})

export type InputLinkLocation20240614 = v.InferOutput<typeof InputLinkLocation20240614Schema>

export const InputIntegrationLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `integration`'),
    v.metadata({ examples: ['integration'] }),
  ),
  integration: v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['cal-video'] }),
  ),
})

export type InputIntegrationLocation20240614 = v.InferOutput<
  typeof InputIntegrationLocation20240614Schema
>

export const InputPhoneLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `phone`'),
    v.metadata({ examples: ['phone'] }),
  ),
  phone: v.pipe(v.string(), v.metadata({ examples: ['+37120993151'] })),
  public: v.boolean(),
})

export type InputPhoneLocation20240614 = v.InferOutput<typeof InputPhoneLocation20240614Schema>

export const PhoneFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `phone`'),
    v.metadata({ examples: ['phone'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.string(),
  required: v.boolean(),
  placeholder: v.string(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type PhoneFieldInput20240614 = v.InferOutput<typeof PhoneFieldInput20240614Schema>

export const AddressFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `address`'),
    v.metadata({ examples: ['address'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter your address'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., 1234 Main St'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type AddressFieldInput20240614 = v.InferOutput<typeof AddressFieldInput20240614Schema>

export const TextFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `text`'),
    v.metadata({ examples: ['text'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter your text'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., Enter text here'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type TextFieldInput20240614 = v.InferOutput<typeof TextFieldInput20240614Schema>

export const NumberFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `number`'),
    v.metadata({ examples: ['number'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter a number'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., 100'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type NumberFieldInput20240614 = v.InferOutput<typeof NumberFieldInput20240614Schema>

export const TextAreaFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `textarea`'),
    v.metadata({ examples: ['textarea'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter detailed information'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., Detailed description here...'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type TextAreaFieldInput20240614 = v.InferOutput<typeof TextAreaFieldInput20240614Schema>

export const SelectFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `select`'),
    v.metadata({ examples: ['select'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please select an option'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['Select...'] })),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Option 1', 'Option 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type SelectFieldInput20240614 = v.InferOutput<typeof SelectFieldInput20240614Schema>

export const MultiSelectFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `multiselect`'),
    v.metadata({ examples: ['multiselect'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please select multiple options'] })),
  required: v.boolean(),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Option 1', 'Option 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type MultiSelectFieldInput20240614 = v.InferOutput<
  typeof MultiSelectFieldInput20240614Schema
>

export const MultiEmailFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `multiemail`'),
    v.metadata({ examples: ['multiemail'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter multiple emails'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., example@example.com'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type MultiEmailFieldInput20240614 = v.InferOutput<typeof MultiEmailFieldInput20240614Schema>

export const CheckboxGroupFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `checkbox`'),
    v.metadata({ examples: ['checkbox'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Select all that apply'] })),
  required: v.boolean(),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Checkbox 1', 'Checkbox 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type CheckboxGroupFieldInput20240614 = v.InferOutput<
  typeof CheckboxGroupFieldInput20240614Schema
>

export const RadioGroupFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `radio`'),
    v.metadata({ examples: ['radio'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Select one option'] })),
  required: v.boolean(),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Radio 1', 'Radio 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type RadioGroupFieldInput20240614 = v.InferOutput<typeof RadioGroupFieldInput20240614Schema>

export const BooleanFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `boolean`'),
    v.metadata({ examples: ['boolean'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Agree to terms?'] })),
  required: v.boolean(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type BooleanFieldInput20240614 = v.InferOutput<typeof BooleanFieldInput20240614Schema>

export const UrlFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `url`'),
    v.metadata({ examples: ['url'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter your text'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., Enter url here'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
})

export type UrlFieldInput20240614 = v.InferOutput<typeof UrlFieldInput20240614Schema>

export const BusinessDaysWindow20240614Schema = v.object({
  type: v.pipe(
    v.picklist(['businessDays', 'calendarDays', 'range']),
    v.description('Whether the window should be business days, calendar days or a range of dates'),
  ),
  value: v.pipe(
    v.number(),
    v.description('How many business day into the future can this event be booked'),
    v.metadata({ examples: [5] }),
  ),
  rolling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type BusinessDaysWindow20240614 = v.InferOutput<typeof BusinessDaysWindow20240614Schema>

export const CalendarDaysWindow20240614Schema = v.object({
  type: v.pipe(
    v.picklist(['businessDays', 'calendarDays', 'range']),
    v.description('Whether the window should be business days, calendar days or a range of dates'),
  ),
  value: v.pipe(
    v.number(),
    v.description('How many calendar days into the future can this event be booked'),
    v.metadata({ examples: [5] }),
  ),
  rolling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type CalendarDaysWindow20240614 = v.InferOutput<typeof CalendarDaysWindow20240614Schema>

export const RangeWindow20240614Schema = v.object({
  type: v.pipe(
    v.picklist(['businessDays', 'calendarDays', 'range']),
    v.description('Whether the window should be business days, calendar days or a range of dates'),
  ),
  value: v.pipe(
    v.array(v.string()),
    v.description('Date range for when this event can be booked.'),
    v.metadata({ examples: [['2030-09-05', '2030-09-09']] }),
  ),
})

export type RangeWindow20240614 = v.InferOutput<typeof RangeWindow20240614Schema>

export const BaseBookingLimitsCount20240614Schema = v.object({
  day: v.optional(
    v.pipe(
      v.number(),
      v.description('The number of bookings per day'),
      v.metadata({ examples: [1] }),
    ),
  ),
  week: v.optional(
    v.pipe(
      v.number(),
      v.description('The number of bookings per week'),
      v.metadata({ examples: [2] }),
    ),
  ),
  month: v.optional(
    v.pipe(
      v.number(),
      v.description('The number of bookings per month'),
      v.metadata({ examples: [3] }),
    ),
  ),
  year: v.optional(
    v.pipe(
      v.number(),
      v.description('The number of bookings per year'),
      v.metadata({ examples: [4] }),
    ),
  ),
  disabled: v.optional(v.boolean(), false),
})

export type BaseBookingLimitsCount20240614 = v.InferOutput<
  typeof BaseBookingLimitsCount20240614Schema
>

export const BookerActiveBookingsLimit20240614Schema = v.partial(
  v.object({
    maximumActiveBookings: v.pipe(
      v.number(),
      v.description('The maximum number of active bookings a booker can have for this event type.'),
      v.metadata({ examples: [3] }),
    ),
    offerReschedule: v.pipe(
      v.boolean(),
      v.description(
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
      ),
    ),
  }),
)

export type BookerActiveBookingsLimit20240614 = v.InferOutput<
  typeof BookerActiveBookingsLimit20240614Schema
>

export const Disabled20240614Schema = v.object({
  disabled: v.pipe(
    v.boolean(),
    v.description(
      'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
    ),
    v.metadata({ examples: [true] }),
  ),
})

export type Disabled20240614 = v.InferOutput<typeof Disabled20240614Schema>

export const BaseBookingLimitsDuration20240614Schema = v.partial(
  v.object({
    day: v.pipe(
      v.number(),
      v.description('The duration of bookings per day (must be a multiple of 15)'),
      v.metadata({ examples: [60] }),
    ),
    week: v.pipe(
      v.number(),
      v.description('The duration of bookings per week (must be a multiple of 15)'),
      v.metadata({ examples: [120] }),
    ),
    month: v.pipe(
      v.number(),
      v.description('The duration of bookings per month (must be a multiple of 15)'),
      v.metadata({ examples: [180] }),
    ),
    year: v.pipe(
      v.number(),
      v.description('The duration of bookings per year (must be a multiple of 15)'),
      v.metadata({ examples: [240] }),
    ),
  }),
)

export type BaseBookingLimitsDuration20240614 = v.InferOutput<
  typeof BaseBookingLimitsDuration20240614Schema
>

export const Recurrence20240614Schema = v.object({
  interval: v.pipe(
    v.number(),
    v.description('Repeats every {count} week | month | year'),
    v.metadata({ examples: [10] }),
  ),
  occurrences: v.pipe(
    v.number(),
    v.description('Repeats for a maximum of {count} events'),
    v.metadata({ examples: [10] }),
  ),
  frequency: v.picklist(['yearly', 'monthly', 'weekly']),
})

export type Recurrence20240614 = v.InferOutput<typeof Recurrence20240614Schema>

export const NoticeThreshold20240614Schema = v.object({
  unit: v.pipe(
    v.string(),
    v.description('The unit of time for the notice threshold (e.g., minutes, hours)'),
    v.metadata({ examples: ['minutes'] }),
  ),
  count: v.pipe(
    v.number(),
    v.description('The time value for the notice threshold'),
    v.metadata({ examples: [30] }),
  ),
})

export type NoticeThreshold20240614 = v.InferOutput<typeof NoticeThreshold20240614Schema>

export const BaseConfirmationPolicy20240614Schema = v.object({
  type: v.pipe(
    v.picklist(['always', 'time']),
    v.description('The policy that determines when confirmation is required'),
    v.metadata({ examples: ['always'] }),
  ),
  noticeThreshold: v.optional(
    v.pipe(
      NoticeThreshold20240614Schema,
      v.description(
        "The notice threshold required before confirmation is needed. Required when type is 'time'.",
      ),
    ),
  ),
  blockUnconfirmedBookingsInBooker: v.pipe(
    v.boolean(),
    v.description('Unconfirmed bookings still block calendar slots.'),
  ),
})

export type BaseConfirmationPolicy20240614 = v.InferOutput<
  typeof BaseConfirmationPolicy20240614Schema
>

export const Seats20240614Schema = v.object({
  seatsPerTimeSlot: v.pipe(
    v.number(),
    v.description('Number of seats available per time slot'),
    v.metadata({ examples: [4] }),
  ),
  showAttendeeInfo: v.pipe(
    v.boolean(),
    v.description('Show attendee information to other guests'),
    v.metadata({ examples: [true] }),
  ),
  showAvailabilityCount: v.pipe(
    v.boolean(),
    v.description('Display the count of available seats'),
    v.metadata({ examples: [true] }),
  ),
})

export type Seats20240614 = v.InferOutput<typeof Seats20240614Schema>

export const InputAttendeeAddressLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeeAddress`'),
    v.metadata({ examples: ['attendeeAddress'] }),
  ),
})

export type InputAttendeeAddressLocation20240614 = v.InferOutput<
  typeof InputAttendeeAddressLocation20240614Schema
>

export const InputAttendeePhoneLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeePhone`'),
    v.metadata({ examples: ['attendeePhone'] }),
  ),
})

export type InputAttendeePhoneLocation20240614 = v.InferOutput<
  typeof InputAttendeePhoneLocation20240614Schema
>

export const InputAttendeeDefinedLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeeDefined`'),
    v.metadata({ examples: ['attendeeDefined'] }),
  ),
})

export type InputAttendeeDefinedLocation20240614 = v.InferOutput<
  typeof InputAttendeeDefinedLocation20240614Schema
>

export const NameDefaultFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
    ),
    v.metadata({ examples: ['name'] }),
  ),
  label: v.string(),
  placeholder: v.string(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
      ),
    ),
  ),
})

export type NameDefaultFieldInput20240614 = v.InferOutput<
  typeof NameDefaultFieldInput20240614Schema
>

export const EmailDefaultFieldInput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `email`'),
    v.metadata({ examples: ['email'] }),
  ),
  label: v.string(),
  required: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
      ),
    ),
  ),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Can be set to true only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
      ),
    ),
  ),
  placeholder: v.string(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
})

export type EmailDefaultFieldInput20240614 = v.InferOutput<
  typeof EmailDefaultFieldInput20240614Schema
>

export const TitleDefaultFieldInput20240614Schema = v.object({
  slug: v.pipe(
    v.string(),
    v.description('only allowed value for type is `title`'),
    v.metadata({ examples: ['title'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=journey`,      the title field will be prefilled with this value and disabled. In case of Booker atom need to pass 'title' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{title: 'very important meeting'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
})

export type TitleDefaultFieldInput20240614 = v.InferOutput<
  typeof TitleDefaultFieldInput20240614Schema
>

export const LocationDefaultFieldInput20240614Schema = v.object({
  slug: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `location`. This booking field is displayed only when event type has 2 or more locations in order to allow person doing the booking pick the location.',
    ),
    v.metadata({ examples: ['location'] }),
  ),
  label: v.optional(v.string()),
})

export type LocationDefaultFieldInput20240614 = v.InferOutput<
  typeof LocationDefaultFieldInput20240614Schema
>

export const NotesDefaultFieldInput20240614Schema = v.object({
  slug: v.pipe(
    v.string(),
    v.description('only allowed value for type is `notes`'),
    v.metadata({ examples: ['notes'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=journey`,      the notes field will be prefilled with this value and disabled. In case of Booker atom need to pass 'notes' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{notes: 'bring notebook and paper'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
})

export type NotesDefaultFieldInput20240614 = v.InferOutput<
  typeof NotesDefaultFieldInput20240614Schema
>

export const GuestsDefaultFieldInput20240614Schema = v.object({
  slug: v.pipe(
    v.string(),
    v.description('only allowed value for type is `guests`'),
    v.metadata({ examples: ['guests'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=bob@cal.com`,      the guests field will be prefilled with this value and disabled. In case of Booker atom need to pass 'guests' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{guests: ['bob@gmail.com', 'alice@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
})

export type GuestsDefaultFieldInput20240614 = v.InferOutput<
  typeof GuestsDefaultFieldInput20240614Schema
>

export const RescheduleReasonDefaultFieldInput20240614Schema = v.object({
  slug: v.pipe(
    v.string(),
    v.description('only allowed value for type is `rescheduleReason`'),
    v.metadata({ examples: ['rescheduleReason'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=travel`,      the rescheduleReason field will be prefilled with this value and disabled. In case of Booker atom need to pass 'rescheduleReason' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{rescheduleReason: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
})

export type RescheduleReasonDefaultFieldInput20240614 = v.InferOutput<
  typeof RescheduleReasonDefaultFieldInput20240614Schema
>

export const InputOrganizersDefaultApp20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `organizersDefaultApp`'),
    v.metadata({ examples: ['organizersDefaultApp'] }),
  ),
})

export type InputOrganizersDefaultApp20240614 = v.InferOutput<
  typeof InputOrganizersDefaultApp20240614Schema
>

export const EmailSettings20240614Schema = v.partial(
  v.object({
    disableEmailsToAttendees: v.pipe(
      v.boolean(),
      v.description(
        'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
      ),
    ),
    disableEmailsToHosts: v.pipe(
      v.boolean(),
      v.description(
        'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
      ),
    ),
  }),
)

export type EmailSettings20240614 = v.InferOutput<typeof EmailSettings20240614Schema>

export const DisableRescheduling20240614Schema = v.partial(
  v.object({
    disabled: v.pipe(
      v.boolean(),
      v.description('If true, rescheduling is always disabled for this event type.'),
      v.metadata({ examples: [true] }),
    ),
    minutesBefore: v.pipe(
      v.number(),
      v.description(
        'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
      ),
      v.metadata({ examples: [60] }),
    ),
  }),
)

export type DisableRescheduling20240614 = v.InferOutput<typeof DisableRescheduling20240614Schema>

export const DisableCancelling20240614Schema = v.partial(
  v.object({
    disabled: v.pipe(
      v.boolean(),
      v.description('If true, cancelling is always disabled for this event type.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type DisableCancelling20240614 = v.InferOutput<typeof DisableCancelling20240614Schema>

export const CalVideoSettingsSchema = v.object({
  disableRecordingForOrganizer: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true, the organizer will not be able to record the meeting'),
  ),
  disableRecordingForGuests: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true, the guests will not be able to record the meeting'),
  ),
  redirectUrlOnExit: v.optional(
    v.pipe(
      v.object({}),
      v.description('URL to which participants are redirected when they exit the call'),
    ),
  ),
  enableAutomaticRecordingForOrganizer: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, enables the automatic recording for the event when organizer joins the call',
    ),
  ),
  enableAutomaticTranscription: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, enables the automatic transcription for the event whenever someone joins the call',
    ),
  ),
  disableTranscriptionForGuests: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true, the guests will not be able to receive transcription of the meeting'),
  ),
  disableTranscriptionForOrganizer: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, the organizer will not be able to receive transcription of the meeting',
    ),
  ),
  sendTranscriptionEmails: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Send emails with the transcription of the Cal Video after the meeting ends.'),
  ),
})

export type CalVideoSettings = v.InferOutput<typeof CalVideoSettingsSchema>

export const CreateEventTypeInput20240614Schema = v.object({
  lengthInMinutes: v.pipe(v.number(), v.metadata({ examples: [60] })),
  lengthInMinutesOptions: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      ),
      v.metadata({ examples: [[15, 30, 60]] }),
    ),
  ),
  title: v.pipe(v.string(), v.metadata({ examples: ['Learn the secrets of masterchief!'] })),
  slug: v.pipe(v.string(), v.metadata({ examples: ['learn-the-secrets-of-masterchief'] })),
  description: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: ['Discover the culinary wonders of the Argentina by making the best flan ever!'],
      }),
    ),
  ),
  bookingFields: v.optional(
    v.pipe(
      v.array(
        v.union([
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
      ),
      v.description(
        'Custom fields that can be added to the booking form when the event is booked by someone. By default booking form has name and email field.',
      ),
    ),
  ),
  disableGuests: v.optional(
    v.pipe(
      v.boolean(),
      v.description("If true, person booking this event can't add guests via their emails."),
    ),
  ),
  slotInterval: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
      ),
    ),
  ),
  minimumBookingNotice: v.optional(
    v.pipe(
      v.number(),
      v.description('Minimum number of minutes before the event that a booking can be made.'),
    ),
  ),
  beforeEventBuffer: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
      ),
    ),
  ),
  afterEventBuffer: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
      ),
    ),
  ),
  scheduleId: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "If you want that this event has different schedule than user's default one you can specify it here.",
      ),
    ),
  ),
  bookingLimitsCount: v.optional(
    v.pipe(
      v.union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema]),
      v.description('Limit how many times this event can be booked'),
    ),
  ),
  bookerActiveBookingsLimit: v.optional(
    v.pipe(
      v.union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema]),
      v.description('Limit the number of active bookings a booker can make for this event type.'),
    ),
  ),
  onlyShowFirstAvailableSlot: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
      ),
    ),
  ),
  bookingLimitsDuration: v.optional(
    v.pipe(
      v.union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema]),
      v.description('Limit total amount of time that this event can be booked'),
    ),
  ),
  bookingWindow: v.optional(
    v.pipe(
      v.union([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
        Disabled20240614Schema,
      ]),
      v.description('Limit how far in the future this event can be booked'),
    ),
  ),
  offsetStart: v.optional(
    v.pipe(
      v.number(),
      v.description('Offset timeslots shown to bookers by a specified number of minutes'),
    ),
  ),
  bookerLayouts: v.optional(
    v.pipe(
      BookerLayouts20240614Schema,
      v.description(
        'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
      ),
    ),
  ),
  confirmationPolicy: v.optional(
    v.pipe(
      v.union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema]),
      v.description(
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
      ),
    ),
  ),
  recurrence: v.optional(
    v.pipe(
      v.union([Recurrence20240614Schema, Disabled20240614Schema]),
      v.description('Create a recurring event type.'),
    ),
  ),
  requiresBookerEmailVerification: v.optional(v.boolean()),
  hideCalendarNotes: v.optional(v.boolean()),
  lockTimeZoneToggleOnBookingPage: v.optional(v.boolean()),
  color: v.optional(EventTypeColor20240614Schema),
  seats: v.optional(
    v.pipe(
      v.union([Seats20240614Schema, Disabled20240614Schema]),
      v.description('Create an event type with multiple seats.'),
    ),
  ),
  customName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
      ),
      v.metadata({ examples: ['{Event type title} between {Organiser} and {Scheduler}'] }),
    ),
  ),
  destinationCalendar: v.optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: v.optional(v.boolean()),
  hideCalendarEventDetails: v.optional(v.boolean()),
  successRedirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
      ),
      v.metadata({ examples: ['https://masterchief.com/argentina/flan/video/9129412'] }),
    ),
  ),
  hideOrganizerEmail: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      ),
    ),
  ),
  calVideoSettings: v.optional(
    v.pipe(
      CalVideoSettingsSchema,
      v.description(
        "Cal video settings for the event type. Platform customers can't manage this property because currently we have no way of determining if managed user is a host or an attendee.",
      ),
    ),
  ),
  hidden: v.optional(v.boolean()),
  bookingRequiresAuthentication: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    ),
  ),
  disableCancelling: v.optional(
    v.pipe(
      DisableCancelling20240614Schema,
      v.description('Settings for disabling cancelling of this event type.'),
      v.metadata({ examples: [{ disabled: true }] }),
    ),
  ),
  disableRescheduling: v.optional(
    v.pipe(
      DisableRescheduling20240614Schema,
      v.description(
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
      ),
      v.metadata({ examples: [{ disabled: false, minutesBefore: 60 }] }),
    ),
  ),
  interfaceLanguage: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
      ),
    ),
  ),
  allowReschedulingPastBookings: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Enabling this option allows for past events to be rescheduled.'),
  ),
  allowReschedulingCancelledBookings: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    ),
  ),
  showOptimizedSlots: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Arrange time slots to optimize availability.'),
  ),
  locations: v.optional(
    v.pipe(
      v.array(
        v.union([
          InputAddressLocation20240614Schema,
          InputLinkLocation20240614Schema,
          InputIntegrationLocation20240614Schema,
          InputPhoneLocation20240614Schema,
          InputAttendeeAddressLocation20240614Schema,
          InputAttendeePhoneLocation20240614Schema,
          InputAttendeeDefinedLocation20240614Schema,
        ]),
      ),
      v.description(
        'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
      ),
    ),
  ),
})

export type CreateEventTypeInput20240614 = v.InferOutput<typeof CreateEventTypeInput20240614Schema>

export const OutputAddressLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `address`'),
    v.metadata({ examples: ['address'] }),
  ),
  address: v.pipe(v.string(), v.metadata({ examples: ['123 Example St, City, Country'] })),
  public: v.boolean(),
})

export type OutputAddressLocation20240614 = v.InferOutput<
  typeof OutputAddressLocation20240614Schema
>

export const OutputLinkLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `link`'),
    v.metadata({ examples: ['link'] }),
  ),
  link: v.pipe(v.string(), v.metadata({ examples: ['https://customvideo.com/join/123456'] })),
  public: v.boolean(),
})

export type OutputLinkLocation20240614 = v.InferOutput<typeof OutputLinkLocation20240614Schema>

export const OutputIntegrationLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('Only allowed value for type is `integration`'),
    v.metadata({ examples: ['integration'] }),
  ),
  integration: v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['cal-video'] }),
  ),
  link: v.optional(v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] }))),
  credentialId: v.optional(
    v.pipe(v.number(), v.description('Credential ID associated with the integration')),
  ),
})

export type OutputIntegrationLocation20240614 = v.InferOutput<
  typeof OutputIntegrationLocation20240614Schema
>

export const OutputPhoneLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `phone`'),
    v.metadata({ examples: ['phone'] }),
  ),
  phone: v.pipe(v.string(), v.metadata({ examples: ['+37120993151'] })),
  public: v.boolean(),
})

export type OutputPhoneLocation20240614 = v.InferOutput<typeof OutputPhoneLocation20240614Schema>

export const OutputOrganizersDefaultAppLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `organizersDefaultApp`'),
    v.metadata({ examples: ['organizersDefaultApp'] }),
  ),
})

export type OutputOrganizersDefaultAppLocation20240614 = v.InferOutput<
  typeof OutputOrganizersDefaultAppLocation20240614Schema
>

export const OutputUnknownLocation20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `unknown`'),
    v.metadata({ examples: ['unknown'] }),
  ),
  location: v.string(),
})

export type OutputUnknownLocation20240614 = v.InferOutput<
  typeof OutputUnknownLocation20240614Schema
>

export const EmailDefaultFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.optional(v.string(), 'email'),
    v.description('only allowed value for type is `email`'),
    v.metadata({ examples: ['email'] }),
  ),
  label: v.string(),
  required: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
      ),
    ),
  ),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both. Can only be hidden\n      for organization team event types when also providing attendee phone number booking field.",
      ),
    ),
  ),
  placeholder: v.string(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  slug: v.optional(v.string(), 'email'),
})

export type EmailDefaultFieldOutput20240614 = v.InferOutput<
  typeof EmailDefaultFieldOutput20240614Schema
>

export const NameDefaultFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.optional(v.string(), 'name'),
    v.description(
      'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
    ),
    v.metadata({ examples: ['name'] }),
  ),
  label: v.string(),
  placeholder: v.string(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
      ),
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  slug: v.optional(v.string(), 'name'),
  required: v.boolean(),
})

export type NameDefaultFieldOutput20240614 = v.InferOutput<
  typeof NameDefaultFieldOutput20240614Schema
>

export const LocationDefaultFieldOutput20240614Schema = v.object({
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  slug: v.pipe(
    v.optional(v.string(), 'location'),
    v.description(
      'This booking field is returned only if the event type has more than one location. The purpose of this field is to allow the user to select the location where the event will take place.',
    ),
  ),
  type: v.optional(v.string(), 'radioInput'),
  required: v.boolean(),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  label: v.string(),
})

export type LocationDefaultFieldOutput20240614 = v.InferOutput<
  typeof LocationDefaultFieldOutput20240614Schema
>

export const RescheduleReasonDefaultFieldOutput20240614Schema = v.object({
  slug: v.pipe(
    v.optional(v.string(), 'rescheduleReason'),
    v.description('only allowed value for type is `rescheduleReason`'),
    v.metadata({ examples: ['rescheduleReason'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=busy`,      the reschedule reason field will be prefilled with this value and disabled.',
      ),
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  type: v.optional(v.string(), 'textarea'),
})

export type RescheduleReasonDefaultFieldOutput20240614 = v.InferOutput<
  typeof RescheduleReasonDefaultFieldOutput20240614Schema
>

export const TitleDefaultFieldOutput20240614Schema = v.object({
  slug: v.pipe(
    v.optional(v.string(), 'title'),
    v.description('only allowed value for type is `title`'),
    v.metadata({ examples: ['title'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=masterclass`,      the title field will be prefilled with this value and disabled.',
      ),
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  type: v.optional(v.string(), 'text'),
})

export type TitleDefaultFieldOutput20240614 = v.InferOutput<
  typeof TitleDefaultFieldOutput20240614Schema
>

export const NotesDefaultFieldOutput20240614Schema = v.object({
  slug: v.pipe(
    v.optional(v.string(), 'notes'),
    v.description('only allowed value for type is `notes`'),
    v.metadata({ examples: ['notes'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=hello`,      the notes field will be prefilled with this value and disabled.',
      ),
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  type: v.optional(v.string(), 'textarea'),
})

export type NotesDefaultFieldOutput20240614 = v.InferOutput<
  typeof NotesDefaultFieldOutput20240614Schema
>

export const GuestsDefaultFieldOutput20240614Schema = v.object({
  slug: v.pipe(
    v.optional(v.string(), 'guests'),
    v.description('only allowed value for type is `guests`'),
    v.metadata({ examples: ['guests'] }),
  ),
  required: v.optional(v.boolean()),
  hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
      ),
    ),
  ),
  label: v.optional(v.string()),
  placeholder: v.optional(v.string()),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=lauris@cal.com`,      the guests field will be prefilled with this value and disabled.',
      ),
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always true because it's a default field"),
    v.metadata({ examples: [true] }),
  ),
  type: v.optional(v.string(), 'multiemail'),
})

export type GuestsDefaultFieldOutput20240614 = v.InferOutput<
  typeof GuestsDefaultFieldOutput20240614Schema
>

export const AddressFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `address`'),
    v.metadata({ examples: ['address'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter your address'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., 1234 Main St'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type AddressFieldOutput20240614 = v.InferOutput<typeof AddressFieldOutput20240614Schema>

export const BooleanFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `boolean`'),
    v.metadata({ examples: ['boolean'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Agree to terms?'] })),
  required: v.boolean(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type BooleanFieldOutput20240614 = v.InferOutput<typeof BooleanFieldOutput20240614Schema>

export const CheckboxGroupFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `checkbox`'),
    v.metadata({ examples: ['checkbox'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Select all that apply'] })),
  required: v.boolean(),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Checkbox 1', 'Checkbox 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type CheckboxGroupFieldOutput20240614 = v.InferOutput<
  typeof CheckboxGroupFieldOutput20240614Schema
>

export const MultiEmailFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `multiemail`'),
    v.metadata({ examples: ['multiemail'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter multiple emails'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., example@example.com'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type MultiEmailFieldOutput20240614 = v.InferOutput<
  typeof MultiEmailFieldOutput20240614Schema
>

export const MultiSelectFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `multiselect`'),
    v.metadata({ examples: ['multiselect'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please select multiple options'] })),
  required: v.boolean(),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Option 1', 'Option 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type MultiSelectFieldOutput20240614 = v.InferOutput<
  typeof MultiSelectFieldOutput20240614Schema
>

export const UrlFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `url`'),
    v.metadata({ examples: ['url'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter your text'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., Enter url here'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type UrlFieldOutput20240614 = v.InferOutput<typeof UrlFieldOutput20240614Schema>

export const NumberFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `number`'),
    v.metadata({ examples: ['number'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter a number'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., 100'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type NumberFieldOutput20240614 = v.InferOutput<typeof NumberFieldOutput20240614Schema>

export const PhoneFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `phone`'),
    v.metadata({ examples: ['phone'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.string(),
  required: v.boolean(),
  placeholder: v.string(),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type PhoneFieldOutput20240614 = v.InferOutput<typeof PhoneFieldOutput20240614Schema>

export const RadioGroupFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `radio`'),
    v.metadata({ examples: ['radio'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Select one option'] })),
  required: v.boolean(),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Radio 1', 'Radio 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type RadioGroupFieldOutput20240614 = v.InferOutput<
  typeof RadioGroupFieldOutput20240614Schema
>

export const SelectFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `select`'),
    v.metadata({ examples: ['select'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please select an option'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['Select...'] })),
  options: v.pipe(v.array(v.string()), v.metadata({ examples: [['Option 1', 'Option 2']] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type SelectFieldOutput20240614 = v.InferOutput<typeof SelectFieldOutput20240614Schema>

export const TextAreaFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `textarea`'),
    v.metadata({ examples: ['textarea'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter detailed information'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., Detailed description here...'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type TextAreaFieldOutput20240614 = v.InferOutput<typeof TextAreaFieldOutput20240614Schema>

export const TextFieldOutput20240614Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `text`'),
    v.metadata({ examples: ['text'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
    ),
    v.metadata({ examples: ['some-slug'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['Please enter your text'] })),
  required: v.boolean(),
  placeholder: v.pipe(v.string(), v.metadata({ examples: ['e.g., Enter text here'] })),
  disableOnPrefill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description(
      "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    ),
  ),
  isDefault: v.pipe(
    v.object({}),
    v.description("This property is always false because it's not default field but custom field"),
    v.metadata({ examples: [false] }),
  ),
})

export type TextFieldOutput20240614 = v.InferOutput<typeof TextFieldOutput20240614Schema>

export const BookerActiveBookingsLimitOutput20240614Schema = v.partial(
  v.object({
    maximumActiveBookings: v.pipe(
      v.number(),
      v.description('The maximum number of active bookings a booker can have for this event type.'),
      v.metadata({ examples: [3] }),
    ),
    offerReschedule: v.pipe(
      v.boolean(),
      v.description(
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
      ),
    ),
  }),
)

export type BookerActiveBookingsLimitOutput20240614 = v.InferOutput<
  typeof BookerActiveBookingsLimitOutput20240614Schema
>

export const DisableCancellingOutput20240614Schema = v.partial(
  v.object({
    disabled: v.pipe(
      v.boolean(),
      v.description('If true, cancelling is always disabled for this event type.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type DisableCancellingOutput20240614 = v.InferOutput<
  typeof DisableCancellingOutput20240614Schema
>

export const DisableReschedulingOutput20240614Schema = v.partial(
  v.object({
    disabled: v.pipe(
      v.boolean(),
      v.description('If true, rescheduling is always disabled for this event type.'),
      v.metadata({ examples: [true] }),
    ),
    minutesBefore: v.pipe(
      v.number(),
      v.description(
        'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
      ),
      v.metadata({ examples: [60] }),
    ),
  }),
)

export type DisableReschedulingOutput20240614 = v.InferOutput<
  typeof DisableReschedulingOutput20240614Schema
>

export const EventTypeOutput20240614Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1] })),
  lengthInMinutes: v.pipe(v.number(), v.metadata({ examples: [60] })),
  lengthInMinutesOptions: v.optional(
    v.pipe(
      v.array(v.number()),
      v.description(
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      ),
      v.metadata({ examples: [[15, 30, 60]] }),
    ),
  ),
  title: v.pipe(v.string(), v.metadata({ examples: ['Learn the secrets of masterchief!'] })),
  slug: v.pipe(v.string(), v.metadata({ examples: ['learn-the-secrets-of-masterchief'] })),
  description: v.pipe(
    v.string(),
    v.metadata({
      examples: ['Discover the culinary wonders of Argentina by making the best flan ever!'],
    }),
  ),
  locations: v.array(
    v.union([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: v.array(
    v.union([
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
  disableGuests: v.boolean(),
  slotInterval: v.optional(v.pipe(v.nullable(v.object({})), v.metadata({ examples: [60] }))),
  minimumBookingNotice: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  beforeEventBuffer: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  afterEventBuffer: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  recurrence: v.nullable(Recurrence20240614Schema),
  metadata: v.object({}),
  price: v.number(),
  currency: v.string(),
  lockTimeZoneToggleOnBookingPage: v.boolean(),
  seatsPerTimeSlot: v.optional(v.nullable(v.object({}))),
  forwardParamsSuccessRedirect: v.nullable(v.object({})),
  successRedirectUrl: v.nullable(v.object({})),
  isInstantEvent: v.boolean(),
  seatsShowAvailabilityCount: v.optional(v.nullable(v.boolean())),
  scheduleId: v.nullable(v.number()),
  bookingLimitsCount: v.optional(v.object({})),
  bookerActiveBookingsLimit: v.optional(BookerActiveBookingsLimitOutput20240614Schema),
  onlyShowFirstAvailableSlot: v.optional(v.boolean()),
  bookingLimitsDuration: v.optional(v.object({})),
  bookingWindow: v.optional(
    v.pipe(
      v.array(
        v.union([
          BusinessDaysWindow20240614Schema,
          CalendarDaysWindow20240614Schema,
          RangeWindow20240614Schema,
        ]),
      ),
      v.description('Limit how far in the future this event can be booked'),
    ),
  ),
  bookerLayouts: v.optional(BookerLayouts20240614Schema),
  confirmationPolicy: v.optional(v.object({})),
  requiresBookerEmailVerification: v.optional(v.boolean()),
  hideCalendarNotes: v.optional(v.boolean()),
  color: v.optional(EventTypeColor20240614Schema),
  seats: v.optional(Seats20240614Schema),
  offsetStart: v.optional(v.number()),
  customName: v.optional(v.string()),
  destinationCalendar: v.optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: v.optional(v.boolean()),
  hideCalendarEventDetails: v.optional(v.boolean()),
  hideOrganizerEmail: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      ),
    ),
  ),
  calVideoSettings: v.optional(
    v.pipe(CalVideoSettingsSchema, v.description('Cal video settings for the event type')),
  ),
  hidden: v.boolean(),
  bookingRequiresAuthentication: v.pipe(
    v.boolean(),
    v.description(
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    ),
  ),
  disableCancelling: v.optional(
    v.pipe(
      DisableCancellingOutput20240614Schema,
      v.description('Settings for disabling cancelling of this event type.'),
    ),
  ),
  disableRescheduling: v.optional(
    v.pipe(
      DisableReschedulingOutput20240614Schema,
      v.description(
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
      ),
    ),
  ),
  interfaceLanguage: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Set preferred language for the booking interface.'),
    ),
  ),
  allowReschedulingPastBookings: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enabling this option allows for past events to be rescheduled.'),
    ),
  ),
  allowReschedulingCancelledBookings: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
      ),
    ),
  ),
  showOptimizedSlots: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('Arrange time slots to optimize availability.')),
  ),
  ownerId: v.pipe(v.number(), v.metadata({ examples: [10] })),
  users: v.array(v.string()),
  bookingUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Full URL to the booking page for this event type'),
    v.metadata({ examples: ['https://cal.com/john-doe/30min'] }),
  ),
})

export type EventTypeOutput20240614 = v.InferOutput<typeof EventTypeOutput20240614Schema>

export const CreateEventTypeOutput20240614Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: EventTypeOutput20240614Schema,
})

export type CreateEventTypeOutput20240614 = v.InferOutput<
  typeof CreateEventTypeOutput20240614Schema
>

export const EventTypeTeamSchema = v.object({
  id: v.number(),
  slug: v.string(),
  bannerUrl: v.string(),
  name: v.string(),
  logoUrl: v.string(),
  weekStart: v.string(),
  brandColor: v.string(),
  darkBrandColor: v.string(),
  theme: v.string(),
})

export type EventTypeTeam = v.InferOutput<typeof EventTypeTeamSchema>

export const TeamEventTypeOutput20240614Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1] })),
  lengthInMinutes: v.pipe(v.number(), v.metadata({ examples: [60] })),
  lengthInMinutesOptions: v.optional(
    v.pipe(
      v.array(v.number()),
      v.description(
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      ),
      v.metadata({ examples: [[15, 30, 60]] }),
    ),
  ),
  title: v.pipe(v.string(), v.metadata({ examples: ['Learn the secrets of masterchief!'] })),
  slug: v.pipe(v.string(), v.metadata({ examples: ['learn-the-secrets-of-masterchief'] })),
  description: v.pipe(
    v.string(),
    v.metadata({
      examples: ['Discover the culinary wonders of Argentina by making the best flan ever!'],
    }),
  ),
  locations: v.array(
    v.union([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: v.array(
    v.union([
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
  disableGuests: v.boolean(),
  slotInterval: v.optional(v.pipe(v.nullable(v.object({})), v.metadata({ examples: [60] }))),
  minimumBookingNotice: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  beforeEventBuffer: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  afterEventBuffer: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  recurrence: v.nullable(Recurrence20240614Schema),
  metadata: v.object({}),
  price: v.number(),
  currency: v.string(),
  lockTimeZoneToggleOnBookingPage: v.boolean(),
  seatsPerTimeSlot: v.optional(v.nullable(v.object({}))),
  forwardParamsSuccessRedirect: v.nullable(v.object({})),
  successRedirectUrl: v.nullable(v.object({})),
  isInstantEvent: v.boolean(),
  seatsShowAvailabilityCount: v.optional(v.nullable(v.boolean())),
  scheduleId: v.nullable(v.number()),
  bookingLimitsCount: v.optional(v.object({})),
  bookerActiveBookingsLimit: v.optional(BookerActiveBookingsLimitOutput20240614Schema),
  onlyShowFirstAvailableSlot: v.optional(v.boolean()),
  bookingLimitsDuration: v.optional(v.object({})),
  bookingWindow: v.optional(
    v.pipe(
      v.array(
        v.union([
          BusinessDaysWindow20240614Schema,
          CalendarDaysWindow20240614Schema,
          RangeWindow20240614Schema,
        ]),
      ),
      v.description('Limit how far in the future this event can be booked'),
    ),
  ),
  bookerLayouts: v.optional(BookerLayouts20240614Schema),
  confirmationPolicy: v.optional(v.object({})),
  requiresBookerEmailVerification: v.optional(v.boolean()),
  hideCalendarNotes: v.optional(v.boolean()),
  color: v.optional(EventTypeColor20240614Schema),
  seats: v.optional(Seats20240614Schema),
  offsetStart: v.optional(v.number()),
  customName: v.optional(v.string()),
  destinationCalendar: v.optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: v.optional(v.boolean()),
  hideCalendarEventDetails: v.optional(v.boolean()),
  hideOrganizerEmail: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      ),
    ),
  ),
  calVideoSettings: v.optional(
    v.pipe(CalVideoSettingsSchema, v.description('Cal video settings for the event type')),
  ),
  hidden: v.boolean(),
  bookingRequiresAuthentication: v.pipe(
    v.boolean(),
    v.description(
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    ),
  ),
  disableCancelling: v.optional(
    v.pipe(
      DisableCancellingOutput20240614Schema,
      v.description('Settings for disabling cancelling of this event type.'),
    ),
  ),
  disableRescheduling: v.optional(
    v.pipe(
      DisableReschedulingOutput20240614Schema,
      v.description(
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
      ),
    ),
  ),
  interfaceLanguage: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Set preferred language for the booking interface.'),
    ),
  ),
  allowReschedulingPastBookings: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enabling this option allows for past events to be rescheduled.'),
    ),
  ),
  allowReschedulingCancelledBookings: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
      ),
    ),
  ),
  showOptimizedSlots: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('Arrange time slots to optimize availability.')),
  ),
  teamId: v.number(),
  ownerId: v.optional(v.nullable(v.object({}))),
  parentEventTypeId: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'For managed event types, parent event type is the event type that this event type is based on',
      ),
    ),
  ),
  hosts: v.array(v.string()),
  assignAllTeamMembers: v.optional(v.boolean()),
  schedulingType: v.picklist(['roundRobin', 'collective', 'managed']),
  team: EventTypeTeamSchema,
  emailSettings: v.optional(
    v.pipe(
      EmailSettings20240614Schema,
      v.description(
        'Email settings for this event type. Only available for organization team event types.',
      ),
    ),
  ),
  rescheduleWithSameRoundRobinHost: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Rescheduled events will be assigned to the same host as initially scheduled.'),
    ),
  ),
})

export type TeamEventTypeOutput20240614 = v.InferOutput<typeof TeamEventTypeOutput20240614Schema>

export const GetEventTypeOutput20240614Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.union([EventTypeOutput20240614Schema, TeamEventTypeOutput20240614Schema]),
})

export type GetEventTypeOutput20240614 = v.InferOutput<typeof GetEventTypeOutput20240614Schema>

export const GetEventTypesOutput20240614Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(EventTypeOutput20240614Schema),
})

export type GetEventTypesOutput20240614 = v.InferOutput<typeof GetEventTypesOutput20240614Schema>

export const UpdateEventTypeInput20240614Schema = v.object({
  lengthInMinutes: v.optional(v.pipe(v.number(), v.metadata({ examples: [60] }))),
  lengthInMinutesOptions: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      ),
      v.metadata({ examples: [[15, 30, 60]] }),
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Learn the secrets of masterchief!'] })),
  ),
  slug: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['learn-the-secrets-of-masterchief'] })),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: ['Discover the culinary wonders of the Argentina by making the best flan ever!'],
      }),
    ),
  ),
  bookingFields: v.optional(
    v.pipe(
      v.array(
        v.union([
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
      ),
      v.description(
        'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
      ),
    ),
  ),
  disableGuests: v.optional(
    v.pipe(
      v.boolean(),
      v.description("If true, person booking this event can't add guests via their emails."),
    ),
  ),
  slotInterval: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
      ),
    ),
  ),
  minimumBookingNotice: v.optional(
    v.pipe(
      v.number(),
      v.description('Minimum number of minutes before the event that a booking can be made.'),
    ),
  ),
  beforeEventBuffer: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
      ),
    ),
  ),
  afterEventBuffer: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
      ),
    ),
  ),
  scheduleId: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "If you want that this event has different schedule than user's default one you can specify it here.",
      ),
    ),
  ),
  bookingLimitsCount: v.optional(
    v.pipe(
      v.union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema]),
      v.description('Limit how many times this event can be booked'),
    ),
  ),
  bookerActiveBookingsLimit: v.optional(
    v.pipe(
      v.union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema]),
      v.description('Limit the number of active bookings a booker can make for this event type.'),
    ),
  ),
  onlyShowFirstAvailableSlot: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
      ),
    ),
  ),
  bookingLimitsDuration: v.optional(
    v.pipe(
      v.union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema]),
      v.description('Limit total amount of time that this event can be booked'),
    ),
  ),
  bookingWindow: v.optional(
    v.pipe(
      v.union([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
        Disabled20240614Schema,
      ]),
      v.description('Limit how far in the future this event can be booked'),
    ),
  ),
  offsetStart: v.optional(
    v.pipe(
      v.number(),
      v.description('Offset timeslots shown to bookers by a specified number of minutes'),
    ),
  ),
  bookerLayouts: v.optional(
    v.pipe(
      BookerLayouts20240614Schema,
      v.description(
        'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
      ),
    ),
  ),
  confirmationPolicy: v.optional(
    v.pipe(
      v.union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema]),
      v.description(
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
      ),
    ),
  ),
  recurrence: v.optional(
    v.pipe(
      v.union([Recurrence20240614Schema, Disabled20240614Schema]),
      v.description('Create a recurring event type.'),
    ),
  ),
  requiresBookerEmailVerification: v.optional(v.boolean()),
  hideCalendarNotes: v.optional(v.boolean()),
  lockTimeZoneToggleOnBookingPage: v.optional(v.boolean()),
  color: v.optional(EventTypeColor20240614Schema),
  seats: v.optional(
    v.pipe(
      v.union([Seats20240614Schema, Disabled20240614Schema]),
      v.description('Create an event type with multiple seats.'),
    ),
  ),
  customName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
      ),
      v.metadata({ examples: ['{Event type title} between {Organiser} and {Scheduler}'] }),
    ),
  ),
  destinationCalendar: v.optional(DestinationCalendar20240614Schema),
  useDestinationCalendarEmail: v.optional(v.boolean()),
  hideCalendarEventDetails: v.optional(v.boolean()),
  successRedirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
      ),
      v.metadata({ examples: ['https://masterchief.com/argentina/flan/video/9129412'] }),
    ),
  ),
  hideOrganizerEmail: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
      ),
    ),
  ),
  calVideoSettings: v.optional(
    v.pipe(CalVideoSettingsSchema, v.description('Cal video settings for the event type')),
  ),
  hidden: v.optional(v.boolean()),
  bookingRequiresAuthentication: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    ),
  ),
  disableCancelling: v.optional(
    v.pipe(
      DisableCancelling20240614Schema,
      v.description('Settings for disabling cancelling of this event type.'),
      v.metadata({ examples: [{ disabled: true }] }),
    ),
  ),
  disableRescheduling: v.optional(
    v.pipe(
      DisableRescheduling20240614Schema,
      v.description(
        'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
      ),
      v.metadata({ examples: [{ disabled: false, minutesBefore: 60 }] }),
    ),
  ),
  interfaceLanguage: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
      ),
    ),
  ),
  allowReschedulingPastBookings: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Enabling this option allows for past events to be rescheduled.'),
  ),
  allowReschedulingCancelledBookings: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    ),
  ),
  showOptimizedSlots: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Arrange time slots to optimize availability.'),
  ),
  locations: v.optional(
    v.pipe(
      v.array(
        v.union([
          InputAddressLocation20240614Schema,
          InputLinkLocation20240614Schema,
          InputIntegrationLocation20240614Schema,
          InputPhoneLocation20240614Schema,
          InputAttendeeAddressLocation20240614Schema,
          InputAttendeePhoneLocation20240614Schema,
          InputAttendeeDefinedLocation20240614Schema,
        ]),
      ),
      v.description(
        'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
      ),
    ),
  ),
})

export type UpdateEventTypeInput20240614 = v.InferOutput<typeof UpdateEventTypeInput20240614Schema>

export const UpdateEventTypeOutput20240614Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: EventTypeOutput20240614Schema,
})

export type UpdateEventTypeOutput20240614 = v.InferOutput<
  typeof UpdateEventTypeOutput20240614Schema
>

export const DeleteData20240614Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1] })),
  lengthInMinutes: v.pipe(v.number(), v.metadata({ examples: [60] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Learn the secrets of masterchief!'] })),
  slug: v.string(),
})

export type DeleteData20240614 = v.InferOutput<typeof DeleteData20240614Schema>

export const DeleteEventTypeOutput20240614Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: DeleteData20240614Schema,
})

export type DeleteEventTypeOutput20240614 = v.InferOutput<
  typeof DeleteEventTypeOutput20240614Schema
>

export const SelectedCalendarsInputDtoSchema = v.object({
  integration: v.string(),
  externalId: v.string(),
  credentialId: v.number(),
  delegationCredentialId: v.optional(v.string()),
})

export type SelectedCalendarsInputDto = v.InferOutput<typeof SelectedCalendarsInputDtoSchema>

export const SelectedCalendarOutputDtoSchema = v.object({
  userId: v.number(),
  integration: v.string(),
  externalId: v.string(),
  credentialId: v.nullable(v.number()),
})

export type SelectedCalendarOutputDto = v.InferOutput<typeof SelectedCalendarOutputDtoSchema>

export const SelectedCalendarOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: SelectedCalendarOutputDtoSchema,
})

export type SelectedCalendarOutputResponseDto = v.InferOutput<
  typeof SelectedCalendarOutputResponseDtoSchema
>

export const StripConnectOutputDtoSchema = v.object({ authUrl: v.string() })

export type StripConnectOutputDto = v.InferOutput<typeof StripConnectOutputDtoSchema>

export const StripConnectOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: StripConnectOutputDtoSchema,
})

export type StripConnectOutputResponseDto = v.InferOutput<
  typeof StripConnectOutputResponseDtoSchema
>

export const StripCredentialsSaveOutputResponseDtoSchema = v.object({ url: v.string() })

export type StripCredentialsSaveOutputResponseDto = v.InferOutput<
  typeof StripCredentialsSaveOutputResponseDtoSchema
>

export const StripCredentialsCheckOutputResponseDtoSchema = v.object({
  status: v.pipe(v.object({}), v.metadata({ examples: ['success'] })),
})

export type StripCredentialsCheckOutputResponseDto = v.InferOutput<
  typeof StripCredentialsCheckOutputResponseDtoSchema
>

export const ScheduleAvailabilityInput20240611Schema = v.object({
  days: v.pipe(
    v.array(
      v.picklist(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
    ),
    v.description('Array of days when schedule is active.'),
    v.metadata({ examples: [['Monday', 'Tuesday']] }),
  ),
  startTime: v.pipe(
    v.string(),
    v.description('startTime must be a valid time in format HH:MM e.g. 08:00'),
    v.metadata({ examples: ['08:00'] }),
  ),
  endTime: v.pipe(
    v.string(),
    v.description('endTime must be a valid time in format HH:MM e.g. 15:00'),
    v.metadata({ examples: ['15:00'] }),
  ),
})

export type ScheduleAvailabilityInput20240611 = v.InferOutput<
  typeof ScheduleAvailabilityInput20240611Schema
>

export const ScheduleOverrideInput20240611Schema = v.object({
  date: v.pipe(v.string(), v.metadata({ examples: ['2024-05-20'] })),
  startTime: v.pipe(
    v.string(),
    v.description('startTime must be a valid time in format HH:MM e.g. 12:00'),
    v.metadata({ examples: ['12:00'] }),
  ),
  endTime: v.pipe(
    v.string(),
    v.description('endTime must be a valid time in format HH:MM e.g. 13:00'),
    v.metadata({ examples: ['13:00'] }),
  ),
})

export type ScheduleOverrideInput20240611 = v.InferOutput<
  typeof ScheduleOverrideInput20240611Schema
>

export const CreateScheduleInput20240611Schema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Catch up hours'] })),
  timeZone: v.pipe(
    v.string(),
    v.description(
      'Timezone is used to calculate available times when an event using the schedule is booked.',
    ),
    v.metadata({ examples: ['Europe/Rome'] }),
  ),
  availability: v.optional(
    v.pipe(
      v.array(ScheduleAvailabilityInput20240611Schema),
      v.description(
        'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
      ),
      v.metadata({
        examples: [
          [
            { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
            { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
          ],
        ],
      }),
    ),
  ),
  isDefault: v.pipe(
    v.boolean(),
    v.description(
      'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone.\n    Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
    ),
    v.metadata({ examples: [true] }),
  ),
  overrides: v.optional(
    v.pipe(
      v.array(ScheduleOverrideInput20240611Schema),
      v.description('Need to change availability for a specific date? Add an override.'),
      v.metadata({ examples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]] }),
    ),
  ),
})

export type CreateScheduleInput20240611 = v.InferOutput<typeof CreateScheduleInput20240611Schema>

export const ScheduleOutput20240611Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [254] })),
  ownerId: v.pipe(v.number(), v.metadata({ examples: [478] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['Catch up hours'] })),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['Europe/Rome'] })),
  availability: v.pipe(
    v.array(ScheduleAvailabilityInput20240611Schema),
    v.metadata({
      examples: [
        [
          { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
          { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
        ],
      ],
    }),
  ),
  isDefault: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  overrides: v.pipe(
    v.array(ScheduleOverrideInput20240611Schema),
    v.metadata({ examples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]] }),
  ),
})

export type ScheduleOutput20240611 = v.InferOutput<typeof ScheduleOutput20240611Schema>

export const CreateScheduleOutput20240611Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ScheduleOutput20240611Schema,
})

export type CreateScheduleOutput20240611 = v.InferOutput<typeof CreateScheduleOutput20240611Schema>

export const GetDefaultScheduleOutput20240611Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ScheduleOutput20240611Schema,
})

export type GetDefaultScheduleOutput20240611 = v.InferOutput<
  typeof GetDefaultScheduleOutput20240611Schema
>

export const GetScheduleOutput20240611Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.nullable(ScheduleOutput20240611Schema),
  error: v.optional(v.object({})),
})

export type GetScheduleOutput20240611 = v.InferOutput<typeof GetScheduleOutput20240611Schema>

export const GetSchedulesOutput20240611Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(ScheduleOutput20240611Schema),
  error: v.optional(v.object({})),
})

export type GetSchedulesOutput20240611 = v.InferOutput<typeof GetSchedulesOutput20240611Schema>

export const UpdateScheduleInput20240611Schema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['One-on-one coaching'] })),
    timeZone: v.pipe(v.string(), v.metadata({ examples: ['Europe/Rome'] })),
    availability: v.pipe(
      v.array(ScheduleAvailabilityInput20240611Schema),
      v.metadata({
        examples: [[{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }]],
      }),
    ),
    isDefault: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    overrides: v.pipe(
      v.array(ScheduleOverrideInput20240611Schema),
      v.metadata({ examples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]] }),
    ),
  }),
)

export type UpdateScheduleInput20240611 = v.InferOutput<typeof UpdateScheduleInput20240611Schema>

export const UpdateScheduleOutput20240611Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ScheduleOutput20240611Schema,
  error: v.optional(v.object({})),
})

export type UpdateScheduleOutput20240611 = v.InferOutput<typeof UpdateScheduleOutput20240611Schema>

export const DeleteScheduleOutput20240611Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
})

export type DeleteScheduleOutput20240611 = v.InferOutput<typeof DeleteScheduleOutput20240611Schema>

export const CreatePrivateLinkInputSchema = v.object({
  expiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date for time-based links'),
      v.metadata({ examples: ['2024-12-31T23:59:59.000Z'] }),
    ),
  ),
  maxUsageCount: v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(1)), 1),
    v.description(
      'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
    ),
    v.metadata({ examples: [10] }),
  ),
})

export type CreatePrivateLinkInput = v.InferOutput<typeof CreatePrivateLinkInputSchema>

export const TimeBasedPrivateLinkOutputSchema = v.object({
  linkId: v.pipe(
    v.string(),
    v.description('The private link ID'),
    v.metadata({ examples: ['abc123def456'] }),
  ),
  eventTypeId: v.pipe(
    v.number(),
    v.description('Event type ID this link belongs to'),
    v.metadata({ examples: [123] }),
  ),
  isExpired: v.pipe(
    v.boolean(),
    v.description('Whether the link is currently expired'),
    v.metadata({ examples: [false] }),
  ),
  bookingUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Full booking URL for this private link'),
    v.metadata({ examples: ['https://cal.com/d/abc123def456/30min'] }),
  ),
  expiresAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Expiration date for this time-based link'),
    v.metadata({ examples: ['2025-12-31T23:59:59.000Z'] }),
  ),
})

export type TimeBasedPrivateLinkOutput = v.InferOutput<typeof TimeBasedPrivateLinkOutputSchema>

export const UsageBasedPrivateLinkOutputSchema = v.object({
  linkId: v.pipe(
    v.string(),
    v.description('The private link ID'),
    v.metadata({ examples: ['abc123def456'] }),
  ),
  eventTypeId: v.pipe(
    v.number(),
    v.description('Event type ID this link belongs to'),
    v.metadata({ examples: [123] }),
  ),
  isExpired: v.pipe(
    v.boolean(),
    v.description('Whether the link is currently expired'),
    v.metadata({ examples: [false] }),
  ),
  bookingUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Full booking URL for this private link'),
    v.metadata({ examples: ['https://cal.com/d/abc123def456/30min'] }),
  ),
  maxUsageCount: v.pipe(
    v.number(),
    v.description('Maximum number of times this link can be used'),
    v.metadata({ examples: [10] }),
  ),
  usageCount: v.pipe(
    v.number(),
    v.description('Current usage count for this link'),
    v.metadata({ examples: [3] }),
  ),
})

export type UsageBasedPrivateLinkOutput = v.InferOutput<typeof UsageBasedPrivateLinkOutputSchema>

export const CreatePrivateLinkOutputSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description('Response status'),
    v.metadata({ examples: ['success'] }),
  ),
  data: v.pipe(
    v.union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema]),
    v.description('Created private link data (either time-based or usage-based)'),
  ),
})

export type CreatePrivateLinkOutput = v.InferOutput<typeof CreatePrivateLinkOutputSchema>

export const GetPrivateLinksOutputSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description('Response status'),
    v.metadata({ examples: ['success'] }),
  ),
  data: v.pipe(
    v.array(v.union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema])),
    v.description('Array of private links for the event type (mix of time-based and usage-based)'),
  ),
})

export type GetPrivateLinksOutput = v.InferOutput<typeof GetPrivateLinksOutputSchema>

export const UpdatePrivateLinkBodySchema = v.partial(
  v.object({
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('New expiration date for time-based links'),
      v.metadata({ examples: ['2024-12-31T23:59:59.000Z'] }),
    ),
    maxUsageCount: v.pipe(
      v.pipe(v.number(), v.minValue(1)),
      v.description('New maximum number of times the link can be used'),
      v.metadata({ examples: [10] }),
    ),
  }),
)

export type UpdatePrivateLinkBody = v.InferOutput<typeof UpdatePrivateLinkBodySchema>

export const UpdatePrivateLinkOutputSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description('Response status'),
    v.metadata({ examples: ['success'] }),
  ),
  data: v.pipe(
    v.union([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema]),
    v.description('Updated private link data (either time-based or usage-based)'),
  ),
})

export type UpdatePrivateLinkOutput = v.InferOutput<typeof UpdatePrivateLinkOutputSchema>

export const DeletePrivateLinkOutputSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description('Response status'),
    v.metadata({ examples: ['success'] }),
  ),
  data: v.pipe(
    v.partial(
      v.object({
        linkId: v.pipe(v.string(), v.metadata({ examples: ['abc123def456'] })),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Private link deleted successfully'] }),
        ),
      }),
    ),
    v.description('Deleted link information'),
  ),
})

export type DeletePrivateLinkOutput = v.InferOutput<typeof DeletePrivateLinkOutputSchema>

export const MeOrgOutputSchema = v.object({ isPlatform: v.boolean(), id: v.number() })

export type MeOrgOutput = v.InferOutput<typeof MeOrgOutputSchema>

export const MeOutputSchema = v.object({
  id: v.number(),
  username: v.string(),
  email: v.string(),
  name: v.nullable(v.string()),
  avatarUrl: v.nullable(v.string()),
  bio: v.nullable(v.string()),
  timeFormat: v.number(),
  defaultScheduleId: v.nullable(v.number()),
  weekStart: v.string(),
  timeZone: v.string(),
  organizationId: v.nullable(v.number()),
  organization: v.optional(MeOrgOutputSchema),
})

export type MeOutput = v.InferOutput<typeof MeOutputSchema>

export const GetMeOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: MeOutputSchema,
})

export type GetMeOutput = v.InferOutput<typeof GetMeOutputSchema>

export const UpdateMeOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: MeOutputSchema,
})

export type UpdateMeOutput = v.InferOutput<typeof UpdateMeOutputSchema>

export const CreateIcsFeedInputDtoSchema = v.object({
  urls: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['https://cal.com/ics/feed.ics'] }))),
    v.description('An array of ICS URLs'),
    v.metadata({ examples: [['https://cal.com/ics/feed.ics', 'http://cal.com/ics/feed.ics']] }),
  ),
  readOnly: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to allowing writing to the calendar or not'),
    v.metadata({ examples: [false] }),
  ),
})

export type CreateIcsFeedInputDto = v.InferOutput<typeof CreateIcsFeedInputDtoSchema>

export const CreateIcsFeedOutputSchema = v.object({
  id: v.pipe(
    v.number(),
    v.description('The id of the calendar credential'),
    v.metadata({ examples: [1234567890] }),
  ),
  type: v.pipe(
    v.string(),
    v.description('The type of the calendar'),
    v.metadata({ examples: ['ics-feed_calendar'] }),
  ),
  userId: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The user id of the user that created the calendar'),
    v.metadata({ examples: [1234567890] }),
  ),
  teamId: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The team id of the user that created the calendar'),
    v.metadata({ examples: [1234567890] }),
  ),
  appId: v.pipe(
    v.nullable(v.string()),
    v.description('The slug of the calendar'),
    v.metadata({ examples: ['ics-feed'] }),
  ),
  invalid: v.pipe(
    v.nullable(v.boolean()),
    v.description('Whether the calendar credentials are valid or not'),
    v.metadata({ examples: [false] }),
  ),
})

export type CreateIcsFeedOutput = v.InferOutput<typeof CreateIcsFeedOutputSchema>

export const CreateIcsFeedOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: CreateIcsFeedOutputSchema,
})

export type CreateIcsFeedOutputResponseDto = v.InferOutput<
  typeof CreateIcsFeedOutputResponseDtoSchema
>

export const BusyTimesOutputSchema = v.object({
  start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: v.optional(v.nullable(v.string())),
})

export type BusyTimesOutput = v.InferOutput<typeof BusyTimesOutputSchema>

export const GetBusyTimesOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(BusyTimesOutputSchema),
})

export type GetBusyTimesOutput = v.InferOutput<typeof GetBusyTimesOutputSchema>

export const IntegrationSchema = v.object({
  appData: v.optional(v.nullable(v.object({}))),
  dirName: v.optional(v.string()),
  __template: v.optional(v.string()),
  name: v.string(),
  description: v.string(),
  installed: v.optional(v.boolean()),
  type: v.string(),
  title: v.optional(v.string()),
  variant: v.string(),
  category: v.optional(v.string()),
  categories: v.array(v.string()),
  logo: v.string(),
  publisher: v.string(),
  slug: v.string(),
  url: v.string(),
  email: v.string(),
  locationOption: v.nullable(v.object({})),
})

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const PrimarySchema = v.object({
  externalId: v.string(),
  integration: v.optional(v.string()),
  name: v.optional(v.string()),
  primary: v.nullable(v.boolean()),
  readOnly: v.boolean(),
  email: v.optional(v.string()),
  isSelected: v.boolean(),
  credentialId: v.number(),
  delegationCredentialId: v.optional(v.nullable(v.string())),
})

export type Primary = v.InferOutput<typeof PrimarySchema>

export const CalendarSchema = v.object({
  externalId: v.string(),
  integration: v.optional(v.string()),
  name: v.optional(v.string()),
  primary: v.optional(v.nullable(v.boolean())),
  readOnly: v.boolean(),
  email: v.optional(v.string()),
  isSelected: v.boolean(),
  credentialId: v.number(),
  delegationCredentialId: v.optional(v.nullable(v.string())),
})

export type Calendar = v.InferOutput<typeof CalendarSchema>

export const ConnectedCalendarSchema = v.object({
  integration: IntegrationSchema,
  credentialId: v.number(),
  delegationCredentialId: v.optional(v.nullable(v.string())),
  primary: v.optional(PrimarySchema),
  calendars: v.optional(v.array(CalendarSchema)),
})

export type ConnectedCalendar = v.InferOutput<typeof ConnectedCalendarSchema>

export const DestinationCalendarSchema = v.object({
  id: v.object({}),
  integration: v.string(),
  externalId: v.string(),
  primaryEmail: v.nullable(v.string()),
  userId: v.nullable(v.number()),
  eventTypeId: v.nullable(v.number()),
  credentialId: v.nullable(v.number()),
  delegationCredentialId: v.optional(v.nullable(v.string())),
  name: v.optional(v.nullable(v.string())),
  primary: v.optional(v.boolean()),
  readOnly: v.optional(v.boolean()),
  email: v.optional(v.string()),
  integrationTitle: v.optional(v.string()),
})

export type DestinationCalendar = v.InferOutput<typeof DestinationCalendarSchema>

export const ConnectedCalendarsDataSchema = v.object({
  connectedCalendars: v.array(ConnectedCalendarSchema),
  destinationCalendar: DestinationCalendarSchema,
})

export type ConnectedCalendarsData = v.InferOutput<typeof ConnectedCalendarsDataSchema>

export const ConnectedCalendarsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ConnectedCalendarsDataSchema,
})

export type ConnectedCalendarsOutput = v.InferOutput<typeof ConnectedCalendarsOutputSchema>

export const CreateCalendarCredentialsInputSchema = v.object({
  username: v.string(),
  password: v.string(),
})

export type CreateCalendarCredentialsInput = v.InferOutput<
  typeof CreateCalendarCredentialsInputSchema
>

export const DeleteCalendarCredentialsInputBodyDtoSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
    ),
    v.metadata({ examples: [10] }),
  ),
})

export type DeleteCalendarCredentialsInputBodyDto = v.InferOutput<
  typeof DeleteCalendarCredentialsInputBodyDtoSchema
>

export const DeletedCalendarCredentialsOutputDtoSchema = v.object({
  id: v.number(),
  type: v.string(),
  userId: v.nullable(v.number()),
  teamId: v.nullable(v.number()),
  appId: v.nullable(v.string()),
  invalid: v.nullable(v.boolean()),
})

export type DeletedCalendarCredentialsOutputDto = v.InferOutput<
  typeof DeletedCalendarCredentialsOutputDtoSchema
>

export const DeletedCalendarCredentialsOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: DeletedCalendarCredentialsOutputDtoSchema,
})

export type DeletedCalendarCredentialsOutputResponseDto = v.InferOutput<
  typeof DeletedCalendarCredentialsOutputResponseDtoSchema
>

export const BookingInputAddressLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `address` - it refers to address defined by the organizer.',
    ),
    v.metadata({ examples: ['address'] }),
  ),
})

export type BookingInputAddressLocation20240813 = v.InferOutput<
  typeof BookingInputAddressLocation20240813Schema
>

export const BookingInputAttendeeAddressLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeeAddress`'),
    v.metadata({ examples: ['attendeeAddress'] }),
  ),
  address: v.pipe(v.string(), v.metadata({ examples: ['123 Example St, City, Country'] })),
})

export type BookingInputAttendeeAddressLocation20240813 = v.InferOutput<
  typeof BookingInputAttendeeAddressLocation20240813Schema
>

export const BookingInputAttendeeDefinedLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeeDefined`'),
    v.metadata({ examples: ['attendeeDefined'] }),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['321 Example St, City, Country'] })),
})

export type BookingInputAttendeeDefinedLocation20240813 = v.InferOutput<
  typeof BookingInputAttendeeDefinedLocation20240813Schema
>

export const BookingInputAttendeePhoneLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeePhone`'),
    v.metadata({ examples: ['attendeePhone'] }),
  ),
  phone: v.pipe(v.string(), v.metadata({ examples: ['+37120993151'] })),
})

export type BookingInputAttendeePhoneLocation20240813 = v.InferOutput<
  typeof BookingInputAttendeePhoneLocation20240813Schema
>

export const BookingInputIntegrationLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `integration`'),
    v.metadata({ examples: ['integration'] }),
  ),
  integration: v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['cal-video'] }),
  ),
})

export type BookingInputIntegrationLocation20240813 = v.InferOutput<
  typeof BookingInputIntegrationLocation20240813Schema
>

export const BookingInputLinkLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `link` - it refers to link defined by the organizer.',
    ),
    v.metadata({ examples: ['link'] }),
  ),
})

export type BookingInputLinkLocation20240813 = v.InferOutput<
  typeof BookingInputLinkLocation20240813Schema
>

export const BookingInputPhoneLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
    ),
    v.metadata({ examples: ['phone'] }),
  ),
})

export type BookingInputPhoneLocation20240813 = v.InferOutput<
  typeof BookingInputPhoneLocation20240813Schema
>

export const BookingInputOrganizersDefaultAppLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only available for team event types and the only allowed value for type is `organizersDefaultApp` - it refers to the default app defined by the organizer.',
    ),
    v.metadata({ examples: ['organizersDefaultApp'] }),
  ),
})

export type BookingInputOrganizersDefaultAppLocation20240813 = v.InferOutput<
  typeof BookingInputOrganizersDefaultAppLocation20240813Schema
>

export const ValidateBookingLocation20240813Schema = v.partial(v.object({}))

export type ValidateBookingLocation20240813 = v.InferOutput<
  typeof ValidateBookingLocation20240813Schema
>

export const CreateBookingAttendeeSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the attendee.'),
    v.metadata({ examples: ['John Doe'] }),
  ),
  timeZone: v.pipe(
    v.string(),
    v.description('The time zone of the attendee.'),
    v.metadata({ examples: ['America/New_York'] }),
  ),
  phoneNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('The phone number of the attendee in international format.'),
      v.metadata({ examples: ['+919876543210'] }),
    ),
  ),
  language: v.pipe(
    v.optional(
      v.picklist([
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
      ]),
      'en',
    ),
    v.description('The preferred language of the attendee. Used for booking confirmation.'),
    v.metadata({ examples: ['it'] }),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('The email of the attendee.'),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
  ),
})

export type CreateBookingAttendee = v.InferOutput<typeof CreateBookingAttendeeSchema>

export const RoutingSchema = v.object({
  responseId: v.pipe(
    v.number(),
    v.description('The ID of the routing form response that determined this booking assignment.'),
    v.metadata({ examples: [123] }),
  ),
  teamMemberIds: v.pipe(
    v.array(v.number()),
    v.description('Array of team member IDs that were routed to handle this booking.'),
    v.metadata({ examples: [[101, 102]] }),
  ),
  teamMemberEmail: v.optional(
    v.pipe(
      v.string(),
      v.description('The email of the team member assigned to handle this booking.'),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
  ),
  skipContactOwner: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether to skip contact owner assignment from CRM integration.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  crmAppSlug: v.optional(
    v.pipe(
      v.string(),
      v.description('The CRM application slug for integration.'),
      v.metadata({ examples: ['salesforce'] }),
    ),
  ),
  crmOwnerRecordType: v.optional(
    v.pipe(
      v.string(),
      v.description('The CRM owner record type for contact assignment.'),
      v.metadata({ examples: ['Account'] }),
    ),
  ),
})

export type Routing = v.InferOutput<typeof RoutingSchema>

export const CreateBookingInput20240813Schema = v.object({
  start: v.pipe(
    v.string(),
    v.description('The start time of the booking in ISO 8601 format in UTC timezone.'),
    v.metadata({ examples: ['2024-08-13T09:00:00Z'] }),
  ),
  attendee: v.pipe(CreateBookingAttendeeSchema, v.description("The attendee's details.")),
  bookingFieldsResponses: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      ),
      v.metadata({ examples: [{ customField: 'customValue' }] }),
    ),
  ),
  eventTypeId: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
      ),
      v.metadata({ examples: [123] }),
    ),
  ),
  eventTypeSlug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
      ),
      v.metadata({ examples: ['my-event-type'] }),
    ),
  ),
  username: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
      ),
      v.metadata({ examples: ['john-doe'] }),
    ),
  ),
  teamSlug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
      ),
      v.metadata({ examples: ['john-doe'] }),
    ),
  ),
  organizationSlug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
      ),
      v.metadata({ examples: ['acme-corp'] }),
    ),
  ),
  guests: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('An optional list of guest emails attending the event.'),
      v.metadata({ examples: [['guest1@example.com', 'guest2@example.com']] }),
    ),
  ),
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      ),
      v.metadata({ examples: ['https://example.com/meeting'], deprecated: true }),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.union([
        BookingInputAddressLocation20240813Schema,
        BookingInputAttendeeAddressLocation20240813Schema,
        BookingInputAttendeeDefinedLocation20240813Schema,
        BookingInputAttendeePhoneLocation20240813Schema,
        BookingInputIntegrationLocation20240813Schema,
        BookingInputLinkLocation20240813Schema,
        BookingInputPhoneLocation20240813Schema,
        BookingInputOrganizersDefaultAppLocation20240813Schema,
      ]),
      v.description(
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      ),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  ),
  lengthInMinutes: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
      ),
      v.metadata({ examples: [30] }),
    ),
  ),
  routing: v.optional(
    v.pipe(
      RoutingSchema,
      v.description(
        'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
      ),
      v.metadata({ examples: [{ responseId: 123, teamMemberIds: [101, 102] }] }),
    ),
  ),
  emailVerificationCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email verification code required when event type has email verification enabled.',
      ),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
})

export type CreateBookingInput20240813 = v.InferOutput<typeof CreateBookingInput20240813Schema>

export const CreateRecurringBookingInput20240813Schema = v.object({
  start: v.pipe(
    v.string(),
    v.description('The start time of the booking in ISO 8601 format in UTC timezone.'),
    v.metadata({ examples: ['2024-08-13T09:00:00Z'] }),
  ),
  attendee: v.pipe(CreateBookingAttendeeSchema, v.description("The attendee's details.")),
  bookingFieldsResponses: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      ),
      v.metadata({ examples: [{ customField: 'customValue' }] }),
    ),
  ),
  eventTypeId: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
      ),
      v.metadata({ examples: [123] }),
    ),
  ),
  eventTypeSlug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
      ),
      v.metadata({ examples: ['my-event-type'] }),
    ),
  ),
  username: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
      ),
      v.metadata({ examples: ['john-doe'] }),
    ),
  ),
  teamSlug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
      ),
      v.metadata({ examples: ['john-doe'] }),
    ),
  ),
  organizationSlug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
      ),
      v.metadata({ examples: ['acme-corp'] }),
    ),
  ),
  guests: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('An optional list of guest emails attending the event.'),
      v.metadata({ examples: [['guest1@example.com', 'guest2@example.com']] }),
    ),
  ),
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      ),
      v.metadata({ examples: ['https://example.com/meeting'], deprecated: true }),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.union([
        BookingInputAddressLocation20240813Schema,
        BookingInputAttendeeAddressLocation20240813Schema,
        BookingInputAttendeeDefinedLocation20240813Schema,
        BookingInputAttendeePhoneLocation20240813Schema,
        BookingInputIntegrationLocation20240813Schema,
        BookingInputLinkLocation20240813Schema,
        BookingInputPhoneLocation20240813Schema,
        BookingInputOrganizersDefaultAppLocation20240813Schema,
      ]),
      v.description(
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      ),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  ),
  lengthInMinutes: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
      ),
      v.metadata({ examples: [30] }),
    ),
  ),
  routing: v.optional(
    v.pipe(
      RoutingSchema,
      v.description(
        'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
      ),
      v.metadata({ examples: [{ responseId: 123, teamMemberIds: [101, 102] }] }),
    ),
  ),
  emailVerificationCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email verification code required when event type has email verification enabled.',
      ),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  recurrenceCount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than\n    event type recurrence count",
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
})

export type CreateRecurringBookingInput20240813 = v.InferOutput<
  typeof CreateRecurringBookingInput20240813Schema
>

export const BookingHostSchema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['jane100@example.com'] })),
  displayEmail: v.pipe(
    v.string(),
    v.description('Clean email for display purposes'),
    v.metadata({ examples: ['jane100@example.com'] }),
  ),
  username: v.pipe(v.string(), v.metadata({ examples: ['jane100'] })),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['America/Los_Angeles'] })),
})

export type BookingHost = v.InferOutput<typeof BookingHostSchema>

export const EventTypeSchema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1] })),
  slug: v.pipe(v.string(), v.metadata({ examples: ['some-event'] })),
})

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const BookingAttendeeSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['john@example.com'] })),
  displayEmail: v.pipe(
    v.string(),
    v.description('Clean email for display purposes'),
    v.metadata({ examples: ['john@example.com'] }),
  ),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
  language: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  absent: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+1234567890'] }))),
})

export type BookingAttendee = v.InferOutput<typeof BookingAttendeeSchema>

export const BookingOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  uid: v.pipe(v.string(), v.metadata({ examples: ['booking_uid_123'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Consultation'] })),
  description: v.pipe(
    v.string(),
    v.metadata({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  ),
  hosts: v.array(BookingHostSchema),
  status: v.pipe(
    v.picklist(['cancelled', 'accepted', 'rejected', 'pending']),
    v.metadata({ examples: ['accepted'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
  cancelledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['canceller@example.com'] })),
  ),
  reschedulingReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User rescheduled the event'] })),
  ),
  rescheduledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rescheduler@example.com'] })),
  ),
  rescheduledFromUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the previous booking from which this booking was rescheduled.'),
      v.metadata({ examples: ['previous_uid_123'] }),
    ),
  ),
  rescheduledToUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the new booking to which this booking was rescheduled.'),
      v.metadata({ examples: ['new_uid_456'] }),
    ),
  ),
  start: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  end: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T16:30:00Z'] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [60] })),
  eventTypeId: v.pipe(
    v.number(),
    v.description("Deprecated - rely on 'eventType' object containing the id instead."),
    v.metadata({ examples: [50], deprecated: true }),
  ),
  eventType: EventTypeSchema,
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("Deprecated - rely on 'location' field instead."),
      v.metadata({ examples: ['https://example.com/recurring-meeting'], deprecated: true }),
    ),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/meeting'] })),
  absentHost: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
  rating: v.optional(v.pipe(v.number(), v.metadata({ examples: [4] }))),
  icsUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of ICS event.'),
      v.metadata({ examples: ['ics_uid_123'] }),
    ),
  ),
  attendees: v.array(BookingAttendeeSchema),
  guests: v.optional(
    v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['guest1@example.com', 'guest2@example.com']] }),
    ),
  ),
  bookingFieldsResponses: v.pipe(
    v.object({}),
    v.description(
      'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    ),
    v.metadata({ examples: [{ customField: 'customValue' }] }),
  ),
})

export type BookingOutput20240813 = v.InferOutput<typeof BookingOutput20240813Schema>

export const RecurringBookingOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  uid: v.pipe(v.string(), v.metadata({ examples: ['booking_uid_123'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Consultation'] })),
  description: v.pipe(
    v.string(),
    v.metadata({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  ),
  hosts: v.array(BookingHostSchema),
  status: v.pipe(
    v.picklist(['cancelled', 'accepted', 'rejected', 'pending']),
    v.metadata({ examples: ['accepted'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
  cancelledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['canceller@example.com'] })),
  ),
  reschedulingReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User rescheduled the event'] })),
  ),
  rescheduledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rescheduler@example.com'] })),
  ),
  rescheduledFromUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the previous booking from which this booking was rescheduled.'),
      v.metadata({ examples: ['previous_uid_123'] }),
    ),
  ),
  rescheduledToUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the new booking to which this booking was rescheduled.'),
      v.metadata({ examples: ['new_uid_456'] }),
    ),
  ),
  start: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  end: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T16:30:00Z'] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [60] })),
  eventTypeId: v.pipe(
    v.number(),
    v.description("Deprecated - rely on 'eventType' object containing the id instead."),
    v.metadata({ examples: [50], deprecated: true }),
  ),
  eventType: EventTypeSchema,
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("Deprecated - rely on 'location' field instead."),
      v.metadata({ examples: ['https://example.com/recurring-meeting'], deprecated: true }),
    ),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/meeting'] })),
  absentHost: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
  rating: v.optional(v.pipe(v.number(), v.metadata({ examples: [4] }))),
  icsUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of ICS event.'),
      v.metadata({ examples: ['ics_uid_123'] }),
    ),
  ),
  attendees: v.array(BookingAttendeeSchema),
  guests: v.optional(
    v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['guest1@example.com', 'guest2@example.com']] }),
    ),
  ),
  bookingFieldsResponses: v.pipe(
    v.object({}),
    v.description(
      'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    ),
    v.metadata({ examples: [{ customField: 'customValue' }] }),
  ),
  recurringBookingUid: v.pipe(v.string(), v.metadata({ examples: ['recurring_uid_987'] })),
})

export type RecurringBookingOutput20240813 = v.InferOutput<
  typeof RecurringBookingOutput20240813Schema
>

export const SeatedAttendeeSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['john@example.com'] })),
  displayEmail: v.pipe(
    v.string(),
    v.description('Clean email for display purposes'),
    v.metadata({ examples: ['john@example.com'] }),
  ),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
  language: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  absent: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+1234567890'] }))),
  seatUid: v.pipe(v.string(), v.metadata({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] })),
  bookingFieldsResponses: v.pipe(
    v.object({}),
    v.description(
      'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
    ),
    v.metadata({ examples: [{ customField: 'customValue' }] }),
  ),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
})

export type SeatedAttendee = v.InferOutput<typeof SeatedAttendeeSchema>

export const CreateSeatedBookingOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  uid: v.pipe(v.string(), v.metadata({ examples: ['booking_uid_123'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Consultation'] })),
  description: v.pipe(
    v.string(),
    v.metadata({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  ),
  hosts: v.array(BookingHostSchema),
  status: v.pipe(
    v.picklist(['cancelled', 'accepted', 'rejected', 'pending']),
    v.metadata({ examples: ['accepted'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
  cancelledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['canceller@example.com'] })),
  ),
  reschedulingReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User rescheduled the event'] })),
  ),
  rescheduledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rescheduler@example.com'] })),
  ),
  rescheduledFromUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the previous booking from which this booking was rescheduled.'),
      v.metadata({ examples: ['previous_uid_123'] }),
    ),
  ),
  rescheduledToUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the new booking to which this booking was rescheduled.'),
      v.metadata({ examples: ['new_uid_456'] }),
    ),
  ),
  start: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  end: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T16:30:00Z'] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [60] })),
  eventTypeId: v.pipe(
    v.number(),
    v.description("Deprecated - rely on 'eventType' object containing the id instead."),
    v.metadata({ examples: [50], deprecated: true }),
  ),
  eventType: EventTypeSchema,
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("Deprecated - rely on 'location' field instead."),
      v.metadata({ examples: ['https://example.com/recurring-meeting'], deprecated: true }),
    ),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/meeting'] })),
  absentHost: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
  rating: v.optional(v.pipe(v.number(), v.metadata({ examples: [4] }))),
  icsUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of ICS event.'),
      v.metadata({ examples: ['ics_uid_123'] }),
    ),
  ),
  seatUid: v.pipe(v.string(), v.metadata({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] })),
  attendees: v.array(SeatedAttendeeSchema),
})

export type CreateSeatedBookingOutput20240813 = v.InferOutput<
  typeof CreateSeatedBookingOutput20240813Schema
>

export const CreateRecurringSeatedBookingOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  uid: v.pipe(v.string(), v.metadata({ examples: ['booking_uid_123'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Consultation'] })),
  description: v.pipe(
    v.string(),
    v.metadata({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  ),
  hosts: v.array(BookingHostSchema),
  status: v.pipe(
    v.picklist(['cancelled', 'accepted', 'rejected', 'pending']),
    v.metadata({ examples: ['accepted'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
  cancelledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['canceller@example.com'] })),
  ),
  reschedulingReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User rescheduled the event'] })),
  ),
  rescheduledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rescheduler@example.com'] })),
  ),
  rescheduledFromUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the previous booking from which this booking was rescheduled.'),
      v.metadata({ examples: ['previous_uid_123'] }),
    ),
  ),
  rescheduledToUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the new booking to which this booking was rescheduled.'),
      v.metadata({ examples: ['new_uid_456'] }),
    ),
  ),
  start: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  end: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T16:30:00Z'] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [60] })),
  eventTypeId: v.pipe(
    v.number(),
    v.description("Deprecated - rely on 'eventType' object containing the id instead."),
    v.metadata({ examples: [50], deprecated: true }),
  ),
  eventType: EventTypeSchema,
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("Deprecated - rely on 'location' field instead."),
      v.metadata({ examples: ['https://example.com/recurring-meeting'], deprecated: true }),
    ),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/meeting'] })),
  absentHost: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
  rating: v.optional(v.pipe(v.number(), v.metadata({ examples: [4] }))),
  icsUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of ICS event.'),
      v.metadata({ examples: ['ics_uid_123'] }),
    ),
  ),
  seatUid: v.pipe(v.string(), v.metadata({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] })),
  attendees: v.array(SeatedAttendeeSchema),
  recurringBookingUid: v.pipe(v.string(), v.metadata({ examples: ['recurring_uid_987'] })),
})

export type CreateRecurringSeatedBookingOutput20240813 = v.InferOutput<
  typeof CreateRecurringSeatedBookingOutput20240813Schema
>

export const CreateBookingOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([
      BookingOutput20240813Schema,
      v.array(RecurringBookingOutput20240813Schema),
      CreateSeatedBookingOutput20240813Schema,
      v.array(CreateRecurringSeatedBookingOutput20240813Schema),
    ]),
    v.description(
      'Booking data, which can be either a BookingOutput object or an array of RecurringBookingOutput objects',
    ),
  ),
})

export type CreateBookingOutput20240813 = v.InferOutput<typeof CreateBookingOutput20240813Schema>

export const GetSeatedBookingOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  uid: v.pipe(v.string(), v.metadata({ examples: ['booking_uid_123'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Consultation'] })),
  description: v.pipe(
    v.string(),
    v.metadata({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  ),
  hosts: v.array(BookingHostSchema),
  status: v.pipe(
    v.picklist(['cancelled', 'accepted', 'rejected', 'pending']),
    v.metadata({ examples: ['accepted'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
  cancelledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['canceller@example.com'] })),
  ),
  reschedulingReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User rescheduled the event'] })),
  ),
  rescheduledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rescheduler@example.com'] })),
  ),
  rescheduledFromUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the previous booking from which this booking was rescheduled.'),
      v.metadata({ examples: ['previous_uid_123'] }),
    ),
  ),
  rescheduledToUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the new booking to which this booking was rescheduled.'),
      v.metadata({ examples: ['new_uid_456'] }),
    ),
  ),
  start: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  end: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T16:30:00Z'] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [60] })),
  eventTypeId: v.pipe(
    v.number(),
    v.description("Deprecated - rely on 'eventType' object containing the id instead."),
    v.metadata({ examples: [50], deprecated: true }),
  ),
  eventType: EventTypeSchema,
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("Deprecated - rely on 'location' field instead."),
      v.metadata({ examples: ['https://example.com/recurring-meeting'], deprecated: true }),
    ),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/meeting'] })),
  absentHost: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
  rating: v.optional(v.pipe(v.number(), v.metadata({ examples: [4] }))),
  icsUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of ICS event.'),
      v.metadata({ examples: ['ics_uid_123'] }),
    ),
  ),
  attendees: v.array(SeatedAttendeeSchema),
})

export type GetSeatedBookingOutput20240813 = v.InferOutput<
  typeof GetSeatedBookingOutput20240813Schema
>

export const GetRecurringSeatedBookingOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  uid: v.pipe(v.string(), v.metadata({ examples: ['booking_uid_123'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Consultation'] })),
  description: v.pipe(
    v.string(),
    v.metadata({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  ),
  hosts: v.array(BookingHostSchema),
  status: v.pipe(
    v.picklist(['cancelled', 'accepted', 'rejected', 'pending']),
    v.metadata({ examples: ['accepted'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
  cancelledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['canceller@example.com'] })),
  ),
  reschedulingReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User rescheduled the event'] })),
  ),
  rescheduledByEmail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rescheduler@example.com'] })),
  ),
  rescheduledFromUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the previous booking from which this booking was rescheduled.'),
      v.metadata({ examples: ['previous_uid_123'] }),
    ),
  ),
  rescheduledToUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of the new booking to which this booking was rescheduled.'),
      v.metadata({ examples: ['new_uid_456'] }),
    ),
  ),
  start: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  end: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T16:30:00Z'] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [60] })),
  eventTypeId: v.pipe(
    v.number(),
    v.description("Deprecated - rely on 'eventType' object containing the id instead."),
    v.metadata({ examples: [50], deprecated: true }),
  ),
  eventType: EventTypeSchema,
  meetingUrl: v.optional(
    v.pipe(
      v.string(),
      v.description("Deprecated - rely on 'location' field instead."),
      v.metadata({ examples: ['https://example.com/recurring-meeting'], deprecated: true }),
    ),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/meeting'] })),
  absentHost: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2024-08-13T15:30:00Z'] })),
  metadata: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{ key: 'value' }] }))),
  rating: v.optional(v.pipe(v.number(), v.metadata({ examples: [4] }))),
  icsUid: v.optional(
    v.pipe(
      v.string(),
      v.description('UID of ICS event.'),
      v.metadata({ examples: ['ics_uid_123'] }),
    ),
  ),
  attendees: v.array(SeatedAttendeeSchema),
  recurringBookingUid: v.pipe(v.string(), v.metadata({ examples: ['recurring_uid_987'] })),
})

export type GetRecurringSeatedBookingOutput20240813 = v.InferOutput<
  typeof GetRecurringSeatedBookingOutput20240813Schema
>

export const GetBookingOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      v.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      v.array(GetRecurringSeatedBookingOutput20240813Schema),
    ]),
    v.description(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
  ),
  error: v.optional(v.object({})),
})

export type GetBookingOutput20240813 = v.InferOutput<typeof GetBookingOutput20240813Schema>

export const RecordingItemSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
  roomName: v.pipe(v.string(), v.metadata({ examples: ['daily-video-room-123'] })),
  startTs: v.pipe(v.number(), v.metadata({ examples: [1678901234] })),
  status: v.pipe(v.string(), v.metadata({ examples: ['completed'] })),
  maxParticipants: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  duration: v.pipe(v.number(), v.metadata({ examples: [3600] })),
  shareToken: v.pipe(v.string(), v.metadata({ examples: ['share-token-123'] })),
  downloadLink: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({
        examples: ['https://cal-video-recordings.s3.us-east-2.amazonaws.com/meetco/123s'],
      }),
    ),
  ),
  error: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Error message'] }))),
})

export type RecordingItem = v.InferOutput<typeof RecordingItemSchema>

export const GetBookingRecordingsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  error: v.optional(v.object({})),
  data: v.array(RecordingItemSchema),
})

export type GetBookingRecordingsOutput = v.InferOutput<typeof GetBookingRecordingsOutputSchema>

export const GetBookingTranscriptsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.array(v.string()),
    v.metadata({ examples: [['https://transcript1.com', 'https://transcript2.com']] }),
  ),
  error: v.optional(v.object({})),
})

export type GetBookingTranscriptsOutput = v.InferOutput<typeof GetBookingTranscriptsOutputSchema>

export const PaginationMetaDtoSchema = v.object({
  totalItems: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description(
      'The total number of items available across all pages, matching the query criteria.',
    ),
    v.metadata({ examples: [123] }),
  ),
  remainingItems: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description(
      'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
    ),
    v.metadata({ examples: [103] }),
  ),
  returnedItems: v.pipe(
    v.number(),
    v.description('The number of items returned in the current page.'),
    v.metadata({ examples: [10] }),
  ),
  itemsPerPage: v.pipe(
    v.pipe(v.number(), v.minValue(1)),
    v.description('The maximum number of items requested per page.'),
    v.metadata({ examples: [10] }),
  ),
  currentPage: v.pipe(
    v.pipe(v.number(), v.minValue(1)),
    v.description('The current page number being returned.'),
    v.metadata({ examples: [2] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('The total number of pages available.'),
    v.metadata({ examples: [13] }),
  ),
  hasNextPage: v.pipe(
    v.boolean(),
    v.description('Indicates if there is a subsequent page available after the current one.'),
    v.metadata({ examples: [true] }),
  ),
  hasPreviousPage: v.pipe(
    v.boolean(),
    v.description('Indicates if there is a preceding page available before the current one.'),
    v.metadata({ examples: [true] }),
  ),
})

export type PaginationMetaDto = v.InferOutput<typeof PaginationMetaDtoSchema>

export const GetBookingsOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.array(
      v.union([
        BookingOutput20240813Schema,
        RecurringBookingOutput20240813Schema,
        GetSeatedBookingOutput20240813Schema,
        GetRecurringSeatedBookingOutput20240813Schema,
      ]),
    ),
    v.description(
      'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
    ),
  ),
  pagination: PaginationMetaDtoSchema,
  error: v.optional(v.object({})),
})

export type GetBookingsOutput20240813 = v.InferOutput<typeof GetBookingsOutput20240813Schema>

export const RescheduleBookingInput20240813Schema = v.object({
  start: v.pipe(
    v.string(),
    v.description('The start time of the booking in ISO 8601 format in UTC timezone.'),
    v.metadata({ examples: ['2024-08-13T09:00:00Z'] }),
  ),
  rescheduledBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
      ),
    ),
  ),
  reschedulingReason: v.optional(
    v.pipe(
      v.string(),
      v.description('Reason for rescheduling the booking'),
      v.metadata({ examples: ['User requested reschedule'] }),
    ),
  ),
  emailVerificationCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email verification code required when event type has email verification enabled.',
      ),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
})

export type RescheduleBookingInput20240813 = v.InferOutput<
  typeof RescheduleBookingInput20240813Schema
>

export const RescheduleSeatedBookingInput20240813Schema = v.object({
  start: v.pipe(
    v.string(),
    v.description('The start time of the booking in ISO 8601 format in UTC timezone.'),
    v.metadata({ examples: ['2024-08-13T09:00:00Z'] }),
  ),
  rescheduledBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
      ),
    ),
  ),
  seatUid: v.pipe(
    v.string(),
    v.description('Uid of the specific seat within booking.'),
    v.metadata({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  ),
  emailVerificationCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email verification code required when event type has email verification enabled.',
      ),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
})

export type RescheduleSeatedBookingInput20240813 = v.InferOutput<
  typeof RescheduleSeatedBookingInput20240813Schema
>

export const RescheduleBookingOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      CreateSeatedBookingOutput20240813Schema,
      CreateRecurringSeatedBookingOutput20240813Schema,
    ]),
    v.description(
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    ),
  ),
})

export type RescheduleBookingOutput20240813 = v.InferOutput<
  typeof RescheduleBookingOutput20240813Schema
>

export const CancelBookingInput20240813Schema = v.partial(
  v.object({
    cancellationReason: v.pipe(
      v.string(),
      v.metadata({ examples: ['User requested cancellation'] }),
    ),
    cancelSubsequentBookings: v.pipe(
      v.boolean(),
      v.description(
        'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
      ),
    ),
  }),
)

export type CancelBookingInput20240813 = v.InferOutput<typeof CancelBookingInput20240813Schema>

export const CancelSeatedBookingInput20240813Schema = v.object({
  seatUid: v.pipe(
    v.string(),
    v.description('Uid of the specific seat within booking.'),
    v.metadata({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  ),
  cancellationReason: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User requested cancellation'] })),
  ),
})

export type CancelSeatedBookingInput20240813 = v.InferOutput<
  typeof CancelSeatedBookingInput20240813Schema
>

export const CancelBookingOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      v.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      v.array(GetRecurringSeatedBookingOutput20240813Schema),
    ]),
    v.description(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
  ),
})

export type CancelBookingOutput20240813 = v.InferOutput<typeof CancelBookingOutput20240813Schema>

export const MarkAbsentAttendeeSchema = v.object({ email: v.string(), absent: v.boolean() })

export type MarkAbsentAttendee = v.InferOutput<typeof MarkAbsentAttendeeSchema>

export const MarkAbsentBookingInput20240813Schema = v.partial(
  v.object({
    host: v.pipe(
      v.boolean(),
      v.description('Whether the host was absent'),
      v.metadata({ examples: [false] }),
    ),
    attendees: v.array(MarkAbsentAttendeeSchema),
  }),
)

export type MarkAbsentBookingInput20240813 = v.InferOutput<
  typeof MarkAbsentBookingInput20240813Schema
>

export const MarkAbsentBookingOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([BookingOutput20240813Schema, RecurringBookingOutput20240813Schema]),
    v.description(
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    ),
  ),
})

export type MarkAbsentBookingOutput20240813 = v.InferOutput<
  typeof MarkAbsentBookingOutput20240813Schema
>

export const ReassignedToDtoSchema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['john.doe@example.com'] })),
  displayEmail: v.pipe(
    v.string(),
    v.description('Clean email for display purposes'),
    v.metadata({ examples: ['john.doe@example.com'] }),
  ),
})

export type ReassignedToDto = v.InferOutput<typeof ReassignedToDtoSchema>

type ReassignBookingOutput20240813Type = {
  status: 'success' | 'error'
  data: ReassignBookingOutput20240813Type
}

export const ReassignBookingOutput20240813Schema: v.GenericSchema<ReassignBookingOutput20240813Type> =
  v.object({
    status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
    data: v.pipe(
      v.union([v.lazy(() => ReassignBookingOutput20240813Schema)]),
      v.description(
        'Booking data, which can be either a ReassignAutoBookingOutput object or a ReassignManualBookingOutput object',
      ),
    ),
  })

export type ReassignBookingOutput20240813 = v.InferOutput<
  typeof ReassignBookingOutput20240813Schema
>

export const ReassignToUserBookingInput20240813Schema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description('Reason for reassigning the booking'),
      v.metadata({ examples: ['Host has to take another call'] }),
    ),
  }),
)

export type ReassignToUserBookingInput20240813 = v.InferOutput<
  typeof ReassignToUserBookingInput20240813Schema
>

export const DeclineBookingInput20240813Schema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description('Reason for declining a booking that requires a confirmation'),
      v.metadata({ examples: ['Host has to take another call'] }),
    ),
  }),
)

export type DeclineBookingInput20240813 = v.InferOutput<typeof DeclineBookingInput20240813Schema>

export const CalendarLinkSchema = v.object({
  label: v.pipe(v.string(), v.description('The label of the calendar link')),
  link: v.pipe(v.string(), v.description('The link to the calendar')),
})

export type CalendarLink = v.InferOutput<typeof CalendarLinkSchema>

export const CalendarLinksOutput20240813Schema = v.object({
  status: v.pipe(
    v.object({}),
    v.description("The status of the request, always 'success' for successful responses"),
    v.metadata({ examples: ['success'] }),
  ),
  data: v.pipe(v.array(CalendarLinkSchema), v.description('Calendar links for the booking')),
})

export type CalendarLinksOutput20240813 = v.InferOutput<typeof CalendarLinksOutput20240813Schema>

export const BookingReferenceSchema = v.object({
  type: v.pipe(v.string(), v.description('The type of the booking reference')),
  eventUid: v.pipe(v.string(), v.description('The event uid of the booking')),
  destinationCalendarId: v.pipe(
    v.nullable(v.string()),
    v.description('The id of the calendar the event is created in'),
  ),
  id: v.pipe(v.number(), v.description('The id of the booking reference')),
})

export type BookingReference = v.InferOutput<typeof BookingReferenceSchema>

export const BookingReferencesOutput20240813Schema = v.object({
  status: v.pipe(
    v.object({}),
    v.description("The status of the request, always 'success' for successful responses"),
    v.metadata({ examples: ['success'] }),
  ),
  data: v.pipe(v.array(BookingReferenceSchema), v.description('Booking References')),
})

export type BookingReferencesOutput20240813 = v.InferOutput<
  typeof BookingReferencesOutput20240813Schema
>

export const CalMeetingParticipantSchema = v.object({
  userId: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['user123'] })),
  userName: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['John Doe'] })),
  joinTime: v.pipe(v.number(), v.metadata({ examples: [1678901234] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [3600] })),
})

export type CalMeetingParticipant = v.InferOutput<typeof CalMeetingParticipantSchema>

export const CalMeetingSessionSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['session123'] })),
  room: v.pipe(v.string(), v.metadata({ examples: ['daily-video-room-123'] })),
  startTime: v.pipe(v.number(), v.metadata({ examples: [1678901234] })),
  duration: v.pipe(v.number(), v.metadata({ examples: [3600] })),
  ongoing: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  maxParticipants: v.pipe(v.number(), v.metadata({ examples: [10] })),
  participants: v.array(CalMeetingParticipantSchema),
})

export type CalMeetingSession = v.InferOutput<typeof CalMeetingSessionSchema>

export const GetBookingVideoSessionsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(CalMeetingSessionSchema),
  error: v.optional(v.object({})),
})

export type GetBookingVideoSessionsOutput = v.InferOutput<
  typeof GetBookingVideoSessionsOutputSchema
>

export const BookingAttendeeWithId20240813Schema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['john@example.com'] })),
  displayEmail: v.pipe(
    v.string(),
    v.description('Clean email for display purposes'),
    v.metadata({ examples: ['john@example.com'] }),
  ),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
  language: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  absent: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+1234567890'] }))),
  id: v.pipe(v.number(), v.metadata({ examples: [251] })),
})

export type BookingAttendeeWithId20240813 = v.InferOutput<
  typeof BookingAttendeeWithId20240813Schema
>

export const GetBookingAttendeesOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(BookingAttendeeWithId20240813Schema),
})

export type GetBookingAttendeesOutput20240813 = v.InferOutput<
  typeof GetBookingAttendeesOutput20240813Schema
>

export const GetBookingAttendeeOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: BookingAttendeeWithId20240813Schema,
})

export type GetBookingAttendeeOutput20240813 = v.InferOutput<
  typeof GetBookingAttendeeOutput20240813Schema
>

export const AddAttendeeInput20240813Schema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the attendee.'),
    v.metadata({ examples: ['John Doe'] }),
  ),
  timeZone: v.pipe(
    v.string(),
    v.description('The time zone of the attendee.'),
    v.metadata({ examples: ['America/New_York'] }),
  ),
  phoneNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('The phone number of the attendee in international format.'),
      v.metadata({ examples: ['+919876543210'] }),
    ),
  ),
  language: v.pipe(
    v.optional(
      v.picklist([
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
      ]),
      'en',
    ),
    v.description('The preferred language of the attendee. Used for booking confirmation.'),
    v.metadata({ examples: ['it'] }),
  ),
  email: v.pipe(
    v.string(),
    v.description('The email of the attendee.'),
    v.metadata({ examples: ['john.doe@example.com'] }),
  ),
})

export type AddAttendeeInput20240813 = v.InferOutput<typeof AddAttendeeInput20240813Schema>

export const BookingAttendeeOutput20240813Schema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['john@example.com'] })),
  displayEmail: v.pipe(
    v.string(),
    v.description('Clean email for display purposes'),
    v.metadata({ examples: ['john@example.com'] }),
  ),
  timeZone: v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
  language: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['en'] }),
    ),
  ),
  absent: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+1234567890'] }))),
  id: v.pipe(v.number(), v.metadata({ examples: [251] })),
  bookingId: v.pipe(v.number(), v.metadata({ examples: [313] })),
})

export type BookingAttendeeOutput20240813 = v.InferOutput<
  typeof BookingAttendeeOutput20240813Schema
>

export const AddAttendeeOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: BookingAttendeeOutput20240813Schema,
})

export type AddAttendeeOutput20240813 = v.InferOutput<typeof AddAttendeeOutput20240813Schema>

export const RemovedAttendeeOutput20240813Schema = v.object({
  id: v.pipe(v.number(), v.description('The ID of the attendee.'), v.metadata({ examples: [123] })),
  bookingId: v.pipe(
    v.number(),
    v.description('The ID of the booking.'),
    v.metadata({ examples: [456] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the attendee.'),
    v.metadata({ examples: ['John Doe'] }),
  ),
  email: v.pipe(
    v.string(),
    v.description('The email of the attendee.'),
    v.metadata({ examples: ['john.doe@example.com'] }),
  ),
  timeZone: v.pipe(
    v.string(),
    v.description('The time zone of the attendee.'),
    v.metadata({ examples: ['America/New_York'] }),
  ),
})

export type RemovedAttendeeOutput20240813 = v.InferOutput<
  typeof RemovedAttendeeOutput20240813Schema
>

export const RemoveAttendeeOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: RemovedAttendeeOutput20240813Schema,
})

export type RemoveAttendeeOutput20240813 = v.InferOutput<typeof RemoveAttendeeOutput20240813Schema>

export const GuestSchema = v.object({
  email: v.pipe(
    v.string(),
    v.description('The email of the guest.'),
    v.metadata({ examples: ['john.doe@example.com'] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the guest.'),
      v.metadata({ examples: ['John Doe'] }),
    ),
  ),
  timeZone: v.optional(
    v.pipe(
      v.string(),
      v.description('The time zone of the guest.'),
      v.metadata({ examples: ['America/New_York'] }),
    ),
  ),
  phoneNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('The phone number of the guest in international format.'),
      v.metadata({ examples: ['+919876543210'] }),
    ),
  ),
  language: v.pipe(
    v.optional(
      v.picklist([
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
      ]),
      'en',
    ),
    v.description('The preferred language of the guest. Used for booking confirmation.'),
    v.metadata({ examples: ['it'] }),
  ),
})

export type Guest = v.InferOutput<typeof GuestSchema>

export const AddGuestsInput20240813Schema = v.object({
  guests: v.pipe(
    v.array(GuestSchema),
    v.description('Array of guests to add to the booking. Maximum 10 guests per request.'),
    v.metadata({
      examples: [
        [
          { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
          { email: 'jane.smith@example.com', name: 'Jane Smith' },
        ],
      ],
    }),
  ),
})

export type AddGuestsInput20240813 = v.InferOutput<typeof AddGuestsInput20240813Schema>

export const AddGuestsOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      v.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      v.array(GetRecurringSeatedBookingOutput20240813Schema),
    ]),
    v.description(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
  ),
})

export type AddGuestsOutput20240813 = v.InferOutput<typeof AddGuestsOutput20240813Schema>

export const UpdateInputAddressLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `address` - it refers to address defined by the organizer.',
    ),
    v.metadata({ examples: ['address'] }),
  ),
  address: v.pipe(v.string(), v.metadata({ examples: ['123 Example St, City, Country'] })),
})

export type UpdateInputAddressLocation20240813 = v.InferOutput<
  typeof UpdateInputAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeAddressLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeeAddress`'),
    v.metadata({ examples: ['attendeeAddress'] }),
  ),
  address: v.pipe(v.string(), v.metadata({ examples: ['123 Example St, City, Country'] })),
})

export type UpdateBookingInputAttendeeAddressLocation20240813 = v.InferOutput<
  typeof UpdateBookingInputAttendeeAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeDefinedLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeeDefined`'),
    v.metadata({ examples: ['attendeeDefined'] }),
  ),
  location: v.pipe(v.string(), v.metadata({ examples: ['321 Example St, City, Country'] })),
})

export type UpdateBookingInputAttendeeDefinedLocation20240813 = v.InferOutput<
  typeof UpdateBookingInputAttendeeDefinedLocation20240813Schema
>

export const UpdateBookingInputAttendeePhoneLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `attendeePhone`'),
    v.metadata({ examples: ['attendeePhone'] }),
  ),
  phone: v.pipe(v.string(), v.metadata({ examples: ['+37120993151'] })),
})

export type UpdateBookingInputAttendeePhoneLocation20240813 = v.InferOutput<
  typeof UpdateBookingInputAttendeePhoneLocation20240813Schema
>

export const UpdateBookingInputLinkLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `link` - it refers to link defined by the organizer.',
    ),
    v.metadata({ examples: ['link'] }),
  ),
  link: v.pipe(v.string(), v.metadata({ examples: ['https://meet.google.com/txi-fein-xyz'] })),
})

export type UpdateBookingInputLinkLocation20240813 = v.InferOutput<
  typeof UpdateBookingInputLinkLocation20240813Schema
>

export const UpdateBookingInputPhoneLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
    ),
    v.metadata({ examples: ['phone'] }),
  ),
  phone: v.pipe(v.string(), v.metadata({ examples: ['+37120993151'] })),
})

export type UpdateBookingInputPhoneLocation20240813 = v.InferOutput<
  typeof UpdateBookingInputPhoneLocation20240813Schema
>

export const UpdateBookingInputIntegrationLocation20240813Schema = v.object({
  type: v.pipe(
    v.string(),
    v.description('only allowed value for type is `integration`'),
    v.metadata({ examples: ['integration'] }),
  ),
  integration: v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['cal-video'] }),
  ),
})

export type UpdateBookingInputIntegrationLocation20240813 = v.InferOutput<
  typeof UpdateBookingInputIntegrationLocation20240813Schema
>

export const UpdateBookingLocationInput20240813Schema = v.partial(
  v.object({
    location: v.pipe(
      v.union([
        UpdateInputAddressLocation20240813Schema,
        UpdateBookingInputAttendeeAddressLocation20240813Schema,
        UpdateBookingInputAttendeeDefinedLocation20240813Schema,
        UpdateBookingInputAttendeePhoneLocation20240813Schema,
        UpdateBookingInputLinkLocation20240813Schema,
        UpdateBookingInputPhoneLocation20240813Schema,
        UpdateBookingInputIntegrationLocation20240813Schema,
      ]),
      v.description(
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
      ),
    ),
  }),
)

export type UpdateBookingLocationInput20240813 = v.InferOutput<
  typeof UpdateBookingLocationInput20240813Schema
>

export const UpdateBookingLocationOutput20240813Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.pipe(
    v.union([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      v.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      v.array(GetRecurringSeatedBookingOutput20240813Schema),
    ]),
    v.description(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
  ),
})

export type UpdateBookingLocationOutput20240813 = v.InferOutput<
  typeof UpdateBookingLocationOutput20240813Schema
>

export const ReserveSlotInput20240904Schema = v.object({
  eventTypeId: v.pipe(
    v.number(),
    v.description('The ID of the event type for which slot should be reserved.'),
    v.metadata({ examples: [1] }),
  ),
  slotStart: v.pipe(
    v.string(),
    v.description('ISO 8601 datestring in UTC timezone representing available slot.'),
    v.metadata({ examples: ['2024-09-04T09:00:00Z'] }),
  ),
  slotDuration: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
      ),
      v.metadata({ examples: ['30'] }),
    ),
  ),
  reservationDuration: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
})

export type ReserveSlotInput20240904 = v.InferOutput<typeof ReserveSlotInput20240904Schema>

export const ReserveSlotOutput20240904Schema = v.object({
  eventTypeId: v.pipe(
    v.number(),
    v.description('The ID of the event type for which slot was reserved.'),
    v.metadata({ examples: [1] }),
  ),
  slotStart: v.pipe(
    v.string(),
    v.description('ISO 8601 datestring in UTC timezone representing available slot.'),
    v.metadata({ examples: ['2024-09-04T09:00:00Z'] }),
  ),
  slotEnd: v.pipe(
    v.string(),
    v.description('ISO 8601 datestring in UTC timezone representing slot end.'),
    v.metadata({ examples: ['2024-09-04T10:00:00Z'] }),
  ),
  slotDuration: v.pipe(
    v.number(),
    v.description(
      "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
    ),
    v.metadata({ examples: ['30'] }),
  ),
  reservationUid: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
    ),
    v.metadata({ examples: ['e84be5a3-4696-49e3-acc7-b2f3999c3b94'] }),
  ),
  reservationDuration: v.pipe(
    v.number(),
    v.description(
      'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
    ),
    v.metadata({ examples: [5] }),
  ),
  reservationUntil: v.pipe(
    v.string(),
    v.description(
      'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
    ),
    v.metadata({ examples: ['2023-09-04T10:00:00Z'] }),
  ),
})

export type ReserveSlotOutput20240904 = v.InferOutput<typeof ReserveSlotOutput20240904Schema>

export const ReserveSlotOutputResponse20240904Schema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ReserveSlotOutput20240904Schema,
})

export type ReserveSlotOutputResponse20240904 = v.InferOutput<
  typeof ReserveSlotOutputResponse20240904Schema
>

type GetReservedSlotOutput20240904Type = {
  status: 'success' | 'error'
  data: GetReservedSlotOutput20240904Type
}

export const GetReservedSlotOutput20240904Schema: v.GenericSchema<GetReservedSlotOutput20240904Type> =
  v.object({
    status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
    data: v.nullable(v.lazy(() => GetReservedSlotOutput20240904Schema)),
  })

export type GetReservedSlotOutput20240904 = v.InferOutput<
  typeof GetReservedSlotOutput20240904Schema
>

export const CreateWebhookInputDtoSchema = v.object({
  payloadTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      ),
      v.metadata({
        examples: [
          '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
        ],
      }),
    ),
  ),
  active: v.boolean(),
  subscriberUrl: v.string(),
  triggers: v.pipe(
    v.array(
      v.picklist([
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
    v.metadata({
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
    }),
  ),
  secret: v.optional(v.string()),
  version: v.optional(
    v.pipe(
      v.literal('2021-10-20'),
      v.description('The version of the webhook'),
      v.metadata({ examples: ['2021-10-20'] }),
    ),
  ),
})

export type CreateWebhookInputDto = v.InferOutput<typeof CreateWebhookInputDtoSchema>

export const UserWebhookOutputDtoSchema = v.object({
  payloadTemplate: v.pipe(
    v.string(),
    v.description(
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    ),
    v.metadata({
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  ),
  triggers: v.array(
    v.picklist([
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
  userId: v.number(),
  id: v.number(),
  subscriberUrl: v.string(),
  active: v.boolean(),
  secret: v.optional(v.string()),
})

export type UserWebhookOutputDto = v.InferOutput<typeof UserWebhookOutputDtoSchema>

export const UserWebhookOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: UserWebhookOutputDtoSchema,
})

export type UserWebhookOutputResponseDto = v.InferOutput<typeof UserWebhookOutputResponseDtoSchema>

export const UpdateWebhookInputDtoSchema = v.partial(
  v.object({
    payloadTemplate: v.pipe(
      v.string(),
      v.description(
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      ),
      v.metadata({
        examples: [
          '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
        ],
      }),
    ),
    active: v.boolean(),
    subscriberUrl: v.string(),
    triggers: v.pipe(
      v.array(
        v.picklist([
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
      v.metadata({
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
      }),
    ),
    secret: v.string(),
    version: v.pipe(
      v.literal('2021-10-20'),
      v.description('The version of the webhook'),
      v.metadata({ examples: ['2021-10-20'] }),
    ),
  }),
)

export type UpdateWebhookInputDto = v.InferOutput<typeof UpdateWebhookInputDtoSchema>

export const UserWebhooksOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(UserWebhookOutputDtoSchema),
})

export type UserWebhooksOutputResponseDto = v.InferOutput<
  typeof UserWebhooksOutputResponseDtoSchema
>

export const EventTypeWebhookOutputDtoSchema = v.object({
  payloadTemplate: v.pipe(
    v.string(),
    v.description(
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    ),
    v.metadata({
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  ),
  triggers: v.array(
    v.picklist([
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
  eventTypeId: v.number(),
  id: v.number(),
  subscriberUrl: v.string(),
  active: v.boolean(),
  secret: v.optional(v.string()),
})

export type EventTypeWebhookOutputDto = v.InferOutput<typeof EventTypeWebhookOutputDtoSchema>

export const EventTypeWebhookOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: EventTypeWebhookOutputDtoSchema,
})

export type EventTypeWebhookOutputResponseDto = v.InferOutput<
  typeof EventTypeWebhookOutputResponseDtoSchema
>

export const EventTypeWebhooksOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(EventTypeWebhookOutputDtoSchema),
})

export type EventTypeWebhooksOutputResponseDto = v.InferOutput<
  typeof EventTypeWebhooksOutputResponseDtoSchema
>

export const DeleteManyWebhooksOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.string(),
})

export type DeleteManyWebhooksOutputResponseDto = v.InferOutput<
  typeof DeleteManyWebhooksOutputResponseDtoSchema
>

export const OAuthClientWebhookOutputDtoSchema = v.object({
  payloadTemplate: v.pipe(
    v.string(),
    v.description(
      'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
    ),
    v.metadata({
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  ),
  triggers: v.array(
    v.picklist([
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
  oAuthClientId: v.string(),
  id: v.number(),
  subscriberUrl: v.string(),
  active: v.boolean(),
  secret: v.optional(v.string()),
})

export type OAuthClientWebhookOutputDto = v.InferOutput<typeof OAuthClientWebhookOutputDtoSchema>

export const OAuthClientWebhookOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: OAuthClientWebhookOutputDtoSchema,
})

export type OAuthClientWebhookOutputResponseDto = v.InferOutput<
  typeof OAuthClientWebhookOutputResponseDtoSchema
>

export const OAuthClientWebhooksOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(OAuthClientWebhookOutputDtoSchema),
})

export type OAuthClientWebhooksOutputResponseDto = v.InferOutput<
  typeof OAuthClientWebhooksOutputResponseDtoSchema
>

export const DestinationCalendarsInputBodyDtoSchema = v.object({
  integration: v.pipe(
    v.picklist(['apple_calendar', 'google_calendar', 'office365_calendar']),
    v.description(
      'The calendar service you want to integrate, as returned by the /calendars endpoint',
    ),
    v.metadata({ examples: ['apple_calendar'] }),
  ),
  externalId: v.pipe(
    v.string(),
    v.description(
      'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
    ),
    v.metadata({
      examples: [
        'https://caldav.icloud.com/26962146906/calendars/1644422A-1945-4438-BBC0-4F0Q23A57R7S/',
      ],
    }),
  ),
  delegationCredentialId: v.optional(v.string()),
})

export type DestinationCalendarsInputBodyDto = v.InferOutput<
  typeof DestinationCalendarsInputBodyDtoSchema
>

export const DestinationCalendarsOutputDtoSchema = v.object({
  userId: v.number(),
  integration: v.string(),
  externalId: v.string(),
  credentialId: v.nullable(v.number()),
})

export type DestinationCalendarsOutputDto = v.InferOutput<
  typeof DestinationCalendarsOutputDtoSchema
>

export const DestinationCalendarsOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: DestinationCalendarsOutputDtoSchema,
})

export type DestinationCalendarsOutputResponseDto = v.InferOutput<
  typeof DestinationCalendarsOutputResponseDtoSchema
>

export const ConferencingAppsOutputDtoSchema = v.object({
  id: v.pipe(v.number(), v.description('Id of the conferencing app credentials')),
  type: v.pipe(
    v.string(),
    v.description('Type of conferencing app'),
    v.metadata({ examples: ['google_video'] }),
  ),
  userId: v.pipe(v.number(), v.description('Id of the user associated to the conferencing app')),
  invalid: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether if the connection is working or not.'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type ConferencingAppsOutputDto = v.InferOutput<typeof ConferencingAppsOutputDtoSchema>

export const ConferencingAppOutputResponseDtoSchema = v.object({
  status: v.picklist(['success', 'error']),
  data: ConferencingAppsOutputDtoSchema,
})

export type ConferencingAppOutputResponseDto = v.InferOutput<
  typeof ConferencingAppOutputResponseDtoSchema
>

export const GetConferencingAppsOauthUrlResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
})

export type GetConferencingAppsOauthUrlResponseDto = v.InferOutput<
  typeof GetConferencingAppsOauthUrlResponseDtoSchema
>

export const ConferencingAppsOutputResponseDtoSchema = v.object({
  status: v.picklist(['success', 'error']),
  data: v.array(ConferencingAppsOutputDtoSchema),
})

export type ConferencingAppsOutputResponseDto = v.InferOutput<
  typeof ConferencingAppsOutputResponseDtoSchema
>

export const SetDefaultConferencingAppOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
})

export type SetDefaultConferencingAppOutputResponseDto = v.InferOutput<
  typeof SetDefaultConferencingAppOutputResponseDtoSchema
>

export const DefaultConferencingAppsOutputDtoSchema = v.partial(
  v.object({ appSlug: v.string(), appLink: v.string() }),
)

export type DefaultConferencingAppsOutputDto = v.InferOutput<
  typeof DefaultConferencingAppsOutputDtoSchema
>

export const GetDefaultConferencingAppOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.optional(DefaultConferencingAppsOutputDtoSchema),
})

export type GetDefaultConferencingAppOutputResponseDto = v.InferOutput<
  typeof GetDefaultConferencingAppOutputResponseDtoSchema
>

export const DisconnectConferencingAppOutputResponseDtoSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
})

export type DisconnectConferencingAppOutputResponseDto = v.InferOutput<
  typeof DisconnectConferencingAppOutputResponseDtoSchema
>

export const CalendarConnectionItemSchema = v.object({
  connectionId: v.pipe(
    v.string(),
    v.description('Stable ID for this calendar connection (use in connection-scoped endpoints)'),
    v.metadata({ examples: ['123'] }),
  ),
  type: v.pipe(
    v.picklist(['google', 'office365', 'apple']),
    v.description('Calendar provider type'),
    v.metadata({ examples: ['google'] }),
  ),
  email: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Primary email for this connection (null if unavailable)'),
      v.metadata({ examples: ['user@gmail.com'] }),
    ),
  ),
})

export type CalendarConnectionItem = v.InferOutput<typeof CalendarConnectionItemSchema>

export const ListConnectionsDataSchema = v.object({
  connections: v.array(CalendarConnectionItemSchema),
})

export type ListConnectionsData = v.InferOutput<typeof ListConnectionsDataSchema>

export const ListConnectionsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: ListConnectionsDataSchema,
})

export type ListConnectionsOutput = v.InferOutput<typeof ListConnectionsOutputSchema>

export const CalendarEventVideoLocationSchema = v.object({
  type: v.pipe(
    v.optional(v.literal('video'), 'video'),
    v.description('Indicates this is a video conference location'),
  ),
  url: v.pipe(v.string(), v.description('URL for joining the video conference')),
  label: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Display name for the video conference')),
  ),
  password: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Password required to join the video conference')),
  ),
  meetingCode: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Meeting code or ID required to join the conference'),
    ),
  ),
  accessCode: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Access code required to join the conference')),
  ),
})

export type CalendarEventVideoLocation = v.InferOutput<typeof CalendarEventVideoLocationSchema>

export const CalendarEventPhoneLocationSchema = v.object({
  type: v.pipe(
    v.optional(v.literal('phone'), 'phone'),
    v.description('Indicates this is a phone conference location'),
  ),
  url: v.pipe(v.string(), v.description('Phone number or URL for dialing into the conference')),
  label: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Display name for the phone conference')),
  ),
  pin: v.optional(
    v.pipe(v.nullable(v.string()), v.description('PIN number required for the phone conference')),
  ),
  password: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Password required for the phone conference')),
  ),
  accessCode: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Access code required for the phone conference')),
  ),
  regionCode: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Country/region code for the phone number')),
  ),
})

export type CalendarEventPhoneLocation = v.InferOutput<typeof CalendarEventPhoneLocationSchema>

export const CalendarEventSipLocationSchema = v.object({
  type: v.pipe(
    v.optional(v.literal('sip'), 'sip'),
    v.description('Indicates this is a SIP (Session Initiation Protocol) conference location'),
  ),
  url: v.pipe(v.string(), v.description('SIP URL for joining the conference')),
  label: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Display name for the SIP conference')),
  ),
  pin: v.optional(
    v.pipe(v.nullable(v.string()), v.description('PIN number required for the SIP conference')),
  ),
  password: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Password required for the SIP conference')),
  ),
})

export type CalendarEventSipLocation = v.InferOutput<typeof CalendarEventSipLocationSchema>

export const CalendarEventMoreLocationSchema = v.object({
  type: v.pipe(
    v.optional(v.literal('more'), 'more'),
    v.description('Indicates this is an additional conference location type'),
  ),
  url: v.pipe(v.string(), v.description('URL for accessing this location')),
  label: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Display name for this location')),
  ),
})

export type CalendarEventMoreLocation = v.InferOutput<typeof CalendarEventMoreLocationSchema>

export const CalendarEventResponseStatusSchema = v.pipe(
  v.picklist(['accepted', 'pending', 'declined', 'needsAction']),
  v.description('Response status of the attendee'),
)

export type CalendarEventResponseStatus = v.InferOutput<typeof CalendarEventResponseStatusSchema>

export const CalendarEventAttendeeSchema = v.object({
  email: v.pipe(v.string(), v.description('Email address of the attendee')),
  name: v.optional(v.pipe(v.string(), v.description('Display name of the attendee'))),
  responseStatus: v.optional(
    v.pipe(v.nullable(CalendarEventResponseStatusSchema), v.metadata({ examples: ['accepted'] })),
  ),
  self: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Indicates if this attendee is the current user'),
    ),
  ),
  optional: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description("Indicates if this attendee's attendance is optional"),
    ),
  ),
  host: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('Indicates if this attendee is the host')),
  ),
})

export type CalendarEventAttendee = v.InferOutput<typeof CalendarEventAttendeeSchema>

export const CalendarEventStatusSchema = v.pipe(
  v.picklist(['accepted', 'pending', 'declined', 'cancelled']),
  v.description('Status of the event (accepted, pending, declined, cancelled)'),
)

export type CalendarEventStatus = v.InferOutput<typeof CalendarEventStatusSchema>

export const CalendarEventHostSchema = v.object({
  email: v.pipe(v.string(), v.description('Email address of the event host')),
  name: v.optional(v.pipe(v.nullable(v.string()), v.description('Display name of the event host'))),
  responseStatus: v.optional(
    v.pipe(v.nullable(CalendarEventResponseStatusSchema), v.metadata({ examples: ['accepted'] })),
  ),
})

export type CalendarEventHost = v.InferOutput<typeof CalendarEventHostSchema>

export const CalendarEventOwnerSchema = v.object({
  email: v.pipe(v.string(), v.description('Email address of the event host')),
  name: v.optional(v.pipe(v.nullable(v.string()), v.description('Display name of the event host'))),
})

export type CalendarEventOwner = v.InferOutput<typeof CalendarEventOwnerSchema>

export const CalendarSourceSchema = v.pipe(
  v.picklist(['google', 'office365', 'apple']),
  v.description(
    'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
  ),
)

export type CalendarSource = v.InferOutput<typeof CalendarSourceSchema>

export const UnifiedCalendarEventOutputSchema = v.object({
  start: v.pipe(
    v.partial(
      v.object({
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        timeZone: v.string(),
      }),
    ),
    v.description('Start date and time of the calendar event with timezone information'),
  ),
  end: v.pipe(
    v.partial(
      v.object({
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        timeZone: v.string(),
      }),
    ),
    v.description('End date and time of the calendar event with timezone information'),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier of the calendar event')),
  title: v.pipe(v.string(), v.description('Title of the calendar event')),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Detailed description of the calendar event')),
  ),
  locations: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.union([
            v.intersect([
              CalendarEventVideoLocationSchema,
              v.object({ type: v.literal('CalendarEventVideoLocation') }),
            ]),
            v.intersect([
              CalendarEventPhoneLocationSchema,
              v.object({ type: v.literal('CalendarEventPhoneLocation') }),
            ]),
            v.intersect([
              CalendarEventSipLocationSchema,
              v.object({ type: v.literal('CalendarEventSipLocation') }),
            ]),
            v.intersect([
              CalendarEventMoreLocationSchema,
              v.object({ type: v.literal('CalendarEventMoreLocation') }),
            ]),
          ]),
        ),
      ),
      v.description('Conference locations with entry points (video, phone, sip, more)'),
    ),
  ),
  attendees: v.optional(
    v.pipe(
      v.nullable(v.array(CalendarEventAttendeeSchema)),
      v.description('List of attendees with their response status'),
    ),
  ),
  status: v.optional(
    v.pipe(v.nullable(CalendarEventStatusSchema), v.metadata({ examples: ['accepted'] })),
  ),
  hosts: v.optional(
    v.pipe(
      v.nullable(v.array(CalendarEventHostSchema)),
      v.description('Information about the event hosts (organizers)'),
    ),
  ),
  calendarEventOwner: v.optional(
    v.pipe(
      v.nullable(CalendarEventOwnerSchema),
      v.description(
        'The calendar account that owns this event. This is the primary calendar where the event is stored and cannot be modified without appropriate permissions. Changing this would require moving the event to a different calendar',
      ),
    ),
  ),
  source: v.pipe(CalendarSourceSchema, v.metadata({ examples: ['google'] })),
})

export type UnifiedCalendarEventOutput = v.InferOutput<typeof UnifiedCalendarEventOutputSchema>

export const ListUnifiedCalendarEventsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(UnifiedCalendarEventOutputSchema),
})

export type ListUnifiedCalendarEventsOutput = v.InferOutput<
  typeof ListUnifiedCalendarEventsOutputSchema
>

export const CreateEventDateTimeWithZoneSchema = v.object({
  time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Start or end time in ISO 8601 format'),
  ),
  timeZone: v.pipe(v.string(), v.description('IANA time zone (e.g. America/New_York)')),
})

export type CreateEventDateTimeWithZone = v.InferOutput<typeof CreateEventDateTimeWithZoneSchema>

export const CreateEventAttendeeSchema = v.object({
  email: v.pipe(v.string(), v.description('Email address of the attendee')),
  name: v.optional(v.pipe(v.string(), v.description('Display name of the attendee'))),
})

export type CreateEventAttendee = v.InferOutput<typeof CreateEventAttendeeSchema>

export const CreateUnifiedCalendarEventInputSchema = v.object({
  title: v.pipe(v.string(), v.description('Title of the calendar event')),
  start: v.pipe(
    CreateEventDateTimeWithZoneSchema,
    v.description('Start date and time with time zone'),
  ),
  end: v.pipe(CreateEventDateTimeWithZoneSchema, v.description('End date and time with time zone')),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Description of the event')),
  ),
  attendees: v.optional(
    v.pipe(v.array(CreateEventAttendeeSchema), v.description('List of attendees')),
  ),
})

export type CreateUnifiedCalendarEventInput = v.InferOutput<
  typeof CreateUnifiedCalendarEventInputSchema
>

export const GetUnifiedCalendarEventOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: UnifiedCalendarEventOutputSchema,
})

export type GetUnifiedCalendarEventOutput = v.InferOutput<
  typeof GetUnifiedCalendarEventOutputSchema
>

export const UpdateCalendarEventAttendeeSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('Email address of the attendee')),
    name: v.pipe(v.string(), v.description('Display name of the attendee')),
    responseStatus: v.nullable(CalendarEventResponseStatusSchema),
    self: v.pipe(
      v.nullable(v.boolean()),
      v.description('Indicates if this attendee is the current user'),
    ),
    optional: v.pipe(
      v.nullable(v.boolean()),
      v.description("Indicates if this attendee's attendance is optional"),
    ),
    host: v.pipe(v.nullable(v.boolean()), v.description('Indicates if this attendee is the host')),
  }),
)

export type UpdateCalendarEventAttendee = v.InferOutput<typeof UpdateCalendarEventAttendeeSchema>

export const UpdateUnifiedCalendarEventInputSchema = v.partial(
  v.object({
    start: v.pipe(
      v.partial(
        v.object({
          time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          timeZone: v.string(),
        }),
      ),
      v.description('Start date and time of the calendar event with timezone information'),
    ),
    end: v.pipe(
      v.partial(
        v.object({
          time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          timeZone: v.string(),
        }),
      ),
      v.description('End date and time of the calendar event with timezone information'),
    ),
    title: v.pipe(v.string(), v.description('Title of the calendar event')),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Detailed description of the calendar event'),
    ),
    attendees: v.pipe(
      v.nullable(v.array(UpdateCalendarEventAttendeeSchema)),
      v.description(
        'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
      ),
    ),
    status: v.pipe(v.nullable(CalendarEventStatusSchema), v.metadata({ examples: ['accepted'] })),
  }),
)

export type UpdateUnifiedCalendarEventInput = v.InferOutput<
  typeof UpdateUnifiedCalendarEventInputSchema
>

export const RequestEmailVerificationInputSchema = v.object({
  email: v.pipe(
    v.string(),
    v.description('Email to verify.'),
    v.metadata({ examples: ['acme@example.com'] }),
  ),
})

export type RequestEmailVerificationInput = v.InferOutput<
  typeof RequestEmailVerificationInputSchema
>

export const RequestEmailVerificationOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
})

export type RequestEmailVerificationOutput = v.InferOutput<
  typeof RequestEmailVerificationOutputSchema
>

export const RequestPhoneVerificationInputSchema = v.object({
  phone: v.pipe(
    v.string(),
    v.description('Phone number to verify.'),
    v.metadata({ examples: ['+372 5555 6666'] }),
  ),
})

export type RequestPhoneVerificationInput = v.InferOutput<
  typeof RequestPhoneVerificationInputSchema
>

export const RequestPhoneVerificationOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
})

export type RequestPhoneVerificationOutput = v.InferOutput<
  typeof RequestPhoneVerificationOutputSchema
>

export const VerifyEmailInputSchema = v.object({
  email: v.pipe(
    v.string(),
    v.description('Email to verify.'),
    v.metadata({ examples: ['example@acme.com'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('verification code sent to the email to verify'),
    v.metadata({ examples: ['1ABG2C'] }),
  ),
})

export type VerifyEmailInput = v.InferOutput<typeof VerifyEmailInputSchema>

export const UserVerifiedEmailOutputDataSchema = v.object({
  id: v.pipe(
    v.number(),
    v.description('The unique identifier for the verified email.'),
    v.metadata({ examples: [789] }),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The verified email address.'),
    v.metadata({ examples: ['user@example.com'] }),
  ),
  userId: v.pipe(
    v.number(),
    v.description('The ID of the associated user, if applicable.'),
    v.metadata({ examples: [45] }),
  ),
})

export type UserVerifiedEmailOutputData = v.InferOutput<typeof UserVerifiedEmailOutputDataSchema>

export const UserVerifiedEmailOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: UserVerifiedEmailOutputDataSchema,
})

export type UserVerifiedEmailOutput = v.InferOutput<typeof UserVerifiedEmailOutputSchema>

export const VerifyPhoneInputSchema = v.object({
  phone: v.pipe(
    v.string(),
    v.description('phone number to verify.'),
    v.metadata({ examples: ['+37255556666'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('verification code sent to the phone number to verify'),
    v.metadata({ examples: ['1ABG2C'] }),
  ),
})

export type VerifyPhoneInput = v.InferOutput<typeof VerifyPhoneInputSchema>

export const UserVerifiedPhoneOutputDataSchema = v.object({
  id: v.pipe(
    v.number(),
    v.description('The unique identifier for the verified email.'),
    v.metadata({ examples: [789] }),
  ),
  phoneNumber: v.pipe(
    v.string(),
    v.description('The verified phone number.'),
    v.metadata({ examples: ['+37255556666'] }),
  ),
  userId: v.pipe(
    v.number(),
    v.description('The ID of the associated user, if applicable.'),
    v.metadata({ examples: [45] }),
  ),
})

export type UserVerifiedPhoneOutputData = v.InferOutput<typeof UserVerifiedPhoneOutputDataSchema>

export const UserVerifiedPhoneOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: UserVerifiedPhoneOutputDataSchema,
})

export type UserVerifiedPhoneOutput = v.InferOutput<typeof UserVerifiedPhoneOutputSchema>

export const UserVerifiedEmailsOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(UserVerifiedEmailOutputDataSchema),
})

export type UserVerifiedEmailsOutput = v.InferOutput<typeof UserVerifiedEmailsOutputSchema>

export const UserVerifiedPhonesOutputSchema = v.object({
  status: v.pipe(v.picklist(['success', 'error']), v.metadata({ examples: ['success'] })),
  data: v.array(UserVerifiedPhoneOutputDataSchema),
})

export type UserVerifiedPhonesOutput = v.InferOutput<typeof UserVerifiedPhonesOutputSchema>

export const postV2ApiKeysRefreshHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: RefreshApiKeyInputSchema,
  response: RefreshApiKeyOutputSchema,
})

export const getV2BookingsHandler = defineHandler({
  query: v.object({
    status: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'])),
        ),
        v.metadata({ examples: ['?status=upcoming,past'] }),
      ),
    ),
    attendeeEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['example@domain.com'] }))),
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
      v.pipe(v.string(), v.metadata({ examples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'] })),
    ),
    beforeCreatedAt: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'] })),
    ),
    afterUpdatedAt: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'] })),
    ),
    beforeUpdatedAt: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'] })),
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
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: GetBookingsOutput20240813Schema,
})

export const postV2BookingsHandler = defineHandler({
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.optional(v.string()),
    'x-cal-secret-key': v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  json: v.union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
  response: CreateBookingOutput20240813Schema,
})

export const getV2BookingsBySeatSeatUidHandler = defineHandler({
  param: v.object({ seatUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.optional(v.string()),
    'x-cal-secret-key': v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  response: GetBookingOutput20240813Schema,
})

export const getV2BookingsBookingUidHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.optional(v.string()),
    'x-cal-secret-key': v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  response: GetBookingOutput20240813Schema,
})

export const getV2BookingsBookingUidRecordingsHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: GetBookingRecordingsOutputSchema,
})

export const getV2BookingsBookingUidTranscriptsHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: GetBookingTranscriptsOutputSchema,
})

export const postV2BookingsBookingUidRescheduleHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.optional(v.string()),
    'x-cal-secret-key': v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  json: v.union([RescheduleBookingInput20240813Schema, RescheduleSeatedBookingInput20240813Schema]),
  response: RescheduleBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidCancelHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.optional(v.string()),
    'x-cal-secret-key': v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  json: v.union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
  response: CancelBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidMarkAbsentHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  json: MarkAbsentBookingInput20240813Schema,
  response: MarkAbsentBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidReassignHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: ReassignBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidReassignUserIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  json: ReassignToUserBookingInput20240813Schema,
  response: ReassignBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidConfirmHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: GetBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidDeclineHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  json: DeclineBookingInput20240813Schema,
  response: GetBookingOutput20240813Schema,
})

export const getV2BookingsBookingUidCalendarLinksHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: CalendarLinksOutput20240813Schema,
})

export const getV2BookingsBookingUidReferencesHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  query: v.partial(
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
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: BookingReferencesOutput20240813Schema,
})

export const getV2BookingsBookingUidConferencingSessionsHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-08-13'),
    authorization: v.string(),
  }),
  response: GetBookingVideoSessionsOutputSchema,
})

export const patchV2BookingsBookingUidLocationHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({ 'cal-api-version': v.string(), authorization: v.string() }),
  json: UpdateBookingLocationInput20240813Schema,
  response: UpdateBookingLocationOutput20240813Schema,
})

export const getV2BookingsBookingUidAttendeesHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({ 'cal-api-version': v.string(), authorization: v.string() }),
  response: GetBookingAttendeesOutput20240813Schema,
})

export const postV2BookingsBookingUidAttendeesHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({ 'cal-api-version': v.string(), authorization: v.string() }),
  json: AddAttendeeInput20240813Schema,
  response: AddAttendeeOutput20240813Schema,
})

export const getV2BookingsBookingUidAttendeesAttendeeIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ 'cal-api-version': v.string(), authorization: v.string() }),
  response: GetBookingAttendeeOutput20240813Schema,
})

export const deleteV2BookingsBookingUidAttendeesAttendeeIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ 'cal-api-version': v.string(), authorization: v.string() }),
  response: RemoveAttendeeOutput20240813Schema,
})

export const postV2BookingsBookingUidGuestsHandler = defineHandler({
  param: v.object({ bookingUid: v.string() }),
  header: v.object({ 'cal-api-version': v.string(), authorization: v.string() }),
  json: AddGuestsInput20240813Schema,
  response: AddGuestsOutput20240813Schema,
})

export const getV2CalendarsConnectionsHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: ListConnectionsOutputSchema,
})

export const getV2CalendarsConnectionsConnectionIdEventsHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({
    from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-01'] })),
    to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-31'] })),
    timeZone: v.optional(v.string()),
    calendarId: v.optional(v.string(), 'primary'),
  }),
  header: v.object({ authorization: v.string() }),
  response: ListUnifiedCalendarEventsOutputSchema,
})

export const postV2CalendarsConnectionsConnectionIdEventsHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.partial(v.object({ calendarId: v.string() })),
  header: v.object({ authorization: v.string() }),
  json: CreateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: v.object({ connectionId: v.string(), eventId: v.string() }),
  query: v.partial(v.object({ calendarId: v.string() })),
  header: v.object({ authorization: v.string() }),
  response: GetUnifiedCalendarEventOutputSchema,
})

export const deleteV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: v.object({ connectionId: v.string(), eventId: v.string() }),
  query: v.partial(v.object({ calendarId: v.string() })),
  header: v.object({ authorization: v.string() }),
})

export const patchV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: v.object({ connectionId: v.string(), eventId: v.string() }),
  query: v.partial(v.object({ calendarId: v.string() })),
  header: v.object({ authorization: v.string() }),
  json: UpdateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsConnectionsConnectionIdFreebusyHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  query: v.object({
    from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
    to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
    timeZone: v.optional(v.string()),
  }),
  header: v.object({ authorization: v.string() }),
  response: GetBusyTimesOutputSchema,
})

export const getV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: v.object({ calendar: v.literal('google'), eventUid: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: GetUnifiedCalendarEventOutputSchema,
})

export const deleteV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['google', 'office365', 'apple']), eventUid: v.string() }),
  header: v.object({ authorization: v.string() }),
})

export const patchV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: v.object({ calendar: v.literal('google'), eventUid: v.string() }),
  header: v.object({ authorization: v.string() }),
  json: UpdateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsCalendarEventEventUidHandler = defineHandler({
  param: v.object({ calendar: v.literal('google'), eventUid: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: GetUnifiedCalendarEventOutputSchema,
})

export const patchV2CalendarsCalendarEventEventUidHandler = defineHandler({
  param: v.object({ calendar: v.literal('google'), eventUid: v.string() }),
  header: v.object({ authorization: v.string() }),
  json: UpdateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsCalendarEventsHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['google', 'office365', 'apple']) }),
  query: v.object({
    from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-01'] })),
    to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-31'] })),
    timeZone: v.optional(v.string()),
    calendarId: v.optional(v.string(), 'primary'),
  }),
  header: v.object({ authorization: v.string() }),
  response: ListUnifiedCalendarEventsOutputSchema,
})

export const postV2CalendarsCalendarEventsHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['google', 'office365', 'apple']) }),
  header: v.object({ authorization: v.string() }),
  json: CreateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsCalendarFreebusyHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['google', 'office365', 'apple']) }),
  query: v.object({
    from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
    to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
    timeZone: v.optional(v.string()),
  }),
  header: v.object({ authorization: v.string() }),
  response: GetBusyTimesOutputSchema,
})

export const postV2CalendarsIcsFeedSaveHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: CreateIcsFeedInputDtoSchema,
  response: CreateIcsFeedOutputResponseDtoSchema,
})

export const getV2CalendarsIcsFeedCheckHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: v.object({}),
})

export const getV2CalendarsBusyTimesHandler = defineHandler({
  query: v.object({
    loggedInUsersTz: v.optional(v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] }))),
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
  header: v.object({ authorization: v.string() }),
  response: GetBusyTimesOutputSchema,
})

export const getV2CalendarsHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: ConnectedCalendarsOutputSchema,
})

export const getV2CalendarsCalendarConnectHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['office365', 'google']) }),
  query: v.object({
    isDryRun: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    redir: v.optional(v.string()),
  }),
  header: v.object({ authorization: v.string() }),
  response: v.object({}),
})

export const getV2CalendarsCalendarSaveHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['office365', 'google']) }),
  query: v.object({ state: v.string(), code: v.string() }),
})

export const postV2CalendarsCalendarCredentialsHandler = defineHandler({
  param: v.object({ calendar: v.literal('apple') }),
  header: v.object({ authorization: v.string() }),
  json: CreateCalendarCredentialsInputSchema,
})

export const getV2CalendarsCalendarCheckHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['apple', 'google', 'office365']) }),
  header: v.object({ authorization: v.string() }),
  response: v.object({}),
})

export const postV2CalendarsCalendarDisconnectHandler = defineHandler({
  param: v.object({ calendar: v.picklist(['apple', 'google', 'office365']) }),
  header: v.object({ authorization: v.string() }),
  json: DeleteCalendarCredentialsInputBodyDtoSchema,
  response: DeletedCalendarCredentialsOutputResponseDtoSchema,
})

export const postV2ConferencingAppConnectHandler = defineHandler({
  param: v.object({ app: v.literal('google-meet') }),
  header: v.object({ authorization: v.string() }),
  response: ConferencingAppOutputResponseDtoSchema,
})

export const getV2ConferencingAppOauthAuthUrlHandler = defineHandler({
  param: v.object({ app: v.picklist(['zoom', 'msteams']) }),
  query: v.object({ returnTo: v.string(), onErrorReturnTo: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: GetConferencingAppsOauthUrlResponseDtoSchema,
})

export const getV2ConferencingAppOauthCallbackHandler = defineHandler({
  param: v.object({ app: v.picklist(['zoom', 'msteams']) }),
  query: v.object({ state: v.string(), code: v.string() }),
})

export const getV2ConferencingHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: ConferencingAppsOutputResponseDtoSchema,
})

export const postV2ConferencingAppDefaultHandler = defineHandler({
  param: v.object({ app: v.picklist(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
  header: v.object({ authorization: v.string() }),
  response: SetDefaultConferencingAppOutputResponseDtoSchema,
})

export const getV2ConferencingDefaultHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: GetDefaultConferencingAppOutputResponseDtoSchema,
})

export const deleteV2ConferencingAppDisconnectHandler = defineHandler({
  param: v.object({ app: v.picklist(['google-meet', 'zoom', 'msteams']) }),
  header: v.object({ authorization: v.string() }),
  response: DisconnectConferencingAppOutputResponseDtoSchema,
})

export const getV2OauthClientsClientIdUsersHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  query: v.partial(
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: ['?emails=email1@example.com,email2@example.com'] }),
      ),
    }),
  ),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: GetManagedUsersOutputSchema,
})

export const postV2OauthClientsClientIdUsersHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  json: CreateManagedUserInputSchema,
  response: CreateManagedUserOutputSchema,
})

export const getV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: GetManagedUserOutputSchema,
})

export const deleteV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: GetManagedUserOutputSchema,
})

export const patchV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ 'x-cal-secret-key': v.string() }),
  json: UpdateManagedUserInputSchema,
  response: GetManagedUserOutputSchema,
})

export const postV2OauthClientsClientIdUsersUserIdForceRefreshHandler = defineHandler({
  param: v.object({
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
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: KeysResponseDtoSchema,
})

export const postV2OauthClientIdRefreshHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  json: RefreshTokenInputSchema,
  response: KeysResponseDtoSchema,
})

export const getV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  query: v.object({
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
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: OAuthClientWebhooksOutputResponseDtoSchema,
})

export const postV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  json: CreateWebhookInputDtoSchema,
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const deleteV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: DeleteManyWebhooksOutputResponseDtoSchema,
})

export const getV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string(), clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const deleteV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string(), clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const patchV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string(), clientId: v.string() }),
  header: v.object({ 'x-cal-secret-key': v.string() }),
  json: UpdateWebhookInputDtoSchema,
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const getV2OauthClientsHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: GetOAuthClientsResponseDtoSchema,
})

export const postV2OauthClientsHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: CreateOAuthClientInputSchema,
  response: CreateOAuthClientResponseDtoSchema,
})

export const getV2OauthClientsClientIdHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: GetOAuthClientResponseDtoSchema,
})

export const deleteV2OauthClientsClientIdHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: GetOAuthClientResponseDtoSchema,
})

export const patchV2OauthClientsClientIdHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  header: v.object({ authorization: v.string() }),
  json: UpdateOAuthClientInputSchema,
  response: GetOAuthClientResponseDtoSchema,
})

export const putV2DestinationCalendarsHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: DestinationCalendarsInputBodyDtoSchema,
  response: DestinationCalendarsOutputResponseDtoSchema,
})

export const getV2EventTypesHandler = defineHandler({
  query: v.partial(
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
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-06-14'),
    authorization: v.optional(v.string()),
    'x-cal-secret-key': v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  response: GetEventTypesOutput20240614Schema,
})

export const postV2EventTypesHandler = defineHandler({
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-06-14'),
    authorization: v.string(),
  }),
  json: CreateEventTypeInput20240614Schema,
  response: CreateEventTypeOutput20240614Schema,
})

export const getV2EventTypesEventTypeIdHandler = defineHandler({
  param: v.object({ eventTypeId: v.string() }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-06-14'),
    authorization: v.string(),
  }),
  response: GetEventTypeOutput20240614Schema,
})

export const deleteV2EventTypesEventTypeIdHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-06-14'),
    authorization: v.string(),
  }),
  response: DeleteEventTypeOutput20240614Schema,
})

export const patchV2EventTypesEventTypeIdHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-06-14'),
    authorization: v.string(),
  }),
  json: UpdateEventTypeInput20240614Schema,
  response: UpdateEventTypeOutput20240614Schema,
})

export const getV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: EventTypeWebhooksOutputResponseDtoSchema,
})

export const postV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ authorization: v.string() }),
  json: CreateWebhookInputDtoSchema,
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const deleteV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ authorization: v.string() }),
  response: DeleteManyWebhooksOutputResponseDtoSchema,
})

export const getV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const deleteV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const patchV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ authorization: v.string() }),
  json: UpdateWebhookInputDtoSchema,
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const getV2EventTypesEventTypeIdPrivateLinksHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ authorization: v.string() }),
  response: GetPrivateLinksOutputSchema,
})

export const postV2EventTypesEventTypeIdPrivateLinksHandler = defineHandler({
  param: v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ authorization: v.string() }),
  json: CreatePrivateLinkInputSchema,
  response: CreatePrivateLinkOutputSchema,
})

export const deleteV2EventTypesEventTypeIdPrivateLinksLinkIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: DeletePrivateLinkOutputSchema,
})

export const patchV2EventTypesEventTypeIdPrivateLinksLinkIdHandler = defineHandler({
  param: v.object({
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
  header: v.object({ authorization: v.string() }),
  json: UpdatePrivateLinkBodySchema,
  response: UpdatePrivateLinkOutputSchema,
})

export const getV2MeHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: GetMeOutputSchema,
})

export const patchV2MeHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: UpdateManagedUserInputSchema,
  response: UpdateMeOutputSchema,
})

export const getV2AuthOauth2ClientsClientIdHandler = defineHandler({
  param: v.object({ clientId: v.string() }),
  response: OAuth2ClientResponseDtoSchema,
})

export const postV2AuthOauth2TokenHandler = defineHandler({
  json: v.union([
    OAuth2ExchangeConfidentialInputSchema,
    OAuth2ExchangePublicInputSchema,
    OAuth2RefreshConfidentialInputSchema,
    OAuth2RefreshPublicInputSchema,
  ]),
  response: OAuth2TokensDtoSchema,
})

export const getV2SchedulesHandler = defineHandler({
  header: v.object({
    authorization: v.string(),
    'cal-api-version': v.optional(v.string(), '2024-06-11'),
  }),
  response: GetSchedulesOutput20240611Schema,
})

export const postV2SchedulesHandler = defineHandler({
  header: v.object({
    authorization: v.string(),
    'cal-api-version': v.optional(v.string(), '2024-06-11'),
  }),
  json: CreateScheduleInput20240611Schema,
  response: CreateScheduleOutput20240611Schema,
})

export const getV2SchedulesDefaultHandler = defineHandler({
  header: v.object({
    authorization: v.string(),
    'cal-api-version': v.optional(v.string(), '2024-06-11'),
  }),
  response: GetDefaultScheduleOutput20240611Schema,
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: v.object({
    scheduleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({
    authorization: v.string(),
    'cal-api-version': v.optional(v.string(), '2024-06-11'),
  }),
  response: GetScheduleOutput20240611Schema,
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: v.object({
    scheduleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({
    authorization: v.string(),
    'cal-api-version': v.optional(v.string(), '2024-06-11'),
  }),
  response: DeleteScheduleOutput20240611Schema,
})

export const patchV2SchedulesScheduleIdHandler = defineHandler({
  param: v.object({ scheduleId: v.string() }),
  header: v.object({
    authorization: v.string(),
    'cal-api-version': v.optional(v.string(), '2024-06-11'),
  }),
  json: UpdateScheduleInput20240611Schema,
  response: UpdateScheduleOutput20240611Schema,
})

export const postV2SelectedCalendarsHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: SelectedCalendarsInputDtoSchema,
  response: SelectedCalendarOutputResponseDtoSchema,
})

export const deleteV2SelectedCalendarsHandler = defineHandler({
  query: v.object({
    integration: v.string(),
    externalId: v.string(),
    credentialId: v.string(),
    delegationCredentialId: v.optional(v.string()),
  }),
  header: v.object({ authorization: v.string() }),
  response: SelectedCalendarOutputResponseDtoSchema,
})

export const getV2SlotsHandler = defineHandler({
  query: v.object({
    bookingUidToReschedule: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['abc123def456'] })),
    ),
    start: v.pipe(v.string(), v.metadata({ examples: ['2050-09-05'] })),
    end: v.pipe(v.string(), v.metadata({ examples: ['2050-09-06'] })),
    organizationSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['org-slug'] }))),
    teamSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['team-slug'] }))),
    username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bob'] }))),
    eventTypeSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['event-type-slug'] }))),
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
  header: v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') }),
  response: v.union([
    v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.metadata({
        examples: [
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
    ),
    v.pipe(
      v.record(v.string(), v.array(v.partial(v.object({ start: v.string(), end: v.string() })))),
      v.metadata({
        examples: [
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
    ),
  ]),
})

export const postV2SlotsReservationsHandler = defineHandler({
  header: v.object({
    'cal-api-version': v.optional(v.string(), '2024-09-04'),
    authorization: v.optional(v.string()),
    'x-cal-client-id': v.optional(v.string()),
  }),
  json: ReserveSlotInput20240904Schema,
  response: ReserveSlotOutputResponse20240904Schema,
})

export const getV2SlotsReservationsUidHandler = defineHandler({
  param: v.object({ uid: v.string() }),
  header: v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') }),
  response: GetReservedSlotOutput20240904Schema,
})

export const deleteV2SlotsReservationsUidHandler = defineHandler({
  param: v.object({ uid: v.string() }),
  header: v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') }),
  response: v.pipe(v.object({}), v.metadata({ examples: [{ status: 'success' }] })),
})

export const patchV2SlotsReservationsUidHandler = defineHandler({
  param: v.object({ uid: v.string() }),
  header: v.object({ 'cal-api-version': v.optional(v.string(), '2024-09-04') }),
  json: ReserveSlotInput20240904Schema,
  response: ReserveSlotOutputResponse20240904Schema,
})

export const getV2StripeConnectHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: StripConnectOutputResponseDtoSchema,
})

export const getV2StripeSaveHandler = defineHandler({
  query: v.object({ state: v.string(), code: v.string() }),
  response: StripCredentialsSaveOutputResponseDtoSchema,
})

export const getV2StripeCheckHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  response: StripCredentialsCheckOutputResponseDtoSchema,
})

export const postV2VerifiedResourcesEmailsVerificationCodeRequestHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: RequestEmailVerificationInputSchema,
  response: RequestEmailVerificationOutputSchema,
})

export const postV2VerifiedResourcesPhonesVerificationCodeRequestHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: RequestPhoneVerificationInputSchema,
  response: RequestPhoneVerificationOutputSchema,
})

export const postV2VerifiedResourcesEmailsVerificationCodeVerifyHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: VerifyEmailInputSchema,
  response: UserVerifiedEmailOutputSchema,
})

export const postV2VerifiedResourcesPhonesVerificationCodeVerifyHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: VerifyPhoneInputSchema,
  response: UserVerifiedPhoneOutputSchema,
})

export const getV2VerifiedResourcesEmailsHandler = defineHandler({
  query: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: UserVerifiedEmailsOutputSchema,
})

export const getV2VerifiedResourcesPhonesHandler = defineHandler({
  query: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: UserVerifiedPhonesOutputSchema,
})

export const getV2VerifiedResourcesEmailsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ authorization: v.string() }),
  response: UserVerifiedEmailOutputSchema,
})

export const getV2VerifiedResourcesPhonesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ authorization: v.string() }),
  response: UserVerifiedPhoneOutputSchema,
})

export const getV2WebhooksHandler = defineHandler({
  query: v.object({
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
  header: v.object({ authorization: v.string() }),
  response: UserWebhooksOutputResponseDtoSchema,
})

export const postV2WebhooksHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: CreateWebhookInputDtoSchema,
  response: UserWebhookOutputResponseDtoSchema,
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: UserWebhookOutputResponseDtoSchema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  header: v.object({ authorization: v.string() }),
  response: UserWebhookOutputResponseDtoSchema,
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  header: v.object({ authorization: v.string() }),
  json: UpdateWebhookInputDtoSchema,
  response: UserWebhookOutputResponseDtoSchema,
})
