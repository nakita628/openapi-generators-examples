import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OAuth2ClientDtoSchema = z.object({
  client_id: z
    .string()
    .meta({ description: 'The OAuth client ID', examples: ['clxxxxxxxxxxxxxxxx'] }),
  redirect_uris: z
    .array(z.string())
    .meta({
      description: 'The redirect URIs for the OAuth client',
      examples: [['https://example.com/callback']],
    }),
  name: z.string().meta({ description: 'The name of the OAuth client', examples: ['My App'] }),
  logo: z
    .string()
    .nullable()
    .meta({ description: 'The logo URL of the OAuth client' })
    .exactOptional(),
  is_trusted: z
    .boolean()
    .meta({ description: 'Whether the OAuth client is trusted', examples: [false] }),
  client_type: z
    .enum(['CONFIDENTIAL', 'PUBLIC'])
    .meta({
      description: 'The type of OAuth client (CONFIDENTIAL or PUBLIC)',
      examples: ['CONFIDENTIAL'],
    }),
})

export type OAuth2ClientDto = z.infer<typeof OAuth2ClientDtoSchema>

export const OAuth2ClientResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: OAuth2ClientDtoSchema,
})

export type OAuth2ClientResponseDto = z.infer<typeof OAuth2ClientResponseDtoSchema>

export const OAuth2ExchangeConfidentialInputSchema = z.object({
  client_id: z.string().meta({ description: 'The client identifier', examples: ['my-client-id'] }),
  grant_type: z
    .literal('authorization_code')
    .meta({
      description: "The grant type — must be 'authorization_code'",
      examples: ['authorization_code'],
    }),
  code: z
    .string()
    .meta({
      description: 'The authorization code received from the authorize endpoint',
      examples: ['abc123'],
    }),
  redirect_uri: z
    .string()
    .meta({
      description: 'The redirect URI used in the authorization request',
      examples: ['https://example.com/callback'],
    }),
  client_secret: z.string().meta({ description: 'The client secret for confidential clients' }),
})

export type OAuth2ExchangeConfidentialInput = z.infer<typeof OAuth2ExchangeConfidentialInputSchema>

export const OAuth2ExchangePublicInputSchema = z.object({
  client_id: z.string().meta({ description: 'The client identifier', examples: ['my-client-id'] }),
  grant_type: z
    .literal('authorization_code')
    .meta({
      description: "The grant type — must be 'authorization_code'",
      examples: ['authorization_code'],
    }),
  code: z
    .string()
    .meta({
      description: 'The authorization code received from the authorize endpoint',
      examples: ['abc123'],
    }),
  redirect_uri: z
    .string()
    .meta({
      description: 'The redirect URI used in the authorization request',
      examples: ['https://example.com/callback'],
    }),
  code_verifier: z
    .string()
    .meta({
      description: 'PKCE code verifier (required for public clients that used code_challenge)',
    }),
})

export type OAuth2ExchangePublicInput = z.infer<typeof OAuth2ExchangePublicInputSchema>

export const OAuth2RefreshConfidentialInputSchema = z.object({
  client_id: z.string().meta({ description: 'The client identifier', examples: ['my-client-id'] }),
  grant_type: z
    .literal('refresh_token')
    .meta({ description: "The grant type — must be 'refresh_token'", examples: ['refresh_token'] }),
  refresh_token: z
    .string()
    .meta({
      description: 'The refresh token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
  client_secret: z.string().meta({ description: 'The client secret for confidential clients' }),
})

export type OAuth2RefreshConfidentialInput = z.infer<typeof OAuth2RefreshConfidentialInputSchema>

export const OAuth2RefreshPublicInputSchema = z.object({
  client_id: z.string().meta({ description: 'The client identifier', examples: ['my-client-id'] }),
  grant_type: z
    .literal('refresh_token')
    .meta({ description: "The grant type — must be 'refresh_token'", examples: ['refresh_token'] }),
  refresh_token: z
    .string()
    .meta({
      description: 'The refresh token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
})

export type OAuth2RefreshPublicInput = z.infer<typeof OAuth2RefreshPublicInputSchema>

export const OAuth2TokensDtoSchema = z.object({
  access_token: z
    .string()
    .meta({
      description: 'The access token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
  token_type: z.string().meta({ description: 'The token type', examples: ['bearer'] }),
  refresh_token: z
    .string()
    .meta({
      description: 'The refresh token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
  expires_in: z
    .number()
    .meta({
      description: 'The number of seconds until the access token expires',
      examples: [1800],
    }),
})

export type OAuth2TokensDto = z.infer<typeof OAuth2TokensDtoSchema>

export const ManagedUserOutputSchema = z.object({
  id: z.number().meta({ examples: [1] }),
  email: z.string().meta({ examples: ['alice+cluo37fwd0001khkzqqynkpj3@example.com'] }),
  username: z
    .string()
    .nullable()
    .meta({ examples: ['alice'] }),
  name: z
    .string()
    .nullable()
    .meta({ examples: ['alice'] }),
  bio: z
    .string()
    .nullable()
    .meta({ examples: ['bio'] }),
  timeZone: z.string().meta({ examples: ['America/New_York'] }),
  weekStart: z.string().meta({ examples: ['Sunday'] }),
  createdDate: z.string().meta({ examples: ['2024-04-01T00:00:00.000Z'] }),
  timeFormat: z
    .number()
    .nullable()
    .meta({ examples: [12] }),
  defaultScheduleId: z
    .number()
    .nullable()
    .meta({ examples: [null] }),
  locale: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  avatarUrl: z
    .string()
    .nullable()
    .meta({
      description: "URL of the user's avatar image",
      examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
    })
    .exactOptional(),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
})

export type ManagedUserOutput = z.infer<typeof ManagedUserOutputSchema>

export const GetManagedUsersOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(ManagedUserOutputSchema),
})

export type GetManagedUsersOutput = z.infer<typeof GetManagedUsersOutputSchema>

export const CreateManagedUserInputSchema = z.object({
  email: z.string().meta({ examples: ['alice@example.com'] }),
  name: z
    .string()
    .meta({ description: "Managed user's name is used in emails", examples: ['Alice Smith'] }),
  timeFormat: z
    .union([z.literal(12), z.literal(24)])
    .meta({ description: 'Must be a number 12 or 24', examples: [12] })
    .exactOptional(),
  weekStart: z
    .enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
    .meta({ examples: ['Monday'] })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
      examples: ['America/New_York'],
    })
    .exactOptional(),
  locale: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  avatarUrl: z
    .string()
    .meta({
      description: "URL of the user's avatar image",
      examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
    })
    .exactOptional(),
  bio: z
    .string()
    .meta({ description: 'Bio', examples: ['I am a bio'] })
    .exactOptional(),
  metadata: z
    .object({})
    .meta({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      examples: [{ key: 'value' }],
    })
    .exactOptional(),
})

export type CreateManagedUserInput = z.infer<typeof CreateManagedUserInputSchema>

export const CreateManagedUserDataSchema = z.object({
  accessToken: z.string().meta({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  refreshToken: z.string().meta({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  user: ManagedUserOutputSchema,
  accessTokenExpiresAt: z.number(),
  refreshTokenExpiresAt: z.number(),
})

export type CreateManagedUserData = z.infer<typeof CreateManagedUserDataSchema>

export const CreateManagedUserOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: CreateManagedUserDataSchema,
  error: z.object({}).exactOptional(),
})

export type CreateManagedUserOutput = z.infer<typeof CreateManagedUserOutputSchema>

export const GetManagedUserOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ManagedUserOutputSchema,
})

export type GetManagedUserOutput = z.infer<typeof GetManagedUserOutputSchema>

export const UpdateManagedUserInputSchema = z.object({
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
  timeFormat: z
    .union([z.literal(12), z.literal(24)])
    .meta({ description: 'Must be 12 or 24', examples: [12] })
    .exactOptional(),
  defaultScheduleId: z.number().exactOptional(),
  weekStart: z
    .enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
    .meta({ examples: ['Monday'] })
    .exactOptional(),
  timeZone: z.string().exactOptional(),
  locale: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  avatarUrl: z
    .string()
    .meta({
      description: "URL of the user's avatar image",
      examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
    })
    .exactOptional(),
  bio: z
    .string()
    .meta({ description: 'Bio', examples: ['I am a bio'] })
    .exactOptional(),
  metadata: z
    .object({})
    .meta({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
      examples: [{ key: 'value' }],
    })
    .exactOptional(),
})

export type UpdateManagedUserInput = z.infer<typeof UpdateManagedUserInputSchema>

export const KeysDtoSchema = z.object({
  accessToken: z.string().meta({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  refreshToken: z.string().meta({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'] }),
  accessTokenExpiresAt: z.number(),
  refreshTokenExpiresAt: z.number(),
})

export type KeysDto = z.infer<typeof KeysDtoSchema>

export const KeysResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: KeysDtoSchema,
})

export type KeysResponseDto = z.infer<typeof KeysResponseDtoSchema>

export const CreateOAuthClientInputSchema = z.object({
  logo: z.string().exactOptional(),
  name: z.string(),
  redirectUris: z.array(z.string()),
  permissions: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]. Use ["*"] to grant all permissions.',
    }),
  bookingRedirectUri: z.string().exactOptional(),
  bookingCancelRedirectUri: z.string().exactOptional(),
  bookingRescheduleRedirectUri: z.string().exactOptional(),
  areEmailsEnabled: z.boolean().exactOptional(),
  areDefaultEventTypesEnabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
    })
    .exactOptional(),
  areCalendarEventsEnabled: z
    .boolean()
    .default(true)
    .meta({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    })
    .exactOptional(),
})

export type CreateOAuthClientInput = z.infer<typeof CreateOAuthClientInputSchema>

export const CreateOAuthClientOutputSchema = z.object({
  clientId: z.string().meta({ examples: ['clsx38nbl0001vkhlwin9fmt0'] }),
  clientSecret: z
    .string()
    .meta({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi'] }),
})

export type CreateOAuthClientOutput = z.infer<typeof CreateOAuthClientOutputSchema>

export const CreateOAuthClientResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: CreateOAuthClientOutputSchema.meta({
    examples: [
      {
        clientId: 'clsx38nbl0001vkhlwin9fmt0',
        clientSecret: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoib2F1dGgtY2xpZW50Iiwi',
      },
    ],
  }),
})

export type CreateOAuthClientResponseDto = z.infer<typeof CreateOAuthClientResponseDtoSchema>

export const PlatformOAuthClientDtoSchema = z.object({
  id: z.string().meta({ examples: ['clsx38nbl0001vkhlwin9fmt0'] }),
  name: z.string().meta({ examples: ['MyClient'] }),
  secret: z.string().meta({ examples: ['secretValue'] }),
  permissions: z
    .array(
      z.enum([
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
    )
    .meta({
      description: 'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]',
      examples: [['BOOKING_READ', 'BOOKING_WRITE']],
    }),
  logo: z
    .object({})
    .meta({ examples: ['https://example.com/logo.png'] })
    .exactOptional(),
  redirectUris: z.array(z.string()).meta({ examples: [['https://example.com/callback']] }),
  organizationId: z.number().meta({ examples: [1] }),
  createdAt: z.iso.datetime({ offset: true }).meta({ examples: ['2024-03-23T08:33:21.851Z'] }),
  areEmailsEnabled: z.boolean().meta({ examples: [true] }),
  areDefaultEventTypesEnabled: z
    .boolean()
    .meta({
      description:
        'If enabled, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Leave this disabled if you want to create a managed user and then manually create event types for the user.',
      examples: [true],
    }),
  areCalendarEventsEnabled: z
    .boolean()
    .meta({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
      examples: [true],
    }),
  bookingRedirectUri: z
    .string()
    .meta({ examples: ['https://example.com/booking-redirect'] })
    .exactOptional(),
  bookingCancelRedirectUri: z
    .string()
    .meta({ examples: ['https://example.com/booking-cancel'] })
    .exactOptional(),
  bookingRescheduleRedirectUri: z
    .string()
    .meta({ examples: ['https://example.com/booking-reschedule'] })
    .exactOptional(),
})

export type PlatformOAuthClientDto = z.infer<typeof PlatformOAuthClientDtoSchema>

export const GetOAuthClientsResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(PlatformOAuthClientDtoSchema),
})

export type GetOAuthClientsResponseDto = z.infer<typeof GetOAuthClientsResponseDtoSchema>

export const GetOAuthClientResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: PlatformOAuthClientDtoSchema,
})

export type GetOAuthClientResponseDto = z.infer<typeof GetOAuthClientResponseDtoSchema>

export const UpdateOAuthClientInputSchema = z.object({
  logo: z.string().exactOptional(),
  name: z.string().exactOptional(),
  redirectUris: z.array(z.string()).exactOptional(),
  bookingRedirectUri: z.string().exactOptional(),
  bookingCancelRedirectUri: z.string().exactOptional(),
  bookingRescheduleRedirectUri: z.string().exactOptional(),
  areEmailsEnabled: z.boolean().exactOptional(),
  areDefaultEventTypesEnabled: z
    .boolean()
    .meta({
      description:
        'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
    })
    .exactOptional(),
  areCalendarEventsEnabled: z
    .boolean()
    .meta({
      description:
        'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
    })
    .exactOptional(),
})

export type UpdateOAuthClientInput = z.infer<typeof UpdateOAuthClientInputSchema>

export const RefreshTokenInputSchema = z.object({
  refreshToken: z.string().meta({ description: "Managed user's refresh token." }),
})

export type RefreshTokenInput = z.infer<typeof RefreshTokenInputSchema>

export const RefreshApiKeyInputSchema = z.object({
  apiKeyDaysValid: z
    .number()
    .min(1)
    .default(30)
    .meta({
      description: 'For how many days is managed organization api key valid. Defaults to 30 days.',
      examples: [60],
    })
    .exactOptional(),
  apiKeyNeverExpires: z
    .boolean()
    .meta({ description: 'If true, organization api key never expires.', examples: [true] })
    .exactOptional(),
})

export type RefreshApiKeyInput = z.infer<typeof RefreshApiKeyInputSchema>

export const ApiKeyOutputSchema = z.object({ apiKey: z.string() })

export type ApiKeyOutput = z.infer<typeof ApiKeyOutputSchema>

export const RefreshApiKeyOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ApiKeyOutputSchema,
})

export type RefreshApiKeyOutput = z.infer<typeof RefreshApiKeyOutputSchema>

export const BookerLayouts20240614Schema = z.object({
  defaultLayout: z.enum(['month', 'week', 'column']),
  enabledLayouts: z
    .array(z.enum(['month', 'week', 'column']))
    .meta({ description: 'Array of valid layouts - month, week or column' }),
})

export type BookerLayouts20240614 = z.infer<typeof BookerLayouts20240614Schema>

export const EventTypeColor20240614Schema = z.object({
  lightThemeHex: z
    .string()
    .meta({ description: 'Color used for event types in light theme', examples: ['#292929'] }),
  darkThemeHex: z
    .string()
    .meta({ description: 'Color used for event types in dark theme', examples: ['#fafafa'] }),
})

export type EventTypeColor20240614 = z.infer<typeof EventTypeColor20240614Schema>

export const DestinationCalendar20240614Schema = z.object({
  integration: z
    .string()
    .meta({
      description:
        'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
    }),
  externalId: z
    .string()
    .meta({
      description:
        'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
    }),
})

export type DestinationCalendar20240614 = z.infer<typeof DestinationCalendar20240614Schema>

export const InputAddressLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `address`', examples: ['address'] }),
  address: z.string().meta({ examples: ['123 Example St, City, Country'] }),
  public: z.boolean(),
})

export type InputAddressLocation20240614 = z.infer<typeof InputAddressLocation20240614Schema>

export const InputLinkLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `link`', examples: ['link'] }),
  link: z.string().meta({ examples: ['https://customvideo.com/join/123456'] }),
  public: z.boolean(),
})

export type InputLinkLocation20240614 = z.infer<typeof InputLinkLocation20240614Schema>

export const InputIntegrationLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `integration`',
      examples: ['integration'],
    }),
  integration: z
    .enum([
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
    ])
    .meta({ examples: ['cal-video'] }),
})

export type InputIntegrationLocation20240614 = z.infer<
  typeof InputIntegrationLocation20240614Schema
>

export const InputPhoneLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `phone`', examples: ['phone'] }),
  phone: z.string().meta({ examples: ['+37120993151'] }),
  public: z.boolean(),
})

export type InputPhoneLocation20240614 = z.infer<typeof InputPhoneLocation20240614Schema>

export const PhoneFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `phone`', examples: ['phone'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
      examples: ['some-slug'],
    }),
  label: z.string(),
  required: z.boolean(),
  placeholder: z.string(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type PhoneFieldInput20240614 = z.infer<typeof PhoneFieldInput20240614Schema>

export const AddressFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `address`', examples: ['address'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter your address'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., 1234 Main St'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type AddressFieldInput20240614 = z.infer<typeof AddressFieldInput20240614Schema>

export const TextFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `text`', examples: ['text'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter your text'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., Enter text here'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type TextFieldInput20240614 = z.infer<typeof TextFieldInput20240614Schema>

export const NumberFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `number`', examples: ['number'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter a number'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., 100'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type NumberFieldInput20240614 = z.infer<typeof NumberFieldInput20240614Schema>

export const TextAreaFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `textarea`', examples: ['textarea'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter detailed information'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., Detailed description here...'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type TextAreaFieldInput20240614 = z.infer<typeof TextAreaFieldInput20240614Schema>

export const SelectFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `select`', examples: ['select'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please select an option'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['Select...'] }),
  options: z.array(z.string()).meta({ examples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type SelectFieldInput20240614 = z.infer<typeof SelectFieldInput20240614Schema>

export const MultiSelectFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `multiselect`',
      examples: ['multiselect'],
    }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please select multiple options'] }),
  required: z.boolean(),
  options: z.array(z.string()).meta({ examples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type MultiSelectFieldInput20240614 = z.infer<typeof MultiSelectFieldInput20240614Schema>

export const MultiEmailFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `multiemail`', examples: ['multiemail'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter multiple emails'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., example@example.com'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type MultiEmailFieldInput20240614 = z.infer<typeof MultiEmailFieldInput20240614Schema>

export const CheckboxGroupFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `checkbox`', examples: ['checkbox'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Select all that apply'] }),
  required: z.boolean(),
  options: z.array(z.string()).meta({ examples: [['Checkbox 1', 'Checkbox 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type CheckboxGroupFieldInput20240614 = z.infer<typeof CheckboxGroupFieldInput20240614Schema>

export const RadioGroupFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `radio`', examples: ['radio'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Select one option'] }),
  required: z.boolean(),
  options: z.array(z.string()).meta({ examples: [['Radio 1', 'Radio 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type RadioGroupFieldInput20240614 = z.infer<typeof RadioGroupFieldInput20240614Schema>

export const BooleanFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `boolean`', examples: ['boolean'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Agree to terms?'] }),
  required: z.boolean(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type BooleanFieldInput20240614 = z.infer<typeof BooleanFieldInput20240614Schema>

export const UrlFieldInput20240614Schema = z.object({
  type: z.string().meta({ description: 'only allowed value for type is `url`', examples: ['url'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter your text'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., Enter url here'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
})

export type UrlFieldInput20240614 = z.infer<typeof UrlFieldInput20240614Schema>

export const BusinessDaysWindow20240614Schema = z.object({
  type: z
    .enum(['businessDays', 'calendarDays', 'range'])
    .meta({
      description: 'Whether the window should be business days, calendar days or a range of dates',
    }),
  value: z
    .number()
    .meta({
      description: 'How many business day into the future can this event be booked',
      examples: [5],
    }),
  rolling: z
    .boolean()
    .meta({
      description:
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
      examples: [true],
    })
    .exactOptional(),
})

export type BusinessDaysWindow20240614 = z.infer<typeof BusinessDaysWindow20240614Schema>

export const CalendarDaysWindow20240614Schema = z.object({
  type: z
    .enum(['businessDays', 'calendarDays', 'range'])
    .meta({
      description: 'Whether the window should be business days, calendar days or a range of dates',
    }),
  value: z
    .number()
    .meta({
      description: 'How many calendar days into the future can this event be booked',
      examples: [5],
    }),
  rolling: z
    .boolean()
    .meta({
      description:
        "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
      examples: [true],
    })
    .exactOptional(),
})

export type CalendarDaysWindow20240614 = z.infer<typeof CalendarDaysWindow20240614Schema>

export const RangeWindow20240614Schema = z.object({
  type: z
    .enum(['businessDays', 'calendarDays', 'range'])
    .meta({
      description: 'Whether the window should be business days, calendar days or a range of dates',
    }),
  value: z
    .array(z.string())
    .meta({
      description: 'Date range for when this event can be booked.',
      examples: [['2030-09-05', '2030-09-09']],
    }),
})

export type RangeWindow20240614 = z.infer<typeof RangeWindow20240614Schema>

export const BaseBookingLimitsCount20240614Schema = z.object({
  day: z
    .number()
    .meta({ description: 'The number of bookings per day', examples: [1] })
    .exactOptional(),
  week: z
    .number()
    .meta({ description: 'The number of bookings per week', examples: [2] })
    .exactOptional(),
  month: z
    .number()
    .meta({ description: 'The number of bookings per month', examples: [3] })
    .exactOptional(),
  year: z
    .number()
    .meta({ description: 'The number of bookings per year', examples: [4] })
    .exactOptional(),
  disabled: z.boolean().default(false).exactOptional(),
})

export type BaseBookingLimitsCount20240614 = z.infer<typeof BaseBookingLimitsCount20240614Schema>

export const BookerActiveBookingsLimit20240614Schema = z.object({
  maximumActiveBookings: z
    .number()
    .meta({
      description: 'The maximum number of active bookings a booker can have for this event type.',
      examples: [3],
    })
    .exactOptional(),
  offerReschedule: z
    .boolean()
    .meta({
      description:
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
    })
    .exactOptional(),
})

export type BookerActiveBookingsLimit20240614 = z.infer<
  typeof BookerActiveBookingsLimit20240614Schema
>

export const Disabled20240614Schema = z.object({
  disabled: z
    .boolean()
    .meta({
      description:
        'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
      examples: [true],
    }),
})

export type Disabled20240614 = z.infer<typeof Disabled20240614Schema>

export const BaseBookingLimitsDuration20240614Schema = z.object({
  day: z
    .number()
    .meta({
      description: 'The duration of bookings per day (must be a multiple of 15)',
      examples: [60],
    })
    .exactOptional(),
  week: z
    .number()
    .meta({
      description: 'The duration of bookings per week (must be a multiple of 15)',
      examples: [120],
    })
    .exactOptional(),
  month: z
    .number()
    .meta({
      description: 'The duration of bookings per month (must be a multiple of 15)',
      examples: [180],
    })
    .exactOptional(),
  year: z
    .number()
    .meta({
      description: 'The duration of bookings per year (must be a multiple of 15)',
      examples: [240],
    })
    .exactOptional(),
})

export type BaseBookingLimitsDuration20240614 = z.infer<
  typeof BaseBookingLimitsDuration20240614Schema
>

export const Recurrence20240614Schema = z.object({
  interval: z
    .number()
    .meta({ description: 'Repeats every {count} week | month | year', examples: [10] }),
  occurrences: z
    .number()
    .meta({ description: 'Repeats for a maximum of {count} events', examples: [10] }),
  frequency: z.enum(['yearly', 'monthly', 'weekly']),
})

export type Recurrence20240614 = z.infer<typeof Recurrence20240614Schema>

export const NoticeThreshold20240614Schema = z.object({
  unit: z
    .string()
    .meta({
      description: 'The unit of time for the notice threshold (e.g., minutes, hours)',
      examples: ['minutes'],
    }),
  count: z
    .number()
    .meta({ description: 'The time value for the notice threshold', examples: [30] }),
})

export type NoticeThreshold20240614 = z.infer<typeof NoticeThreshold20240614Schema>

export const BaseConfirmationPolicy20240614Schema = z.object({
  type: z
    .enum(['always', 'time'])
    .meta({
      description: 'The policy that determines when confirmation is required',
      examples: ['always'],
    }),
  noticeThreshold: NoticeThreshold20240614Schema.meta({
    description:
      "The notice threshold required before confirmation is needed. Required when type is 'time'.",
  }).exactOptional(),
  blockUnconfirmedBookingsInBooker: z
    .boolean()
    .meta({ description: 'Unconfirmed bookings still block calendar slots.' }),
})

export type BaseConfirmationPolicy20240614 = z.infer<typeof BaseConfirmationPolicy20240614Schema>

export const Seats20240614Schema = z.object({
  seatsPerTimeSlot: z
    .number()
    .meta({ description: 'Number of seats available per time slot', examples: [4] }),
  showAttendeeInfo: z
    .boolean()
    .meta({ description: 'Show attendee information to other guests', examples: [true] }),
  showAvailabilityCount: z
    .boolean()
    .meta({ description: 'Display the count of available seats', examples: [true] }),
})

export type Seats20240614 = z.infer<typeof Seats20240614Schema>

export const InputAttendeeAddressLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeeAddress`',
      examples: ['attendeeAddress'],
    }),
})

export type InputAttendeeAddressLocation20240614 = z.infer<
  typeof InputAttendeeAddressLocation20240614Schema
>

export const InputAttendeePhoneLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeePhone`',
      examples: ['attendeePhone'],
    }),
})

export type InputAttendeePhoneLocation20240614 = z.infer<
  typeof InputAttendeePhoneLocation20240614Schema
>

export const InputAttendeeDefinedLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeeDefined`',
      examples: ['attendeeDefined'],
    }),
})

export type InputAttendeeDefinedLocation20240614 = z.infer<
  typeof InputAttendeeDefinedLocation20240614Schema
>

export const NameDefaultFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
      examples: ['name'],
    }),
  label: z.string(),
  placeholder: z.string(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
    })
    .exactOptional(),
})

export type NameDefaultFieldInput20240614 = z.infer<typeof NameDefaultFieldInput20240614Schema>

export const EmailDefaultFieldInput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `email`', examples: ['email'] }),
  label: z.string(),
  required: z
    .object({})
    .meta({
      description:
        'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        'Can be set to true only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    })
    .exactOptional(),
  placeholder: z.string(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
})

export type EmailDefaultFieldInput20240614 = z.infer<typeof EmailDefaultFieldInput20240614Schema>

export const TitleDefaultFieldInput20240614Schema = z.object({
  slug: z
    .string()
    .meta({ description: 'only allowed value for type is `title`', examples: ['title'] }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=journey`,      the title field will be prefilled with this value and disabled. In case of Booker atom need to pass 'title' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{title: 'very important meeting'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
})

export type TitleDefaultFieldInput20240614 = z.infer<typeof TitleDefaultFieldInput20240614Schema>

export const LocationDefaultFieldInput20240614Schema = z.object({
  slug: z
    .string()
    .meta({
      description:
        'only allowed value for type is `location`. This booking field is displayed only when event type has 2 or more locations in order to allow person doing the booking pick the location.',
      examples: ['location'],
    }),
  label: z.string().exactOptional(),
})

export type LocationDefaultFieldInput20240614 = z.infer<
  typeof LocationDefaultFieldInput20240614Schema
>

export const NotesDefaultFieldInput20240614Schema = z.object({
  slug: z
    .string()
    .meta({ description: 'only allowed value for type is `notes`', examples: ['notes'] }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=journey`,      the notes field will be prefilled with this value and disabled. In case of Booker atom need to pass 'notes' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{notes: 'bring notebook and paper'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
})

export type NotesDefaultFieldInput20240614 = z.infer<typeof NotesDefaultFieldInput20240614Schema>

export const GuestsDefaultFieldInput20240614Schema = z.object({
  slug: z
    .string()
    .meta({ description: 'only allowed value for type is `guests`', examples: ['guests'] }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=bob@cal.com`,      the guests field will be prefilled with this value and disabled. In case of Booker atom need to pass 'guests' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{guests: ['bob@gmail.com', 'alice@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
})

export type GuestsDefaultFieldInput20240614 = z.infer<typeof GuestsDefaultFieldInput20240614Schema>

export const RescheduleReasonDefaultFieldInput20240614Schema = z.object({
  slug: z
    .string()
    .meta({
      description: 'only allowed value for type is `rescheduleReason`',
      examples: ['rescheduleReason'],
    }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=travel`,      the rescheduleReason field will be prefilled with this value and disabled. In case of Booker atom need to pass 'rescheduleReason' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{rescheduleReason: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
})

export type RescheduleReasonDefaultFieldInput20240614 = z.infer<
  typeof RescheduleReasonDefaultFieldInput20240614Schema
>

export const InputOrganizersDefaultApp20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `organizersDefaultApp`',
      examples: ['organizersDefaultApp'],
    }),
})

export type InputOrganizersDefaultApp20240614 = z.infer<
  typeof InputOrganizersDefaultApp20240614Schema
>

export const EmailSettings20240614Schema = z.object({
  disableEmailsToAttendees: z
    .boolean()
    .meta({
      description:
        'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
    })
    .exactOptional(),
  disableEmailsToHosts: z
    .boolean()
    .meta({
      description:
        'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
    })
    .exactOptional(),
})

export type EmailSettings20240614 = z.infer<typeof EmailSettings20240614Schema>

export const DisableRescheduling20240614Schema = z.object({
  disabled: z
    .boolean()
    .meta({
      description: 'If true, rescheduling is always disabled for this event type.',
      examples: [true],
    })
    .exactOptional(),
  minutesBefore: z
    .number()
    .meta({
      description:
        'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
      examples: [60],
    })
    .exactOptional(),
})

export type DisableRescheduling20240614 = z.infer<typeof DisableRescheduling20240614Schema>

export const DisableCancelling20240614Schema = z.object({
  disabled: z
    .boolean()
    .meta({
      description: 'If true, cancelling is always disabled for this event type.',
      examples: [true],
    })
    .exactOptional(),
})

export type DisableCancelling20240614 = z.infer<typeof DisableCancelling20240614Schema>

export const CalVideoSettingsSchema = z.object({
  disableRecordingForOrganizer: z
    .boolean()
    .default(false)
    .meta({ description: 'If true, the organizer will not be able to record the meeting' })
    .exactOptional(),
  disableRecordingForGuests: z
    .boolean()
    .default(false)
    .meta({ description: 'If true, the guests will not be able to record the meeting' })
    .exactOptional(),
  redirectUrlOnExit: z
    .object({})
    .meta({ description: 'URL to which participants are redirected when they exit the call' })
    .exactOptional(),
  enableAutomaticRecordingForOrganizer: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, enables the automatic recording for the event when organizer joins the call',
    })
    .exactOptional(),
  enableAutomaticTranscription: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, enables the automatic transcription for the event whenever someone joins the call',
    })
    .exactOptional(),
  disableTranscriptionForGuests: z
    .boolean()
    .default(false)
    .meta({
      description: 'If true, the guests will not be able to receive transcription of the meeting',
    })
    .exactOptional(),
  disableTranscriptionForOrganizer: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, the organizer will not be able to receive transcription of the meeting',
    })
    .exactOptional(),
  sendTranscriptionEmails: z
    .boolean()
    .default(true)
    .meta({
      description: 'Send emails with the transcription of the Cal Video after the meeting ends.',
    })
    .exactOptional(),
})

export type CalVideoSettings = z.infer<typeof CalVideoSettingsSchema>

export const CreateEventTypeInput20240614Schema = z.object({
  lengthInMinutes: z.number().meta({ examples: [60] }),
  lengthInMinutesOptions: z
    .array(z.string())
    .meta({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      examples: [[15, 30, 60]],
    })
    .exactOptional(),
  title: z.string().meta({ examples: ['Learn the secrets of masterchief!'] }),
  slug: z.string().meta({ examples: ['learn-the-secrets-of-masterchief'] }),
  description: z
    .string()
    .meta({
      examples: ['Discover the culinary wonders of the Argentina by making the best flan ever!'],
    })
    .exactOptional(),
  bookingFields: z
    .array(
      z.xor([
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
    )
    .meta({
      description:
        'Custom fields that can be added to the booking form when the event is booked by someone. By default booking form has name and email field.',
    })
    .exactOptional(),
  disableGuests: z
    .boolean()
    .meta({ description: "If true, person booking this event can't add guests via their emails." })
    .exactOptional(),
  slotInterval: z
    .number()
    .meta({
      description:
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
    })
    .exactOptional(),
  minimumBookingNotice: z
    .number()
    .meta({ description: 'Minimum number of minutes before the event that a booking can be made.' })
    .exactOptional(),
  beforeEventBuffer: z
    .number()
    .meta({
      description:
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
    })
    .exactOptional(),
  afterEventBuffer: z
    .number()
    .meta({
      description:
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
    })
    .exactOptional(),
  scheduleId: z
    .number()
    .meta({
      description:
        "If you want that this event has different schedule than user's default one you can specify it here.",
    })
    .exactOptional(),
  bookingLimitsCount: z
    .xor([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Limit how many times this event can be booked' })
    .exactOptional(),
  bookerActiveBookingsLimit: z
    .xor([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema])
    .meta({
      description: 'Limit the number of active bookings a booker can make for this event type.',
    })
    .exactOptional(),
  onlyShowFirstAvailableSlot: z
    .boolean()
    .meta({
      description:
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
    })
    .exactOptional(),
  bookingLimitsDuration: z
    .xor([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Limit total amount of time that this event can be booked' })
    .exactOptional(),
  bookingWindow: z
    .xor([
      BusinessDaysWindow20240614Schema,
      CalendarDaysWindow20240614Schema,
      RangeWindow20240614Schema,
      Disabled20240614Schema,
    ])
    .meta({ description: 'Limit how far in the future this event can be booked' })
    .exactOptional(),
  offsetStart: z
    .number()
    .meta({ description: 'Offset timeslots shown to bookers by a specified number of minutes' })
    .exactOptional(),
  bookerLayouts: BookerLayouts20240614Schema.meta({
    description:
      'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
  }).exactOptional(),
  confirmationPolicy: z
    .xor([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema])
    .meta({
      description:
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
    })
    .exactOptional(),
  recurrence: z
    .xor([Recurrence20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Create a recurring event type.' })
    .exactOptional(),
  requiresBookerEmailVerification: z.boolean().exactOptional(),
  hideCalendarNotes: z.boolean().exactOptional(),
  lockTimeZoneToggleOnBookingPage: z.boolean().exactOptional(),
  color: EventTypeColor20240614Schema.exactOptional(),
  seats: z
    .xor([Seats20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Create an event type with multiple seats.' })
    .exactOptional(),
  customName: z
    .string()
    .meta({
      description:
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
      examples: ['{Event type title} between {Organiser} and {Scheduler}'],
    })
    .exactOptional(),
  destinationCalendar: DestinationCalendar20240614Schema.exactOptional(),
  useDestinationCalendarEmail: z.boolean().exactOptional(),
  hideCalendarEventDetails: z.boolean().exactOptional(),
  successRedirectUrl: z
    .string()
    .meta({
      description:
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
      examples: ['https://masterchief.com/argentina/flan/video/9129412'],
    })
    .exactOptional(),
  hideOrganizerEmail: z
    .boolean()
    .meta({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    })
    .exactOptional(),
  calVideoSettings: CalVideoSettingsSchema.meta({
    description:
      "Cal video settings for the event type. Platform customers can't manage this property because currently we have no way of determining if managed user is a host or an attendee.",
  }).exactOptional(),
  hidden: z.boolean().exactOptional(),
  bookingRequiresAuthentication: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    })
    .exactOptional(),
  disableCancelling: DisableCancelling20240614Schema.meta({
    description: 'Settings for disabling cancelling of this event type.',
    examples: [{ disabled: true }],
  }).exactOptional(),
  disableRescheduling: DisableRescheduling20240614Schema.meta({
    description:
      'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
    examples: [{ disabled: false, minutesBefore: 60 }],
  }).exactOptional(),
  interfaceLanguage: z
    .enum([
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
    ])
    .meta({
      description:
        "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
    })
    .exactOptional(),
  allowReschedulingPastBookings: z
    .boolean()
    .default(false)
    .meta({ description: 'Enabling this option allows for past events to be rescheduled.' })
    .exactOptional(),
  allowReschedulingCancelledBookings: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    })
    .exactOptional(),
  showOptimizedSlots: z
    .boolean()
    .default(false)
    .meta({ description: 'Arrange time slots to optimize availability.' })
    .exactOptional(),
  locations: z
    .array(
      z.xor([
        InputAddressLocation20240614Schema,
        InputLinkLocation20240614Schema,
        InputIntegrationLocation20240614Schema,
        InputPhoneLocation20240614Schema,
        InputAttendeeAddressLocation20240614Schema,
        InputAttendeePhoneLocation20240614Schema,
        InputAttendeeDefinedLocation20240614Schema,
      ]),
    )
    .meta({
      description:
        'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
    })
    .exactOptional(),
})

export type CreateEventTypeInput20240614 = z.infer<typeof CreateEventTypeInput20240614Schema>

export const OutputAddressLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `address`', examples: ['address'] }),
  address: z.string().meta({ examples: ['123 Example St, City, Country'] }),
  public: z.boolean(),
})

export type OutputAddressLocation20240614 = z.infer<typeof OutputAddressLocation20240614Schema>

export const OutputLinkLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `link`', examples: ['link'] }),
  link: z.string().meta({ examples: ['https://customvideo.com/join/123456'] }),
  public: z.boolean(),
})

export type OutputLinkLocation20240614 = z.infer<typeof OutputLinkLocation20240614Schema>

export const OutputIntegrationLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'Only allowed value for type is `integration`',
      examples: ['integration'],
    }),
  integration: z
    .enum([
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
    ])
    .meta({ examples: ['cal-video'] }),
  link: z
    .string()
    .meta({ examples: ['https://example.com'] })
    .exactOptional(),
  credentialId: z
    .number()
    .meta({ description: 'Credential ID associated with the integration' })
    .exactOptional(),
})

export type OutputIntegrationLocation20240614 = z.infer<
  typeof OutputIntegrationLocation20240614Schema
>

export const OutputPhoneLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `phone`', examples: ['phone'] }),
  phone: z.string().meta({ examples: ['+37120993151'] }),
  public: z.boolean(),
})

export type OutputPhoneLocation20240614 = z.infer<typeof OutputPhoneLocation20240614Schema>

export const OutputOrganizersDefaultAppLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `organizersDefaultApp`',
      examples: ['organizersDefaultApp'],
    }),
})

export type OutputOrganizersDefaultAppLocation20240614 = z.infer<
  typeof OutputOrganizersDefaultAppLocation20240614Schema
>

export const OutputUnknownLocation20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `unknown`', examples: ['unknown'] }),
  location: z.string(),
})

export type OutputUnknownLocation20240614 = z.infer<typeof OutputUnknownLocation20240614Schema>

export const EmailDefaultFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .default('email')
    .meta({ description: 'only allowed value for type is `email`', examples: ['email'] }),
  label: z.string(),
  required: z
    .object({})
    .meta({
      description:
        'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both. Can only be hidden\n      for organization team event types when also providing attendee phone number booking field.",
    })
    .exactOptional(),
  placeholder: z.string(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  slug: z.string().default('email'),
})

export type EmailDefaultFieldOutput20240614 = z.infer<typeof EmailDefaultFieldOutput20240614Schema>

export const NameDefaultFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .default('name')
    .meta({
      description:
        'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
      examples: ['name'],
    }),
  label: z.string(),
  placeholder: z.string(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
    })
    .exactOptional(),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  slug: z.string().default('name'),
  required: z.boolean(),
})

export type NameDefaultFieldOutput20240614 = z.infer<typeof NameDefaultFieldOutput20240614Schema>

export const LocationDefaultFieldOutput20240614Schema = z.object({
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  slug: z
    .string()
    .default('location')
    .meta({
      description:
        'This booking field is returned only if the event type has more than one location. The purpose of this field is to allow the user to select the location where the event will take place.',
    }),
  type: z.string().default('radioInput'),
  required: z.boolean(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  label: z.string(),
})

export type LocationDefaultFieldOutput20240614 = z.infer<
  typeof LocationDefaultFieldOutput20240614Schema
>

export const RescheduleReasonDefaultFieldOutput20240614Schema = z.object({
  slug: z
    .string()
    .default('rescheduleReason')
    .meta({
      description: 'only allowed value for type is `rescheduleReason`',
      examples: ['rescheduleReason'],
    }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=busy`,      the reschedule reason field will be prefilled with this value and disabled.',
    })
    .exactOptional(),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  type: z.string().default('textarea'),
})

export type RescheduleReasonDefaultFieldOutput20240614 = z.infer<
  typeof RescheduleReasonDefaultFieldOutput20240614Schema
>

export const TitleDefaultFieldOutput20240614Schema = z.object({
  slug: z
    .string()
    .default('title')
    .meta({ description: 'only allowed value for type is `title`', examples: ['title'] }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=masterclass`,      the title field will be prefilled with this value and disabled.',
    })
    .exactOptional(),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  type: z.string().default('text'),
})

export type TitleDefaultFieldOutput20240614 = z.infer<typeof TitleDefaultFieldOutput20240614Schema>

export const NotesDefaultFieldOutput20240614Schema = z.object({
  slug: z
    .string()
    .default('notes')
    .meta({ description: 'only allowed value for type is `notes`', examples: ['notes'] }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=hello`,      the notes field will be prefilled with this value and disabled.',
    })
    .exactOptional(),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  type: z.string().default('textarea'),
})

export type NotesDefaultFieldOutput20240614 = z.infer<typeof NotesDefaultFieldOutput20240614Schema>

export const GuestsDefaultFieldOutput20240614Schema = z.object({
  slug: z
    .string()
    .default('guests')
    .meta({ description: 'only allowed value for type is `guests`', examples: ['guests'] }),
  required: z.boolean().exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  placeholder: z.string().exactOptional(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=lauris@cal.com`,      the guests field will be prefilled with this value and disabled.',
    })
    .exactOptional(),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always true because it's a default field",
      examples: [true],
    }),
  type: z.string().default('multiemail'),
})

export type GuestsDefaultFieldOutput20240614 = z.infer<
  typeof GuestsDefaultFieldOutput20240614Schema
>

export const AddressFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `address`', examples: ['address'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter your address'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., 1234 Main St'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type AddressFieldOutput20240614 = z.infer<typeof AddressFieldOutput20240614Schema>

export const BooleanFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `boolean`', examples: ['boolean'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Agree to terms?'] }),
  required: z.boolean(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type BooleanFieldOutput20240614 = z.infer<typeof BooleanFieldOutput20240614Schema>

export const CheckboxGroupFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `checkbox`', examples: ['checkbox'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Select all that apply'] }),
  required: z.boolean(),
  options: z.array(z.string()).meta({ examples: [['Checkbox 1', 'Checkbox 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type CheckboxGroupFieldOutput20240614 = z.infer<
  typeof CheckboxGroupFieldOutput20240614Schema
>

export const MultiEmailFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `multiemail`', examples: ['multiemail'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter multiple emails'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., example@example.com'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type MultiEmailFieldOutput20240614 = z.infer<typeof MultiEmailFieldOutput20240614Schema>

export const MultiSelectFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `multiselect`',
      examples: ['multiselect'],
    }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please select multiple options'] }),
  required: z.boolean(),
  options: z.array(z.string()).meta({ examples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type MultiSelectFieldOutput20240614 = z.infer<typeof MultiSelectFieldOutput20240614Schema>

export const UrlFieldOutput20240614Schema = z.object({
  type: z.string().meta({ description: 'only allowed value for type is `url`', examples: ['url'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter your text'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., Enter url here'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type UrlFieldOutput20240614 = z.infer<typeof UrlFieldOutput20240614Schema>

export const NumberFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `number`', examples: ['number'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter a number'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., 100'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type NumberFieldOutput20240614 = z.infer<typeof NumberFieldOutput20240614Schema>

export const PhoneFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `phone`', examples: ['phone'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
      examples: ['some-slug'],
    }),
  label: z.string(),
  required: z.boolean(),
  placeholder: z.string(),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type PhoneFieldOutput20240614 = z.infer<typeof PhoneFieldOutput20240614Schema>

export const RadioGroupFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `radio`', examples: ['radio'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Select one option'] }),
  required: z.boolean(),
  options: z.array(z.string()).meta({ examples: [['Radio 1', 'Radio 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type RadioGroupFieldOutput20240614 = z.infer<typeof RadioGroupFieldOutput20240614Schema>

export const SelectFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `select`', examples: ['select'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please select an option'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['Select...'] }),
  options: z.array(z.string()).meta({ examples: [['Option 1', 'Option 2']] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type SelectFieldOutput20240614 = z.infer<typeof SelectFieldOutput20240614Schema>

export const TextAreaFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `textarea`', examples: ['textarea'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter detailed information'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., Detailed description here...'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type TextAreaFieldOutput20240614 = z.infer<typeof TextAreaFieldOutput20240614Schema>

export const TextFieldOutput20240614Schema = z.object({
  type: z
    .string()
    .meta({ description: 'only allowed value for type is `text`', examples: ['text'] }),
  slug: z
    .string()
    .meta({
      description:
        'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
      examples: ['some-slug'],
    }),
  label: z.string().meta({ examples: ['Please enter your text'] }),
  required: z.boolean(),
  placeholder: z.string().meta({ examples: ['e.g., Enter text here'] }),
  disableOnPrefill: z
    .boolean()
    .meta({
      description:
        "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
    }),
  isDefault: z
    .object({})
    .meta({
      description: "This property is always false because it's not default field but custom field",
      examples: [false],
    }),
})

export type TextFieldOutput20240614 = z.infer<typeof TextFieldOutput20240614Schema>

export const BookerActiveBookingsLimitOutput20240614Schema = z.object({
  maximumActiveBookings: z
    .number()
    .meta({
      description: 'The maximum number of active bookings a booker can have for this event type.',
      examples: [3],
    })
    .exactOptional(),
  offerReschedule: z
    .boolean()
    .meta({
      description:
        'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
    })
    .exactOptional(),
})

export type BookerActiveBookingsLimitOutput20240614 = z.infer<
  typeof BookerActiveBookingsLimitOutput20240614Schema
>

export const DisableCancellingOutput20240614Schema = z.object({
  disabled: z
    .boolean()
    .meta({
      description: 'If true, cancelling is always disabled for this event type.',
      examples: [true],
    })
    .exactOptional(),
})

export type DisableCancellingOutput20240614 = z.infer<typeof DisableCancellingOutput20240614Schema>

export const DisableReschedulingOutput20240614Schema = z.object({
  disabled: z
    .boolean()
    .meta({
      description: 'If true, rescheduling is always disabled for this event type.',
      examples: [true],
    })
    .exactOptional(),
  minutesBefore: z
    .number()
    .meta({
      description:
        'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
      examples: [60],
    })
    .exactOptional(),
})

export type DisableReschedulingOutput20240614 = z.infer<
  typeof DisableReschedulingOutput20240614Schema
>

export const EventTypeOutput20240614Schema = z.object({
  id: z.number().meta({ examples: [1] }),
  lengthInMinutes: z.number().meta({ examples: [60] }),
  lengthInMinutesOptions: z
    .array(z.number())
    .meta({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      examples: [[15, 30, 60]],
    })
    .exactOptional(),
  title: z.string().meta({ examples: ['Learn the secrets of masterchief!'] }),
  slug: z.string().meta({ examples: ['learn-the-secrets-of-masterchief'] }),
  description: z
    .string()
    .meta({
      examples: ['Discover the culinary wonders of Argentina by making the best flan ever!'],
    }),
  locations: z.array(
    z.xor([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: z.array(
    z.xor([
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
  disableGuests: z.boolean(),
  slotInterval: z
    .object({})
    .nullable()
    .meta({ examples: [60] })
    .exactOptional(),
  minimumBookingNotice: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  beforeEventBuffer: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  afterEventBuffer: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  recurrence: Recurrence20240614Schema.nullable(),
  metadata: z.object({}),
  price: z.number(),
  currency: z.string(),
  lockTimeZoneToggleOnBookingPage: z.boolean(),
  seatsPerTimeSlot: z.object({}).nullable().exactOptional(),
  forwardParamsSuccessRedirect: z.object({}).nullable(),
  successRedirectUrl: z.object({}).nullable(),
  isInstantEvent: z.boolean(),
  seatsShowAvailabilityCount: z.boolean().nullable().exactOptional(),
  scheduleId: z.number().nullable(),
  bookingLimitsCount: z.object({}).exactOptional(),
  bookerActiveBookingsLimit: BookerActiveBookingsLimitOutput20240614Schema.exactOptional(),
  onlyShowFirstAvailableSlot: z.boolean().exactOptional(),
  bookingLimitsDuration: z.object({}).exactOptional(),
  bookingWindow: z
    .array(
      z.xor([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
      ]),
    )
    .meta({ description: 'Limit how far in the future this event can be booked' })
    .exactOptional(),
  bookerLayouts: BookerLayouts20240614Schema.exactOptional(),
  confirmationPolicy: z.object({}).exactOptional(),
  requiresBookerEmailVerification: z.boolean().exactOptional(),
  hideCalendarNotes: z.boolean().exactOptional(),
  color: EventTypeColor20240614Schema.exactOptional(),
  seats: Seats20240614Schema.exactOptional(),
  offsetStart: z.number().exactOptional(),
  customName: z.string().exactOptional(),
  destinationCalendar: DestinationCalendar20240614Schema.exactOptional(),
  useDestinationCalendarEmail: z.boolean().exactOptional(),
  hideCalendarEventDetails: z.boolean().exactOptional(),
  hideOrganizerEmail: z
    .boolean()
    .meta({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    })
    .exactOptional(),
  calVideoSettings: CalVideoSettingsSchema.meta({
    description: 'Cal video settings for the event type',
  }).exactOptional(),
  hidden: z.boolean(),
  bookingRequiresAuthentication: z
    .boolean()
    .meta({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    }),
  disableCancelling: DisableCancellingOutput20240614Schema.meta({
    description: 'Settings for disabling cancelling of this event type.',
  }).exactOptional(),
  disableRescheduling: DisableReschedulingOutput20240614Schema.meta({
    description:
      'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
  }).exactOptional(),
  interfaceLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Set preferred language for the booking interface.' })
    .exactOptional(),
  allowReschedulingPastBookings: z
    .boolean()
    .meta({ description: 'Enabling this option allows for past events to be rescheduled.' })
    .exactOptional(),
  allowReschedulingCancelledBookings: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    })
    .exactOptional(),
  showOptimizedSlots: z
    .boolean()
    .nullable()
    .meta({ description: 'Arrange time slots to optimize availability.' })
    .exactOptional(),
  ownerId: z.number().meta({ examples: [10] }),
  users: z.array(z.string()),
  bookingUrl: z
    .url()
    .meta({
      description: 'Full URL to the booking page for this event type',
      examples: ['https://cal.com/john-doe/30min'],
    }),
})

export type EventTypeOutput20240614 = z.infer<typeof EventTypeOutput20240614Schema>

export const CreateEventTypeOutput20240614Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: EventTypeOutput20240614Schema,
})

export type CreateEventTypeOutput20240614 = z.infer<typeof CreateEventTypeOutput20240614Schema>

export const EventTypeTeamSchema = z.object({
  id: z.number(),
  slug: z.string(),
  bannerUrl: z.string(),
  name: z.string(),
  logoUrl: z.string(),
  weekStart: z.string(),
  brandColor: z.string(),
  darkBrandColor: z.string(),
  theme: z.string(),
})

export type EventTypeTeam = z.infer<typeof EventTypeTeamSchema>

export const TeamEventTypeOutput20240614Schema = z.object({
  id: z.number().meta({ examples: [1] }),
  lengthInMinutes: z.number().meta({ examples: [60] }),
  lengthInMinutesOptions: z
    .array(z.number())
    .meta({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      examples: [[15, 30, 60]],
    })
    .exactOptional(),
  title: z.string().meta({ examples: ['Learn the secrets of masterchief!'] }),
  slug: z.string().meta({ examples: ['learn-the-secrets-of-masterchief'] }),
  description: z
    .string()
    .meta({
      examples: ['Discover the culinary wonders of Argentina by making the best flan ever!'],
    }),
  locations: z.array(
    z.xor([
      OutputAddressLocation20240614Schema,
      OutputLinkLocation20240614Schema,
      OutputIntegrationLocation20240614Schema,
      OutputPhoneLocation20240614Schema,
      OutputOrganizersDefaultAppLocation20240614Schema,
      OutputUnknownLocation20240614Schema,
    ]),
  ),
  bookingFields: z.array(
    z.xor([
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
  disableGuests: z.boolean(),
  slotInterval: z
    .object({})
    .nullable()
    .meta({ examples: [60] })
    .exactOptional(),
  minimumBookingNotice: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  beforeEventBuffer: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  afterEventBuffer: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  recurrence: Recurrence20240614Schema.nullable(),
  metadata: z.object({}),
  price: z.number(),
  currency: z.string(),
  lockTimeZoneToggleOnBookingPage: z.boolean(),
  seatsPerTimeSlot: z.object({}).nullable().exactOptional(),
  forwardParamsSuccessRedirect: z.object({}).nullable(),
  successRedirectUrl: z.object({}).nullable(),
  isInstantEvent: z.boolean(),
  seatsShowAvailabilityCount: z.boolean().nullable().exactOptional(),
  scheduleId: z.number().nullable(),
  bookingLimitsCount: z.object({}).exactOptional(),
  bookerActiveBookingsLimit: BookerActiveBookingsLimitOutput20240614Schema.exactOptional(),
  onlyShowFirstAvailableSlot: z.boolean().exactOptional(),
  bookingLimitsDuration: z.object({}).exactOptional(),
  bookingWindow: z
    .array(
      z.xor([
        BusinessDaysWindow20240614Schema,
        CalendarDaysWindow20240614Schema,
        RangeWindow20240614Schema,
      ]),
    )
    .meta({ description: 'Limit how far in the future this event can be booked' })
    .exactOptional(),
  bookerLayouts: BookerLayouts20240614Schema.exactOptional(),
  confirmationPolicy: z.object({}).exactOptional(),
  requiresBookerEmailVerification: z.boolean().exactOptional(),
  hideCalendarNotes: z.boolean().exactOptional(),
  color: EventTypeColor20240614Schema.exactOptional(),
  seats: Seats20240614Schema.exactOptional(),
  offsetStart: z.number().exactOptional(),
  customName: z.string().exactOptional(),
  destinationCalendar: DestinationCalendar20240614Schema.exactOptional(),
  useDestinationCalendarEmail: z.boolean().exactOptional(),
  hideCalendarEventDetails: z.boolean().exactOptional(),
  hideOrganizerEmail: z
    .boolean()
    .meta({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    })
    .exactOptional(),
  calVideoSettings: CalVideoSettingsSchema.meta({
    description: 'Cal video settings for the event type',
  }).exactOptional(),
  hidden: z.boolean(),
  bookingRequiresAuthentication: z
    .boolean()
    .meta({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    }),
  disableCancelling: DisableCancellingOutput20240614Schema.meta({
    description: 'Settings for disabling cancelling of this event type.',
  }).exactOptional(),
  disableRescheduling: DisableReschedulingOutput20240614Schema.meta({
    description:
      'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
  }).exactOptional(),
  interfaceLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Set preferred language for the booking interface.' })
    .exactOptional(),
  allowReschedulingPastBookings: z
    .boolean()
    .meta({ description: 'Enabling this option allows for past events to be rescheduled.' })
    .exactOptional(),
  allowReschedulingCancelledBookings: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    })
    .exactOptional(),
  showOptimizedSlots: z
    .boolean()
    .nullable()
    .meta({ description: 'Arrange time slots to optimize availability.' })
    .exactOptional(),
  teamId: z.number(),
  ownerId: z.object({}).nullable().exactOptional(),
  parentEventTypeId: z
    .object({})
    .nullable()
    .meta({
      description:
        'For managed event types, parent event type is the event type that this event type is based on',
    })
    .exactOptional(),
  hosts: z.array(z.string()),
  assignAllTeamMembers: z.boolean().exactOptional(),
  schedulingType: z.enum(['roundRobin', 'collective', 'managed']),
  team: EventTypeTeamSchema,
  emailSettings: EmailSettings20240614Schema.meta({
    description:
      'Email settings for this event type. Only available for organization team event types.',
  }).exactOptional(),
  rescheduleWithSameRoundRobinHost: z
    .boolean()
    .meta({
      description: 'Rescheduled events will be assigned to the same host as initially scheduled.',
    })
    .exactOptional(),
})

export type TeamEventTypeOutput20240614 = z.infer<typeof TeamEventTypeOutput20240614Schema>

export const GetEventTypeOutput20240614Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.xor([EventTypeOutput20240614Schema, TeamEventTypeOutput20240614Schema]),
})

export type GetEventTypeOutput20240614 = z.infer<typeof GetEventTypeOutput20240614Schema>

export const GetEventTypesOutput20240614Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(EventTypeOutput20240614Schema),
})

export type GetEventTypesOutput20240614 = z.infer<typeof GetEventTypesOutput20240614Schema>

export const UpdateEventTypeInput20240614Schema = z.object({
  lengthInMinutes: z
    .number()
    .meta({ examples: [60] })
    .exactOptional(),
  lengthInMinutesOptions: z
    .array(z.string())
    .meta({
      description:
        'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
      examples: [[15, 30, 60]],
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ examples: ['Learn the secrets of masterchief!'] })
    .exactOptional(),
  slug: z
    .string()
    .meta({ examples: ['learn-the-secrets-of-masterchief'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      examples: ['Discover the culinary wonders of the Argentina by making the best flan ever!'],
    })
    .exactOptional(),
  bookingFields: z
    .array(
      z.xor([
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
    )
    .meta({
      description:
        'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
    })
    .exactOptional(),
  disableGuests: z
    .boolean()
    .meta({ description: "If true, person booking this event can't add guests via their emails." })
    .exactOptional(),
  slotInterval: z
    .number()
    .meta({
      description:
        'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
    })
    .exactOptional(),
  minimumBookingNotice: z
    .number()
    .meta({ description: 'Minimum number of minutes before the event that a booking can be made.' })
    .exactOptional(),
  beforeEventBuffer: z
    .number()
    .meta({
      description:
        'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
    })
    .exactOptional(),
  afterEventBuffer: z
    .number()
    .meta({
      description:
        'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
    })
    .exactOptional(),
  scheduleId: z
    .number()
    .meta({
      description:
        "If you want that this event has different schedule than user's default one you can specify it here.",
    })
    .exactOptional(),
  bookingLimitsCount: z
    .xor([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Limit how many times this event can be booked' })
    .exactOptional(),
  bookerActiveBookingsLimit: z
    .xor([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema])
    .meta({
      description: 'Limit the number of active bookings a booker can make for this event type.',
    })
    .exactOptional(),
  onlyShowFirstAvailableSlot: z
    .boolean()
    .meta({
      description:
        'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
    })
    .exactOptional(),
  bookingLimitsDuration: z
    .xor([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Limit total amount of time that this event can be booked' })
    .exactOptional(),
  bookingWindow: z
    .xor([
      BusinessDaysWindow20240614Schema,
      CalendarDaysWindow20240614Schema,
      RangeWindow20240614Schema,
      Disabled20240614Schema,
    ])
    .meta({ description: 'Limit how far in the future this event can be booked' })
    .exactOptional(),
  offsetStart: z
    .number()
    .meta({ description: 'Offset timeslots shown to bookers by a specified number of minutes' })
    .exactOptional(),
  bookerLayouts: BookerLayouts20240614Schema.meta({
    description:
      'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
  }).exactOptional(),
  confirmationPolicy: z
    .xor([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema])
    .meta({
      description:
        'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
    })
    .exactOptional(),
  recurrence: z
    .xor([Recurrence20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Create a recurring event type.' })
    .exactOptional(),
  requiresBookerEmailVerification: z.boolean().exactOptional(),
  hideCalendarNotes: z.boolean().exactOptional(),
  lockTimeZoneToggleOnBookingPage: z.boolean().exactOptional(),
  color: EventTypeColor20240614Schema.exactOptional(),
  seats: z
    .xor([Seats20240614Schema, Disabled20240614Schema])
    .meta({ description: 'Create an event type with multiple seats.' })
    .exactOptional(),
  customName: z
    .string()
    .meta({
      description:
        'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
      examples: ['{Event type title} between {Organiser} and {Scheduler}'],
    })
    .exactOptional(),
  destinationCalendar: DestinationCalendar20240614Schema.exactOptional(),
  useDestinationCalendarEmail: z.boolean().exactOptional(),
  hideCalendarEventDetails: z.boolean().exactOptional(),
  successRedirectUrl: z
    .string()
    .meta({
      description:
        'A valid URL where the booker will redirect to, once the booking is completed successfully',
      examples: ['https://masterchief.com/argentina/flan/video/9129412'],
    })
    .exactOptional(),
  hideOrganizerEmail: z
    .boolean()
    .meta({
      description:
        "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
    })
    .exactOptional(),
  calVideoSettings: CalVideoSettingsSchema.meta({
    description: 'Cal video settings for the event type',
  }).exactOptional(),
  hidden: z.boolean().exactOptional(),
  bookingRequiresAuthentication: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
    })
    .exactOptional(),
  disableCancelling: DisableCancelling20240614Schema.meta({
    description: 'Settings for disabling cancelling of this event type.',
    examples: [{ disabled: true }],
  }).exactOptional(),
  disableRescheduling: DisableRescheduling20240614Schema.meta({
    description:
      'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
    examples: [{ disabled: false, minutesBefore: 60 }],
  }).exactOptional(),
  interfaceLanguage: z
    .enum([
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
    ])
    .meta({
      description:
        "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
    })
    .exactOptional(),
  allowReschedulingPastBookings: z
    .boolean()
    .default(false)
    .meta({ description: 'Enabling this option allows for past events to be rescheduled.' })
    .exactOptional(),
  allowReschedulingCancelledBookings: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
    })
    .exactOptional(),
  showOptimizedSlots: z
    .boolean()
    .default(false)
    .meta({ description: 'Arrange time slots to optimize availability.' })
    .exactOptional(),
  locations: z
    .array(
      z.xor([
        InputAddressLocation20240614Schema,
        InputLinkLocation20240614Schema,
        InputIntegrationLocation20240614Schema,
        InputPhoneLocation20240614Schema,
        InputAttendeeAddressLocation20240614Schema,
        InputAttendeePhoneLocation20240614Schema,
        InputAttendeeDefinedLocation20240614Schema,
      ]),
    )
    .meta({
      description:
        'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
    })
    .exactOptional(),
})

export type UpdateEventTypeInput20240614 = z.infer<typeof UpdateEventTypeInput20240614Schema>

export const UpdateEventTypeOutput20240614Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: EventTypeOutput20240614Schema,
})

export type UpdateEventTypeOutput20240614 = z.infer<typeof UpdateEventTypeOutput20240614Schema>

export const DeleteData20240614Schema = z.object({
  id: z.number().meta({ examples: [1] }),
  lengthInMinutes: z.number().meta({ examples: [60] }),
  title: z.string().meta({ examples: ['Learn the secrets of masterchief!'] }),
  slug: z.string(),
})

export type DeleteData20240614 = z.infer<typeof DeleteData20240614Schema>

export const DeleteEventTypeOutput20240614Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: DeleteData20240614Schema,
})

export type DeleteEventTypeOutput20240614 = z.infer<typeof DeleteEventTypeOutput20240614Schema>

export const SelectedCalendarsInputDtoSchema = z.object({
  integration: z.string(),
  externalId: z.string(),
  credentialId: z.number(),
  delegationCredentialId: z.string().exactOptional(),
})

export type SelectedCalendarsInputDto = z.infer<typeof SelectedCalendarsInputDtoSchema>

export const SelectedCalendarOutputDtoSchema = z.object({
  userId: z.number(),
  integration: z.string(),
  externalId: z.string(),
  credentialId: z.number().nullable(),
})

export type SelectedCalendarOutputDto = z.infer<typeof SelectedCalendarOutputDtoSchema>

export const SelectedCalendarOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: SelectedCalendarOutputDtoSchema,
})

export type SelectedCalendarOutputResponseDto = z.infer<
  typeof SelectedCalendarOutputResponseDtoSchema
>

export const StripConnectOutputDtoSchema = z.object({ authUrl: z.string() })

export type StripConnectOutputDto = z.infer<typeof StripConnectOutputDtoSchema>

export const StripConnectOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: StripConnectOutputDtoSchema,
})

export type StripConnectOutputResponseDto = z.infer<typeof StripConnectOutputResponseDtoSchema>

export const StripCredentialsSaveOutputResponseDtoSchema = z.object({ url: z.string() })

export type StripCredentialsSaveOutputResponseDto = z.infer<
  typeof StripCredentialsSaveOutputResponseDtoSchema
>

export const StripCredentialsCheckOutputResponseDtoSchema = z.object({
  status: z.object({}).meta({ examples: ['success'] }),
})

export type StripCredentialsCheckOutputResponseDto = z.infer<
  typeof StripCredentialsCheckOutputResponseDtoSchema
>

export const ScheduleAvailabilityInput20240611Schema = z.object({
  days: z
    .array(z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']))
    .meta({
      description: 'Array of days when schedule is active.',
      examples: [['Monday', 'Tuesday']],
    }),
  startTime: z
    .string()
    .meta({
      description: 'startTime must be a valid time in format HH:MM e.g. 08:00',
      examples: ['08:00'],
    }),
  endTime: z
    .string()
    .meta({
      description: 'endTime must be a valid time in format HH:MM e.g. 15:00',
      examples: ['15:00'],
    }),
})

export type ScheduleAvailabilityInput20240611 = z.infer<
  typeof ScheduleAvailabilityInput20240611Schema
>

export const ScheduleOverrideInput20240611Schema = z.object({
  date: z.string().meta({ examples: ['2024-05-20'] }),
  startTime: z
    .string()
    .meta({
      description: 'startTime must be a valid time in format HH:MM e.g. 12:00',
      examples: ['12:00'],
    }),
  endTime: z
    .string()
    .meta({
      description: 'endTime must be a valid time in format HH:MM e.g. 13:00',
      examples: ['13:00'],
    }),
})

export type ScheduleOverrideInput20240611 = z.infer<typeof ScheduleOverrideInput20240611Schema>

export const CreateScheduleInput20240611Schema = z.object({
  name: z.string().meta({ examples: ['Catch up hours'] }),
  timeZone: z
    .string()
    .meta({
      description:
        'Timezone is used to calculate available times when an event using the schedule is booked.',
      examples: ['Europe/Rome'],
    }),
  availability: z
    .array(ScheduleAvailabilityInput20240611Schema)
    .meta({
      description:
        'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
      examples: [
        [
          { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
          { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
        ],
      ],
    })
    .exactOptional(),
  isDefault: z
    .boolean()
    .meta({
      description:
        'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone.\n    Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
      examples: [true],
    }),
  overrides: z
    .array(ScheduleOverrideInput20240611Schema)
    .meta({
      description: 'Need to change availability for a specific date? Add an override.',
      examples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]],
    })
    .exactOptional(),
})

export type CreateScheduleInput20240611 = z.infer<typeof CreateScheduleInput20240611Schema>

export const ScheduleOutput20240611Schema = z.object({
  id: z.number().meta({ examples: [254] }),
  ownerId: z.number().meta({ examples: [478] }),
  name: z.string().meta({ examples: ['Catch up hours'] }),
  timeZone: z.string().meta({ examples: ['Europe/Rome'] }),
  availability: z.array(ScheduleAvailabilityInput20240611Schema).meta({
    examples: [
      [
        { days: ['Monday', 'Tuesday'], startTime: '17:00', endTime: '19:00' },
        { days: ['Wednesday', 'Thursday'], startTime: '16:00', endTime: '20:00' },
      ],
    ],
  }),
  isDefault: z.boolean().meta({ examples: [true] }),
  overrides: z
    .array(ScheduleOverrideInput20240611Schema)
    .meta({ examples: [[{ date: '2024-05-20', startTime: '18:00', endTime: '21:00' }]] }),
})

export type ScheduleOutput20240611 = z.infer<typeof ScheduleOutput20240611Schema>

export const CreateScheduleOutput20240611Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ScheduleOutput20240611Schema,
})

export type CreateScheduleOutput20240611 = z.infer<typeof CreateScheduleOutput20240611Schema>

export const GetDefaultScheduleOutput20240611Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ScheduleOutput20240611Schema,
})

export type GetDefaultScheduleOutput20240611 = z.infer<
  typeof GetDefaultScheduleOutput20240611Schema
>

export const GetScheduleOutput20240611Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ScheduleOutput20240611Schema.nullable(),
  error: z.object({}).exactOptional(),
})

export type GetScheduleOutput20240611 = z.infer<typeof GetScheduleOutput20240611Schema>

export const GetSchedulesOutput20240611Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(ScheduleOutput20240611Schema),
  error: z.object({}).exactOptional(),
})

export type GetSchedulesOutput20240611 = z.infer<typeof GetSchedulesOutput20240611Schema>

export const UpdateScheduleInput20240611Schema = z.object({
  name: z
    .string()
    .meta({ examples: ['One-on-one coaching'] })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({ examples: ['Europe/Rome'] })
    .exactOptional(),
  availability: z
    .array(ScheduleAvailabilityInput20240611Schema)
    .meta({ examples: [[{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }]] })
    .exactOptional(),
  isDefault: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  overrides: z
    .array(ScheduleOverrideInput20240611Schema)
    .meta({ examples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]] })
    .exactOptional(),
})

export type UpdateScheduleInput20240611 = z.infer<typeof UpdateScheduleInput20240611Schema>

export const UpdateScheduleOutput20240611Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ScheduleOutput20240611Schema,
  error: z.object({}).exactOptional(),
})

export type UpdateScheduleOutput20240611 = z.infer<typeof UpdateScheduleOutput20240611Schema>

export const DeleteScheduleOutput20240611Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
})

export type DeleteScheduleOutput20240611 = z.infer<typeof DeleteScheduleOutput20240611Schema>

export const CreatePrivateLinkInputSchema = z.object({
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Expiration date for time-based links',
      examples: ['2024-12-31T23:59:59.000Z'],
    })
    .exactOptional(),
  maxUsageCount: z
    .number()
    .min(1)
    .default(1)
    .meta({
      description:
        'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
      examples: [10],
    })
    .exactOptional(),
})

export type CreatePrivateLinkInput = z.infer<typeof CreatePrivateLinkInputSchema>

export const TimeBasedPrivateLinkOutputSchema = z.object({
  linkId: z.string().meta({ description: 'The private link ID', examples: ['abc123def456'] }),
  eventTypeId: z
    .number()
    .meta({ description: 'Event type ID this link belongs to', examples: [123] }),
  isExpired: z
    .boolean()
    .meta({ description: 'Whether the link is currently expired', examples: [false] }),
  bookingUrl: z
    .url()
    .meta({
      description: 'Full booking URL for this private link',
      examples: ['https://cal.com/d/abc123def456/30min'],
    }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Expiration date for this time-based link',
      examples: ['2025-12-31T23:59:59.000Z'],
    }),
})

export type TimeBasedPrivateLinkOutput = z.infer<typeof TimeBasedPrivateLinkOutputSchema>

export const UsageBasedPrivateLinkOutputSchema = z.object({
  linkId: z.string().meta({ description: 'The private link ID', examples: ['abc123def456'] }),
  eventTypeId: z
    .number()
    .meta({ description: 'Event type ID this link belongs to', examples: [123] }),
  isExpired: z
    .boolean()
    .meta({ description: 'Whether the link is currently expired', examples: [false] }),
  bookingUrl: z
    .url()
    .meta({
      description: 'Full booking URL for this private link',
      examples: ['https://cal.com/d/abc123def456/30min'],
    }),
  maxUsageCount: z
    .number()
    .meta({ description: 'Maximum number of times this link can be used', examples: [10] }),
  usageCount: z.number().meta({ description: 'Current usage count for this link', examples: [3] }),
})

export type UsageBasedPrivateLinkOutput = z.infer<typeof UsageBasedPrivateLinkOutputSchema>

export const CreatePrivateLinkOutputSchema = z.object({
  status: z.string().meta({ description: 'Response status', examples: ['success'] }),
  data: z
    .xor([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema])
    .meta({ description: 'Created private link data (either time-based or usage-based)' }),
})

export type CreatePrivateLinkOutput = z.infer<typeof CreatePrivateLinkOutputSchema>

export const GetPrivateLinksOutputSchema = z.object({
  status: z.string().meta({ description: 'Response status', examples: ['success'] }),
  data: z
    .array(z.xor([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema]))
    .meta({
      description: 'Array of private links for the event type (mix of time-based and usage-based)',
    }),
})

export type GetPrivateLinksOutput = z.infer<typeof GetPrivateLinksOutputSchema>

export const UpdatePrivateLinkBodySchema = z.object({
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'New expiration date for time-based links',
      examples: ['2024-12-31T23:59:59.000Z'],
    })
    .exactOptional(),
  maxUsageCount: z
    .number()
    .min(1)
    .meta({ description: 'New maximum number of times the link can be used', examples: [10] })
    .exactOptional(),
})

export type UpdatePrivateLinkBody = z.infer<typeof UpdatePrivateLinkBodySchema>

export const UpdatePrivateLinkOutputSchema = z.object({
  status: z.string().meta({ description: 'Response status', examples: ['success'] }),
  data: z
    .xor([TimeBasedPrivateLinkOutputSchema, UsageBasedPrivateLinkOutputSchema])
    .meta({ description: 'Updated private link data (either time-based or usage-based)' }),
})

export type UpdatePrivateLinkOutput = z.infer<typeof UpdatePrivateLinkOutputSchema>

export const DeletePrivateLinkOutputSchema = z.object({
  status: z.string().meta({ description: 'Response status', examples: ['success'] }),
  data: z
    .object({
      linkId: z
        .string()
        .meta({ examples: ['abc123def456'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Private link deleted successfully'] })
        .exactOptional(),
    })
    .meta({ description: 'Deleted link information' }),
})

export type DeletePrivateLinkOutput = z.infer<typeof DeletePrivateLinkOutputSchema>

export const MeOrgOutputSchema = z.object({ isPlatform: z.boolean(), id: z.number() })

export type MeOrgOutput = z.infer<typeof MeOrgOutputSchema>

export const MeOutputSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  name: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  bio: z.string().nullable(),
  timeFormat: z.number(),
  defaultScheduleId: z.number().nullable(),
  weekStart: z.string(),
  timeZone: z.string(),
  organizationId: z.number().nullable(),
  organization: MeOrgOutputSchema.exactOptional(),
})

export type MeOutput = z.infer<typeof MeOutputSchema>

export const GetMeOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: MeOutputSchema,
})

export type GetMeOutput = z.infer<typeof GetMeOutputSchema>

export const UpdateMeOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: MeOutputSchema,
})

export type UpdateMeOutput = z.infer<typeof UpdateMeOutputSchema>

export const CreateIcsFeedInputDtoSchema = z.object({
  urls: z
    .array(z.string().meta({ examples: ['https://cal.com/ics/feed.ics'] }))
    .meta({
      description: 'An array of ICS URLs',
      examples: [['https://cal.com/ics/feed.ics', 'http://cal.com/ics/feed.ics']],
    }),
  readOnly: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether to allowing writing to the calendar or not', examples: [false] })
    .exactOptional(),
})

export type CreateIcsFeedInputDto = z.infer<typeof CreateIcsFeedInputDtoSchema>

export const CreateIcsFeedOutputSchema = z.object({
  id: z.number().meta({ description: 'The id of the calendar credential', examples: [1234567890] }),
  type: z
    .string()
    .meta({ description: 'The type of the calendar', examples: ['ics-feed_calendar'] }),
  userId: z
    .int()
    .nullable()
    .meta({
      description: 'The user id of the user that created the calendar',
      examples: [1234567890],
    }),
  teamId: z
    .int()
    .nullable()
    .meta({
      description: 'The team id of the user that created the calendar',
      examples: [1234567890],
    }),
  appId: z
    .string()
    .nullable()
    .meta({ description: 'The slug of the calendar', examples: ['ics-feed'] }),
  invalid: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the calendar credentials are valid or not', examples: [false] }),
})

export type CreateIcsFeedOutput = z.infer<typeof CreateIcsFeedOutputSchema>

export const CreateIcsFeedOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: CreateIcsFeedOutputSchema,
})

export type CreateIcsFeedOutputResponseDto = z.infer<typeof CreateIcsFeedOutputResponseDtoSchema>

export const BusyTimesOutputSchema = z.object({
  start: z.iso.datetime({ offset: true }),
  end: z.iso.datetime({ offset: true }),
  source: z.string().nullable().exactOptional(),
})

export type BusyTimesOutput = z.infer<typeof BusyTimesOutputSchema>

export const GetBusyTimesOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(BusyTimesOutputSchema),
})

export type GetBusyTimesOutput = z.infer<typeof GetBusyTimesOutputSchema>

export const IntegrationSchema = z.object({
  appData: z.object({}).nullable().exactOptional(),
  dirName: z.string().exactOptional(),
  __template: z.string().exactOptional(),
  name: z.string(),
  description: z.string(),
  installed: z.boolean().exactOptional(),
  type: z.string(),
  title: z.string().exactOptional(),
  variant: z.string(),
  category: z.string().exactOptional(),
  categories: z.array(z.string()),
  logo: z.string(),
  publisher: z.string(),
  slug: z.string(),
  url: z.string(),
  email: z.string(),
  locationOption: z.object({}).nullable(),
})

export type Integration = z.infer<typeof IntegrationSchema>

export const PrimarySchema = z.object({
  externalId: z.string(),
  integration: z.string().exactOptional(),
  name: z.string().exactOptional(),
  primary: z.boolean().nullable(),
  readOnly: z.boolean(),
  email: z.string().exactOptional(),
  isSelected: z.boolean(),
  credentialId: z.number(),
  delegationCredentialId: z.string().nullable().exactOptional(),
})

export type Primary = z.infer<typeof PrimarySchema>

export const CalendarSchema = z.object({
  externalId: z.string(),
  integration: z.string().exactOptional(),
  name: z.string().exactOptional(),
  primary: z.boolean().nullable().exactOptional(),
  readOnly: z.boolean(),
  email: z.string().exactOptional(),
  isSelected: z.boolean(),
  credentialId: z.number(),
  delegationCredentialId: z.string().nullable().exactOptional(),
})

export type Calendar = z.infer<typeof CalendarSchema>

export const ConnectedCalendarSchema = z.object({
  integration: IntegrationSchema,
  credentialId: z.number(),
  delegationCredentialId: z.string().nullable().exactOptional(),
  primary: PrimarySchema.exactOptional(),
  calendars: z.array(CalendarSchema).exactOptional(),
})

export type ConnectedCalendar = z.infer<typeof ConnectedCalendarSchema>

export const DestinationCalendarSchema = z.object({
  id: z.object({}),
  integration: z.string(),
  externalId: z.string(),
  primaryEmail: z.string().nullable(),
  userId: z.number().nullable(),
  eventTypeId: z.number().nullable(),
  credentialId: z.number().nullable(),
  delegationCredentialId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  primary: z.boolean().exactOptional(),
  readOnly: z.boolean().exactOptional(),
  email: z.string().exactOptional(),
  integrationTitle: z.string().exactOptional(),
})

export type DestinationCalendar = z.infer<typeof DestinationCalendarSchema>

export const ConnectedCalendarsDataSchema = z.object({
  connectedCalendars: z.array(ConnectedCalendarSchema),
  destinationCalendar: DestinationCalendarSchema,
})

export type ConnectedCalendarsData = z.infer<typeof ConnectedCalendarsDataSchema>

export const ConnectedCalendarsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ConnectedCalendarsDataSchema,
})

export type ConnectedCalendarsOutput = z.infer<typeof ConnectedCalendarsOutputSchema>

export const CreateCalendarCredentialsInputSchema = z.object({
  username: z.string(),
  password: z.string(),
})

export type CreateCalendarCredentialsInput = z.infer<typeof CreateCalendarCredentialsInputSchema>

export const DeleteCalendarCredentialsInputBodyDtoSchema = z.object({
  id: z
    .int()
    .meta({
      description:
        'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
      examples: [10],
    }),
})

export type DeleteCalendarCredentialsInputBodyDto = z.infer<
  typeof DeleteCalendarCredentialsInputBodyDtoSchema
>

export const DeletedCalendarCredentialsOutputDtoSchema = z.object({
  id: z.number(),
  type: z.string(),
  userId: z.number().nullable(),
  teamId: z.number().nullable(),
  appId: z.string().nullable(),
  invalid: z.boolean().nullable(),
})

export type DeletedCalendarCredentialsOutputDto = z.infer<
  typeof DeletedCalendarCredentialsOutputDtoSchema
>

export const DeletedCalendarCredentialsOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: DeletedCalendarCredentialsOutputDtoSchema,
})

export type DeletedCalendarCredentialsOutputResponseDto = z.infer<
  typeof DeletedCalendarCredentialsOutputResponseDtoSchema
>

export const BookingInputAddressLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `address` - it refers to address defined by the organizer.',
      examples: ['address'],
    }),
})

export type BookingInputAddressLocation20240813 = z.infer<
  typeof BookingInputAddressLocation20240813Schema
>

export const BookingInputAttendeeAddressLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeeAddress`',
      examples: ['attendeeAddress'],
    }),
  address: z.string().meta({ examples: ['123 Example St, City, Country'] }),
})

export type BookingInputAttendeeAddressLocation20240813 = z.infer<
  typeof BookingInputAttendeeAddressLocation20240813Schema
>

export const BookingInputAttendeeDefinedLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeeDefined`',
      examples: ['attendeeDefined'],
    }),
  location: z.string().meta({ examples: ['321 Example St, City, Country'] }),
})

export type BookingInputAttendeeDefinedLocation20240813 = z.infer<
  typeof BookingInputAttendeeDefinedLocation20240813Schema
>

export const BookingInputAttendeePhoneLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeePhone`',
      examples: ['attendeePhone'],
    }),
  phone: z.string().meta({ examples: ['+37120993151'] }),
})

export type BookingInputAttendeePhoneLocation20240813 = z.infer<
  typeof BookingInputAttendeePhoneLocation20240813Schema
>

export const BookingInputIntegrationLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `integration`',
      examples: ['integration'],
    }),
  integration: z
    .enum([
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
    ])
    .meta({ examples: ['cal-video'] }),
})

export type BookingInputIntegrationLocation20240813 = z.infer<
  typeof BookingInputIntegrationLocation20240813Schema
>

export const BookingInputLinkLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `link` - it refers to link defined by the organizer.',
      examples: ['link'],
    }),
})

export type BookingInputLinkLocation20240813 = z.infer<
  typeof BookingInputLinkLocation20240813Schema
>

export const BookingInputPhoneLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
      examples: ['phone'],
    }),
})

export type BookingInputPhoneLocation20240813 = z.infer<
  typeof BookingInputPhoneLocation20240813Schema
>

export const BookingInputOrganizersDefaultAppLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only available for team event types and the only allowed value for type is `organizersDefaultApp` - it refers to the default app defined by the organizer.',
      examples: ['organizersDefaultApp'],
    }),
})

export type BookingInputOrganizersDefaultAppLocation20240813 = z.infer<
  typeof BookingInputOrganizersDefaultAppLocation20240813Schema
>

export const ValidateBookingLocation20240813Schema = z.object({})

export type ValidateBookingLocation20240813 = z.infer<typeof ValidateBookingLocation20240813Schema>

export const CreateBookingAttendeeSchema = z.object({
  name: z.string().meta({ description: 'The name of the attendee.', examples: ['John Doe'] }),
  timeZone: z
    .string()
    .meta({ description: 'The time zone of the attendee.', examples: ['America/New_York'] }),
  phoneNumber: z
    .string()
    .meta({
      description: 'The phone number of the attendee in international format.',
      examples: ['+919876543210'],
    })
    .exactOptional(),
  language: z
    .enum([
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
    .default('en')
    .meta({
      description: 'The preferred language of the attendee. Used for booking confirmation.',
      examples: ['it'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The email of the attendee.', examples: ['john.doe@example.com'] })
    .exactOptional(),
})

export type CreateBookingAttendee = z.infer<typeof CreateBookingAttendeeSchema>

export const RoutingSchema = z.object({
  responseId: z
    .number()
    .meta({
      description: 'The ID of the routing form response that determined this booking assignment.',
      examples: [123],
    }),
  teamMemberIds: z
    .array(z.number())
    .meta({
      description: 'Array of team member IDs that were routed to handle this booking.',
      examples: [[101, 102]],
    }),
  teamMemberEmail: z
    .string()
    .meta({
      description: 'The email of the team member assigned to handle this booking.',
      examples: ['john.doe@example.com'],
    })
    .exactOptional(),
  skipContactOwner: z
    .boolean()
    .meta({
      description: 'Whether to skip contact owner assignment from CRM integration.',
      examples: [true],
    })
    .exactOptional(),
  crmAppSlug: z
    .string()
    .meta({ description: 'The CRM application slug for integration.', examples: ['salesforce'] })
    .exactOptional(),
  crmOwnerRecordType: z
    .string()
    .meta({
      description: 'The CRM owner record type for contact assignment.',
      examples: ['Account'],
    })
    .exactOptional(),
})

export type Routing = z.infer<typeof RoutingSchema>

export const CreateBookingInput20240813Schema = z.object({
  start: z
    .string()
    .meta({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
  attendee: CreateBookingAttendeeSchema.meta({ description: "The attendee's details." }),
  bookingFieldsResponses: z
    .object({})
    .meta({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      examples: [{ customField: 'customValue' }],
    })
    .exactOptional(),
  eventTypeId: z
    .number()
    .meta({
      description:
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
      examples: [123],
    })
    .exactOptional(),
  eventTypeSlug: z
    .string()
    .meta({
      description:
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
      examples: ['my-event-type'],
    })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
      examples: ['john-doe'],
    })
    .exactOptional(),
  teamSlug: z
    .string()
    .meta({
      description:
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
      examples: ['john-doe'],
    })
    .exactOptional(),
  organizationSlug: z
    .string()
    .meta({
      description:
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
      examples: ['acme-corp'],
    })
    .exactOptional(),
  guests: z
    .array(z.string())
    .meta({
      description: 'An optional list of guest emails attending the event.',
      examples: [['guest1@example.com', 'guest2@example.com']],
    })
    .exactOptional(),
  meetingUrl: z
    .string()
    .meta({
      description:
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      examples: ['https://example.com/meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z
    .xor([
      BookingInputAddressLocation20240813Schema,
      BookingInputAttendeeAddressLocation20240813Schema,
      BookingInputAttendeeDefinedLocation20240813Schema,
      BookingInputAttendeePhoneLocation20240813Schema,
      BookingInputIntegrationLocation20240813Schema,
      BookingInputLinkLocation20240813Schema,
      BookingInputPhoneLocation20240813Schema,
      BookingInputOrganizersDefaultAppLocation20240813Schema,
    ])
    .meta({
      description:
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    })
    .exactOptional(),
  metadata: z
    .object({})
    .meta({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      examples: [{ key: 'value' }],
    })
    .exactOptional(),
  lengthInMinutes: z
    .number()
    .meta({
      description:
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
      examples: [30],
    })
    .exactOptional(),
  routing: RoutingSchema.meta({
    description:
      'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
    examples: [{ responseId: 123, teamMemberIds: [101, 102] }],
  }).exactOptional(),
  emailVerificationCode: z
    .string()
    .meta({
      description:
        'Email verification code required when event type has email verification enabled.',
      examples: ['123456'],
    })
    .exactOptional(),
})

export type CreateBookingInput20240813 = z.infer<typeof CreateBookingInput20240813Schema>

export const CreateRecurringBookingInput20240813Schema = z.object({
  start: z
    .string()
    .meta({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
  attendee: CreateBookingAttendeeSchema.meta({ description: "The attendee's details." }),
  bookingFieldsResponses: z
    .object({})
    .meta({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
      examples: [{ customField: 'customValue' }],
    })
    .exactOptional(),
  eventTypeId: z
    .number()
    .meta({
      description:
        'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
      examples: [123],
    })
    .exactOptional(),
  eventTypeSlug: z
    .string()
    .meta({
      description:
        'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
      examples: ['my-event-type'],
    })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
      examples: ['john-doe'],
    })
    .exactOptional(),
  teamSlug: z
    .string()
    .meta({
      description:
        'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
      examples: ['john-doe'],
    })
    .exactOptional(),
  organizationSlug: z
    .string()
    .meta({
      description:
        'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
      examples: ['acme-corp'],
    })
    .exactOptional(),
  guests: z
    .array(z.string())
    .meta({
      description: 'An optional list of guest emails attending the event.',
      examples: [['guest1@example.com', 'guest2@example.com']],
    })
    .exactOptional(),
  meetingUrl: z
    .string()
    .meta({
      description:
        "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
      examples: ['https://example.com/meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z
    .xor([
      BookingInputAddressLocation20240813Schema,
      BookingInputAttendeeAddressLocation20240813Schema,
      BookingInputAttendeeDefinedLocation20240813Schema,
      BookingInputAttendeePhoneLocation20240813Schema,
      BookingInputIntegrationLocation20240813Schema,
      BookingInputLinkLocation20240813Schema,
      BookingInputPhoneLocation20240813Schema,
      BookingInputOrganizersDefaultAppLocation20240813Schema,
    ])
    .meta({
      description:
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    })
    .exactOptional(),
  metadata: z
    .object({})
    .meta({
      description:
        'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
      examples: [{ key: 'value' }],
    })
    .exactOptional(),
  lengthInMinutes: z
    .number()
    .meta({
      description:
        'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
      examples: [30],
    })
    .exactOptional(),
  routing: RoutingSchema.meta({
    description:
      'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
    examples: [{ responseId: 123, teamMemberIds: [101, 102] }],
  }).exactOptional(),
  emailVerificationCode: z
    .string()
    .meta({
      description:
        'Email verification code required when event type has email verification enabled.',
      examples: ['123456'],
    })
    .exactOptional(),
  recurrenceCount: z
    .number()
    .meta({
      description:
        "The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than\n    event type recurrence count",
      examples: [5],
    })
    .exactOptional(),
})

export type CreateRecurringBookingInput20240813 = z.infer<
  typeof CreateRecurringBookingInput20240813Schema
>

export const BookingHostSchema = z.object({
  id: z.number().meta({ examples: [1] }),
  name: z.string().meta({ examples: ['Jane Doe'] }),
  email: z.string().meta({ examples: ['jane100@example.com'] }),
  displayEmail: z
    .string()
    .meta({ description: 'Clean email for display purposes', examples: ['jane100@example.com'] }),
  username: z.string().meta({ examples: ['jane100'] }),
  timeZone: z.string().meta({ examples: ['America/Los_Angeles'] }),
})

export type BookingHost = z.infer<typeof BookingHostSchema>

export const EventTypeSchema = z.object({
  id: z.number().meta({ examples: [1] }),
  slug: z.string().meta({ examples: ['some-event'] }),
})

export type EventType = z.infer<typeof EventTypeSchema>

export const BookingAttendeeSchema = z.object({
  name: z.string().meta({ examples: ['John Doe'] }),
  email: z.string().meta({ examples: ['john@example.com'] }),
  displayEmail: z
    .string()
    .meta({ description: 'Clean email for display purposes', examples: ['john@example.com'] }),
  timeZone: z.string().meta({ examples: ['America/New_York'] }),
  language: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  absent: z.boolean().meta({ examples: [false] }),
  phoneNumber: z
    .string()
    .meta({ examples: ['+1234567890'] })
    .exactOptional(),
})

export type BookingAttendee = z.infer<typeof BookingAttendeeSchema>

export const BookingOutput20240813Schema = z.object({
  id: z.number().meta({ examples: [123] }),
  uid: z.string().meta({ examples: ['booking_uid_123'] }),
  title: z.string().meta({ examples: ['Consultation'] }),
  description: z
    .string()
    .meta({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  hosts: z.array(BookingHostSchema),
  status: z.enum(['cancelled', 'accepted', 'rejected', 'pending']).meta({ examples: ['accepted'] }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelledByEmail: z
    .string()
    .meta({ examples: ['canceller@example.com'] })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({ examples: ['User rescheduled the event'] })
    .exactOptional(),
  rescheduledByEmail: z
    .string()
    .meta({ examples: ['rescheduler@example.com'] })
    .exactOptional(),
  rescheduledFromUid: z
    .string()
    .meta({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      examples: ['previous_uid_123'],
    })
    .exactOptional(),
  rescheduledToUid: z
    .string()
    .meta({
      description: 'UID of the new booking to which this booking was rescheduled.',
      examples: ['new_uid_456'],
    })
    .exactOptional(),
  start: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  end: z.string().meta({ examples: ['2024-08-13T16:30:00Z'] }),
  duration: z.number().meta({ examples: [60] }),
  eventTypeId: z
    .number()
    .meta({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
  eventType: EventTypeSchema,
  meetingUrl: z
    .string()
    .meta({
      description: "Deprecated - rely on 'location' field instead.",
      examples: ['https://example.com/recurring-meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z.string().meta({ examples: ['https://example.com/meeting'] }),
  absentHost: z.boolean().meta({ examples: [true] }),
  createdAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
  rating: z
    .number()
    .meta({ examples: [4] })
    .exactOptional(),
  icsUid: z
    .string()
    .meta({ description: 'UID of ICS event.', examples: ['ics_uid_123'] })
    .exactOptional(),
  attendees: z.array(BookingAttendeeSchema),
  guests: z
    .array(z.string())
    .meta({ examples: [['guest1@example.com', 'guest2@example.com']] })
    .exactOptional(),
  bookingFieldsResponses: z
    .object({})
    .meta({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
      examples: [{ customField: 'customValue' }],
    }),
})

export type BookingOutput20240813 = z.infer<typeof BookingOutput20240813Schema>

export const RecurringBookingOutput20240813Schema = z.object({
  id: z.number().meta({ examples: [123] }),
  uid: z.string().meta({ examples: ['booking_uid_123'] }),
  title: z.string().meta({ examples: ['Consultation'] }),
  description: z
    .string()
    .meta({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  hosts: z.array(BookingHostSchema),
  status: z.enum(['cancelled', 'accepted', 'rejected', 'pending']).meta({ examples: ['accepted'] }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelledByEmail: z
    .string()
    .meta({ examples: ['canceller@example.com'] })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({ examples: ['User rescheduled the event'] })
    .exactOptional(),
  rescheduledByEmail: z
    .string()
    .meta({ examples: ['rescheduler@example.com'] })
    .exactOptional(),
  rescheduledFromUid: z
    .string()
    .meta({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      examples: ['previous_uid_123'],
    })
    .exactOptional(),
  rescheduledToUid: z
    .string()
    .meta({
      description: 'UID of the new booking to which this booking was rescheduled.',
      examples: ['new_uid_456'],
    })
    .exactOptional(),
  start: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  end: z.string().meta({ examples: ['2024-08-13T16:30:00Z'] }),
  duration: z.number().meta({ examples: [60] }),
  eventTypeId: z
    .number()
    .meta({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
  eventType: EventTypeSchema,
  meetingUrl: z
    .string()
    .meta({
      description: "Deprecated - rely on 'location' field instead.",
      examples: ['https://example.com/recurring-meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z.string().meta({ examples: ['https://example.com/meeting'] }),
  absentHost: z.boolean().meta({ examples: [true] }),
  createdAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
  rating: z
    .number()
    .meta({ examples: [4] })
    .exactOptional(),
  icsUid: z
    .string()
    .meta({ description: 'UID of ICS event.', examples: ['ics_uid_123'] })
    .exactOptional(),
  attendees: z.array(BookingAttendeeSchema),
  guests: z
    .array(z.string())
    .meta({ examples: [['guest1@example.com', 'guest2@example.com']] })
    .exactOptional(),
  bookingFieldsResponses: z
    .object({})
    .meta({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
      examples: [{ customField: 'customValue' }],
    }),
  recurringBookingUid: z.string().meta({ examples: ['recurring_uid_987'] }),
})

export type RecurringBookingOutput20240813 = z.infer<typeof RecurringBookingOutput20240813Schema>

export const SeatedAttendeeSchema = z.object({
  name: z.string().meta({ examples: ['John Doe'] }),
  email: z.string().meta({ examples: ['john@example.com'] }),
  displayEmail: z
    .string()
    .meta({ description: 'Clean email for display purposes', examples: ['john@example.com'] }),
  timeZone: z.string().meta({ examples: ['America/New_York'] }),
  language: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  absent: z.boolean().meta({ examples: [false] }),
  phoneNumber: z
    .string()
    .meta({ examples: ['+1234567890'] })
    .exactOptional(),
  seatUid: z.string().meta({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  bookingFieldsResponses: z
    .object({})
    .meta({
      description:
        'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
      examples: [{ customField: 'customValue' }],
    }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
})

export type SeatedAttendee = z.infer<typeof SeatedAttendeeSchema>

export const CreateSeatedBookingOutput20240813Schema = z.object({
  id: z.number().meta({ examples: [123] }),
  uid: z.string().meta({ examples: ['booking_uid_123'] }),
  title: z.string().meta({ examples: ['Consultation'] }),
  description: z
    .string()
    .meta({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  hosts: z.array(BookingHostSchema),
  status: z.enum(['cancelled', 'accepted', 'rejected', 'pending']).meta({ examples: ['accepted'] }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelledByEmail: z
    .string()
    .meta({ examples: ['canceller@example.com'] })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({ examples: ['User rescheduled the event'] })
    .exactOptional(),
  rescheduledByEmail: z
    .string()
    .meta({ examples: ['rescheduler@example.com'] })
    .exactOptional(),
  rescheduledFromUid: z
    .string()
    .meta({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      examples: ['previous_uid_123'],
    })
    .exactOptional(),
  rescheduledToUid: z
    .string()
    .meta({
      description: 'UID of the new booking to which this booking was rescheduled.',
      examples: ['new_uid_456'],
    })
    .exactOptional(),
  start: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  end: z.string().meta({ examples: ['2024-08-13T16:30:00Z'] }),
  duration: z.number().meta({ examples: [60] }),
  eventTypeId: z
    .number()
    .meta({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
  eventType: EventTypeSchema,
  meetingUrl: z
    .string()
    .meta({
      description: "Deprecated - rely on 'location' field instead.",
      examples: ['https://example.com/recurring-meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z.string().meta({ examples: ['https://example.com/meeting'] }),
  absentHost: z.boolean().meta({ examples: [true] }),
  createdAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
  rating: z
    .number()
    .meta({ examples: [4] })
    .exactOptional(),
  icsUid: z
    .string()
    .meta({ description: 'UID of ICS event.', examples: ['ics_uid_123'] })
    .exactOptional(),
  seatUid: z.string().meta({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  attendees: z.array(SeatedAttendeeSchema),
})

export type CreateSeatedBookingOutput20240813 = z.infer<
  typeof CreateSeatedBookingOutput20240813Schema
>

export const CreateRecurringSeatedBookingOutput20240813Schema = z.object({
  id: z.number().meta({ examples: [123] }),
  uid: z.string().meta({ examples: ['booking_uid_123'] }),
  title: z.string().meta({ examples: ['Consultation'] }),
  description: z
    .string()
    .meta({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  hosts: z.array(BookingHostSchema),
  status: z.enum(['cancelled', 'accepted', 'rejected', 'pending']).meta({ examples: ['accepted'] }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelledByEmail: z
    .string()
    .meta({ examples: ['canceller@example.com'] })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({ examples: ['User rescheduled the event'] })
    .exactOptional(),
  rescheduledByEmail: z
    .string()
    .meta({ examples: ['rescheduler@example.com'] })
    .exactOptional(),
  rescheduledFromUid: z
    .string()
    .meta({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      examples: ['previous_uid_123'],
    })
    .exactOptional(),
  rescheduledToUid: z
    .string()
    .meta({
      description: 'UID of the new booking to which this booking was rescheduled.',
      examples: ['new_uid_456'],
    })
    .exactOptional(),
  start: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  end: z.string().meta({ examples: ['2024-08-13T16:30:00Z'] }),
  duration: z.number().meta({ examples: [60] }),
  eventTypeId: z
    .number()
    .meta({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
  eventType: EventTypeSchema,
  meetingUrl: z
    .string()
    .meta({
      description: "Deprecated - rely on 'location' field instead.",
      examples: ['https://example.com/recurring-meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z.string().meta({ examples: ['https://example.com/meeting'] }),
  absentHost: z.boolean().meta({ examples: [true] }),
  createdAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
  rating: z
    .number()
    .meta({ examples: [4] })
    .exactOptional(),
  icsUid: z
    .string()
    .meta({ description: 'UID of ICS event.', examples: ['ics_uid_123'] })
    .exactOptional(),
  seatUid: z.string().meta({ examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'] }),
  attendees: z.array(SeatedAttendeeSchema),
  recurringBookingUid: z.string().meta({ examples: ['recurring_uid_987'] }),
})

export type CreateRecurringSeatedBookingOutput20240813 = z.infer<
  typeof CreateRecurringSeatedBookingOutput20240813Schema
>

export const CreateBookingOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([
      BookingOutput20240813Schema,
      z.array(RecurringBookingOutput20240813Schema),
      CreateSeatedBookingOutput20240813Schema,
      z.array(CreateRecurringSeatedBookingOutput20240813Schema),
    ])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object or an array of RecurringBookingOutput objects',
    }),
})

export type CreateBookingOutput20240813 = z.infer<typeof CreateBookingOutput20240813Schema>

export const GetSeatedBookingOutput20240813Schema = z.object({
  id: z.number().meta({ examples: [123] }),
  uid: z.string().meta({ examples: ['booking_uid_123'] }),
  title: z.string().meta({ examples: ['Consultation'] }),
  description: z
    .string()
    .meta({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  hosts: z.array(BookingHostSchema),
  status: z.enum(['cancelled', 'accepted', 'rejected', 'pending']).meta({ examples: ['accepted'] }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelledByEmail: z
    .string()
    .meta({ examples: ['canceller@example.com'] })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({ examples: ['User rescheduled the event'] })
    .exactOptional(),
  rescheduledByEmail: z
    .string()
    .meta({ examples: ['rescheduler@example.com'] })
    .exactOptional(),
  rescheduledFromUid: z
    .string()
    .meta({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      examples: ['previous_uid_123'],
    })
    .exactOptional(),
  rescheduledToUid: z
    .string()
    .meta({
      description: 'UID of the new booking to which this booking was rescheduled.',
      examples: ['new_uid_456'],
    })
    .exactOptional(),
  start: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  end: z.string().meta({ examples: ['2024-08-13T16:30:00Z'] }),
  duration: z.number().meta({ examples: [60] }),
  eventTypeId: z
    .number()
    .meta({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
  eventType: EventTypeSchema,
  meetingUrl: z
    .string()
    .meta({
      description: "Deprecated - rely on 'location' field instead.",
      examples: ['https://example.com/recurring-meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z.string().meta({ examples: ['https://example.com/meeting'] }),
  absentHost: z.boolean().meta({ examples: [true] }),
  createdAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
  rating: z
    .number()
    .meta({ examples: [4] })
    .exactOptional(),
  icsUid: z
    .string()
    .meta({ description: 'UID of ICS event.', examples: ['ics_uid_123'] })
    .exactOptional(),
  attendees: z.array(SeatedAttendeeSchema),
})

export type GetSeatedBookingOutput20240813 = z.infer<typeof GetSeatedBookingOutput20240813Schema>

export const GetRecurringSeatedBookingOutput20240813Schema = z.object({
  id: z.number().meta({ examples: [123] }),
  uid: z.string().meta({ examples: ['booking_uid_123'] }),
  title: z.string().meta({ examples: ['Consultation'] }),
  description: z
    .string()
    .meta({ examples: ['Learn how to integrate scheduling into marketplace.'] }),
  hosts: z.array(BookingHostSchema),
  status: z.enum(['cancelled', 'accepted', 'rejected', 'pending']).meta({ examples: ['accepted'] }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelledByEmail: z
    .string()
    .meta({ examples: ['canceller@example.com'] })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({ examples: ['User rescheduled the event'] })
    .exactOptional(),
  rescheduledByEmail: z
    .string()
    .meta({ examples: ['rescheduler@example.com'] })
    .exactOptional(),
  rescheduledFromUid: z
    .string()
    .meta({
      description: 'UID of the previous booking from which this booking was rescheduled.',
      examples: ['previous_uid_123'],
    })
    .exactOptional(),
  rescheduledToUid: z
    .string()
    .meta({
      description: 'UID of the new booking to which this booking was rescheduled.',
      examples: ['new_uid_456'],
    })
    .exactOptional(),
  start: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  end: z.string().meta({ examples: ['2024-08-13T16:30:00Z'] }),
  duration: z.number().meta({ examples: [60] }),
  eventTypeId: z
    .number()
    .meta({
      description: "Deprecated - rely on 'eventType' object containing the id instead.",
      examples: [50],
      deprecated: true,
    }),
  eventType: EventTypeSchema,
  meetingUrl: z
    .string()
    .meta({
      description: "Deprecated - rely on 'location' field instead.",
      examples: ['https://example.com/recurring-meeting'],
      deprecated: true,
    })
    .exactOptional(),
  location: z.string().meta({ examples: ['https://example.com/meeting'] }),
  absentHost: z.boolean().meta({ examples: [true] }),
  createdAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  updatedAt: z.string().meta({ examples: ['2024-08-13T15:30:00Z'] }),
  metadata: z
    .object({})
    .meta({ examples: [{ key: 'value' }] })
    .exactOptional(),
  rating: z
    .number()
    .meta({ examples: [4] })
    .exactOptional(),
  icsUid: z
    .string()
    .meta({ description: 'UID of ICS event.', examples: ['ics_uid_123'] })
    .exactOptional(),
  attendees: z.array(SeatedAttendeeSchema),
  recurringBookingUid: z.string().meta({ examples: ['recurring_uid_987'] }),
})

export type GetRecurringSeatedBookingOutput20240813 = z.infer<
  typeof GetRecurringSeatedBookingOutput20240813Schema
>

export const GetBookingOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      z.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      z.array(GetRecurringSeatedBookingOutput20240813Schema),
    ])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    }),
  error: z.object({}).exactOptional(),
})

export type GetBookingOutput20240813 = z.infer<typeof GetBookingOutput20240813Schema>

export const RecordingItemSchema = z.object({
  id: z.string().meta({ examples: ['1234567890'] }),
  roomName: z.string().meta({ examples: ['daily-video-room-123'] }),
  startTs: z.number().meta({ examples: [1678901234] }),
  status: z.string().meta({ examples: ['completed'] }),
  maxParticipants: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  duration: z.number().meta({ examples: [3600] }),
  shareToken: z.string().meta({ examples: ['share-token-123'] }),
  downloadLink: z
    .string()
    .nullable()
    .meta({ examples: ['https://cal-video-recordings.s3.us-east-2.amazonaws.com/meetco/123s'] })
    .exactOptional(),
  error: z
    .string()
    .nullable()
    .meta({ examples: ['Error message'] })
    .exactOptional(),
})

export type RecordingItem = z.infer<typeof RecordingItemSchema>

export const GetBookingRecordingsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  error: z.object({}).exactOptional(),
  data: z.array(RecordingItemSchema),
})

export type GetBookingRecordingsOutput = z.infer<typeof GetBookingRecordingsOutputSchema>

export const GetBookingTranscriptsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .array(z.string())
    .meta({ examples: [['https://transcript1.com', 'https://transcript2.com']] }),
  error: z.object({}).exactOptional(),
})

export type GetBookingTranscriptsOutput = z.infer<typeof GetBookingTranscriptsOutputSchema>

export const PaginationMetaDtoSchema = z.object({
  totalItems: z
    .number()
    .min(0)
    .meta({
      description:
        'The total number of items available across all pages, matching the query criteria.',
      examples: [123],
    }),
  remainingItems: z
    .number()
    .min(0)
    .meta({
      description:
        'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
      examples: [103],
    }),
  returnedItems: z
    .number()
    .meta({ description: 'The number of items returned in the current page.', examples: [10] }),
  itemsPerPage: z
    .number()
    .min(1)
    .meta({ description: 'The maximum number of items requested per page.', examples: [10] }),
  currentPage: z
    .number()
    .min(1)
    .meta({ description: 'The current page number being returned.', examples: [2] }),
  totalPages: z
    .number()
    .min(0)
    .meta({ description: 'The total number of pages available.', examples: [13] }),
  hasNextPage: z
    .boolean()
    .meta({
      description: 'Indicates if there is a subsequent page available after the current one.',
      examples: [true],
    }),
  hasPreviousPage: z
    .boolean()
    .meta({
      description: 'Indicates if there is a preceding page available before the current one.',
      examples: [true],
    }),
})

export type PaginationMetaDto = z.infer<typeof PaginationMetaDtoSchema>

export const GetBookingsOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .array(
      z.xor([
        BookingOutput20240813Schema,
        RecurringBookingOutput20240813Schema,
        GetSeatedBookingOutput20240813Schema,
        GetRecurringSeatedBookingOutput20240813Schema,
      ]),
    )
    .meta({
      description:
        'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
    }),
  pagination: PaginationMetaDtoSchema,
  error: z.object({}).exactOptional(),
})

export type GetBookingsOutput20240813 = z.infer<typeof GetBookingsOutput20240813Schema>

export const RescheduleBookingInput20240813Schema = z.object({
  start: z
    .string()
    .meta({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
  rescheduledBy: z
    .string()
    .meta({
      description:
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
    })
    .exactOptional(),
  reschedulingReason: z
    .string()
    .meta({
      description: 'Reason for rescheduling the booking',
      examples: ['User requested reschedule'],
    })
    .exactOptional(),
  emailVerificationCode: z
    .string()
    .meta({
      description:
        'Email verification code required when event type has email verification enabled.',
      examples: ['123456'],
    })
    .exactOptional(),
})

export type RescheduleBookingInput20240813 = z.infer<typeof RescheduleBookingInput20240813Schema>

export const RescheduleSeatedBookingInput20240813Schema = z.object({
  start: z
    .string()
    .meta({
      description: 'The start time of the booking in ISO 8601 format in UTC timezone.',
      examples: ['2024-08-13T09:00:00Z'],
    }),
  rescheduledBy: z
    .string()
    .meta({
      description:
        'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
    })
    .exactOptional(),
  seatUid: z
    .string()
    .meta({
      description: 'Uid of the specific seat within booking.',
      examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'],
    }),
  emailVerificationCode: z
    .string()
    .meta({
      description:
        'Email verification code required when event type has email verification enabled.',
      examples: ['123456'],
    })
    .exactOptional(),
})

export type RescheduleSeatedBookingInput20240813 = z.infer<
  typeof RescheduleSeatedBookingInput20240813Schema
>

export const RescheduleBookingOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      CreateSeatedBookingOutput20240813Schema,
      CreateRecurringSeatedBookingOutput20240813Schema,
    ])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    }),
})

export type RescheduleBookingOutput20240813 = z.infer<typeof RescheduleBookingOutput20240813Schema>

export const CancelBookingInput20240813Schema = z.object({
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
  cancelSubsequentBookings: z
    .boolean()
    .meta({
      description:
        'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
    })
    .exactOptional(),
})

export type CancelBookingInput20240813 = z.infer<typeof CancelBookingInput20240813Schema>

export const CancelSeatedBookingInput20240813Schema = z.object({
  seatUid: z
    .string()
    .meta({
      description: 'Uid of the specific seat within booking.',
      examples: ['3be561a9-31f1-4b8e-aefc-9d9a085f0dd1'],
    }),
  cancellationReason: z
    .string()
    .meta({ examples: ['User requested cancellation'] })
    .exactOptional(),
})

export type CancelSeatedBookingInput20240813 = z.infer<
  typeof CancelSeatedBookingInput20240813Schema
>

export const CancelBookingOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      z.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      z.array(GetRecurringSeatedBookingOutput20240813Schema),
    ])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    }),
})

export type CancelBookingOutput20240813 = z.infer<typeof CancelBookingOutput20240813Schema>

export const MarkAbsentAttendeeSchema = z.object({ email: z.string(), absent: z.boolean() })

export type MarkAbsentAttendee = z.infer<typeof MarkAbsentAttendeeSchema>

export const MarkAbsentBookingInput20240813Schema = z.object({
  host: z
    .boolean()
    .meta({ description: 'Whether the host was absent', examples: [false] })
    .exactOptional(),
  attendees: z.array(MarkAbsentAttendeeSchema).exactOptional(),
})

export type MarkAbsentBookingInput20240813 = z.infer<typeof MarkAbsentBookingInput20240813Schema>

export const MarkAbsentBookingOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([BookingOutput20240813Schema, RecurringBookingOutput20240813Schema])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    }),
})

export type MarkAbsentBookingOutput20240813 = z.infer<typeof MarkAbsentBookingOutput20240813Schema>

export const ReassignedToDtoSchema = z.object({
  id: z.number().meta({ examples: [123] }),
  name: z.string().meta({ examples: ['John Doe'] }),
  email: z.string().meta({ examples: ['john.doe@example.com'] }),
  displayEmail: z
    .string()
    .meta({ description: 'Clean email for display purposes', examples: ['john.doe@example.com'] }),
})

export type ReassignedToDto = z.infer<typeof ReassignedToDtoSchema>

type ReassignBookingOutput20240813Type = {
  status: 'success' | 'error'
  data: ReassignBookingOutput20240813Type
}

export const ReassignBookingOutput20240813Schema: z.ZodType<ReassignBookingOutput20240813Type> =
  z.object({
    status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
    data: z
      .xor([z.lazy(() => ReassignBookingOutput20240813Schema)])
      .meta({
        description:
          'Booking data, which can be either a ReassignAutoBookingOutput object or a ReassignManualBookingOutput object',
      }),
  })

export type ReassignBookingOutput20240813 = z.infer<typeof ReassignBookingOutput20240813Schema>

export const ReassignToUserBookingInput20240813Schema = z.object({
  reason: z
    .string()
    .meta({
      description: 'Reason for reassigning the booking',
      examples: ['Host has to take another call'],
    })
    .exactOptional(),
})

export type ReassignToUserBookingInput20240813 = z.infer<
  typeof ReassignToUserBookingInput20240813Schema
>

export const DeclineBookingInput20240813Schema = z.object({
  reason: z
    .string()
    .meta({
      description: 'Reason for declining a booking that requires a confirmation',
      examples: ['Host has to take another call'],
    })
    .exactOptional(),
})

export type DeclineBookingInput20240813 = z.infer<typeof DeclineBookingInput20240813Schema>

export const CalendarLinkSchema = z.object({
  label: z.string().meta({ description: 'The label of the calendar link' }),
  link: z.string().meta({ description: 'The link to the calendar' }),
})

export type CalendarLink = z.infer<typeof CalendarLinkSchema>

export const CalendarLinksOutput20240813Schema = z.object({
  status: z
    .object({})
    .meta({
      description: "The status of the request, always 'success' for successful responses",
      examples: ['success'],
    }),
  data: z.array(CalendarLinkSchema).meta({ description: 'Calendar links for the booking' }),
})

export type CalendarLinksOutput20240813 = z.infer<typeof CalendarLinksOutput20240813Schema>

export const BookingReferenceSchema = z.object({
  type: z.string().meta({ description: 'The type of the booking reference' }),
  eventUid: z.string().meta({ description: 'The event uid of the booking' }),
  destinationCalendarId: z
    .string()
    .nullable()
    .meta({ description: 'The id of the calendar the event is created in' }),
  id: z.number().meta({ description: 'The id of the booking reference' }),
})

export type BookingReference = z.infer<typeof BookingReferenceSchema>

export const BookingReferencesOutput20240813Schema = z.object({
  status: z
    .object({})
    .meta({
      description: "The status of the request, always 'success' for successful responses",
      examples: ['success'],
    }),
  data: z.array(BookingReferenceSchema).meta({ description: 'Booking References' }),
})

export type BookingReferencesOutput20240813 = z.infer<typeof BookingReferencesOutput20240813Schema>

export const CalMeetingParticipantSchema = z.object({
  userId: z
    .string()
    .nullable()
    .meta({ examples: ['user123'] }),
  userName: z
    .string()
    .nullable()
    .meta({ examples: ['John Doe'] }),
  joinTime: z.number().meta({ examples: [1678901234] }),
  duration: z.number().meta({ examples: [3600] }),
})

export type CalMeetingParticipant = z.infer<typeof CalMeetingParticipantSchema>

export const CalMeetingSessionSchema = z.object({
  id: z.string().meta({ examples: ['session123'] }),
  room: z.string().meta({ examples: ['daily-video-room-123'] }),
  startTime: z.number().meta({ examples: [1678901234] }),
  duration: z.number().meta({ examples: [3600] }),
  ongoing: z.boolean().meta({ examples: [false] }),
  maxParticipants: z.number().meta({ examples: [10] }),
  participants: z.array(CalMeetingParticipantSchema),
})

export type CalMeetingSession = z.infer<typeof CalMeetingSessionSchema>

export const GetBookingVideoSessionsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(CalMeetingSessionSchema),
  error: z.object({}).exactOptional(),
})

export type GetBookingVideoSessionsOutput = z.infer<typeof GetBookingVideoSessionsOutputSchema>

export const BookingAttendeeWithId20240813Schema = z.object({
  name: z.string().meta({ examples: ['John Doe'] }),
  email: z.string().meta({ examples: ['john@example.com'] }),
  displayEmail: z
    .string()
    .meta({ description: 'Clean email for display purposes', examples: ['john@example.com'] }),
  timeZone: z.string().meta({ examples: ['America/New_York'] }),
  language: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  absent: z.boolean().meta({ examples: [false] }),
  phoneNumber: z
    .string()
    .meta({ examples: ['+1234567890'] })
    .exactOptional(),
  id: z.number().meta({ examples: [251] }),
})

export type BookingAttendeeWithId20240813 = z.infer<typeof BookingAttendeeWithId20240813Schema>

export const GetBookingAttendeesOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(BookingAttendeeWithId20240813Schema),
})

export type GetBookingAttendeesOutput20240813 = z.infer<
  typeof GetBookingAttendeesOutput20240813Schema
>

export const GetBookingAttendeeOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: BookingAttendeeWithId20240813Schema,
})

export type GetBookingAttendeeOutput20240813 = z.infer<
  typeof GetBookingAttendeeOutput20240813Schema
>

export const AddAttendeeInput20240813Schema = z.object({
  name: z.string().meta({ description: 'The name of the attendee.', examples: ['John Doe'] }),
  timeZone: z
    .string()
    .meta({ description: 'The time zone of the attendee.', examples: ['America/New_York'] }),
  phoneNumber: z
    .string()
    .meta({
      description: 'The phone number of the attendee in international format.',
      examples: ['+919876543210'],
    })
    .exactOptional(),
  language: z
    .enum([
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
    .default('en')
    .meta({
      description: 'The preferred language of the attendee. Used for booking confirmation.',
      examples: ['it'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The email of the attendee.', examples: ['john.doe@example.com'] }),
})

export type AddAttendeeInput20240813 = z.infer<typeof AddAttendeeInput20240813Schema>

export const BookingAttendeeOutput20240813Schema = z.object({
  name: z.string().meta({ examples: ['John Doe'] }),
  email: z.string().meta({ examples: ['john@example.com'] }),
  displayEmail: z
    .string()
    .meta({ description: 'Clean email for display purposes', examples: ['john@example.com'] }),
  timeZone: z.string().meta({ examples: ['America/New_York'] }),
  language: z
    .enum([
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
    .meta({ examples: ['en'] })
    .exactOptional(),
  absent: z.boolean().meta({ examples: [false] }),
  phoneNumber: z
    .string()
    .meta({ examples: ['+1234567890'] })
    .exactOptional(),
  id: z.number().meta({ examples: [251] }),
  bookingId: z.number().meta({ examples: [313] }),
})

export type BookingAttendeeOutput20240813 = z.infer<typeof BookingAttendeeOutput20240813Schema>

export const AddAttendeeOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: BookingAttendeeOutput20240813Schema,
})

export type AddAttendeeOutput20240813 = z.infer<typeof AddAttendeeOutput20240813Schema>

export const RemovedAttendeeOutput20240813Schema = z.object({
  id: z.number().meta({ description: 'The ID of the attendee.', examples: [123] }),
  bookingId: z.number().meta({ description: 'The ID of the booking.', examples: [456] }),
  name: z.string().meta({ description: 'The name of the attendee.', examples: ['John Doe'] }),
  email: z
    .string()
    .meta({ description: 'The email of the attendee.', examples: ['john.doe@example.com'] }),
  timeZone: z
    .string()
    .meta({ description: 'The time zone of the attendee.', examples: ['America/New_York'] }),
})

export type RemovedAttendeeOutput20240813 = z.infer<typeof RemovedAttendeeOutput20240813Schema>

export const RemoveAttendeeOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: RemovedAttendeeOutput20240813Schema,
})

export type RemoveAttendeeOutput20240813 = z.infer<typeof RemoveAttendeeOutput20240813Schema>

export const GuestSchema = z.object({
  email: z
    .string()
    .meta({ description: 'The email of the guest.', examples: ['john.doe@example.com'] }),
  name: z
    .string()
    .meta({ description: 'The name of the guest.', examples: ['John Doe'] })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({ description: 'The time zone of the guest.', examples: ['America/New_York'] })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description: 'The phone number of the guest in international format.',
      examples: ['+919876543210'],
    })
    .exactOptional(),
  language: z
    .enum([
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
    .default('en')
    .meta({
      description: 'The preferred language of the guest. Used for booking confirmation.',
      examples: ['it'],
    })
    .exactOptional(),
})

export type Guest = z.infer<typeof GuestSchema>

export const AddGuestsInput20240813Schema = z.object({
  guests: z.array(GuestSchema).meta({
    description: 'Array of guests to add to the booking. Maximum 10 guests per request.',
    examples: [
      [
        { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
        { email: 'jane.smith@example.com', name: 'Jane Smith' },
      ],
    ],
  }),
})

export type AddGuestsInput20240813 = z.infer<typeof AddGuestsInput20240813Schema>

export const AddGuestsOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      z.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      z.array(GetRecurringSeatedBookingOutput20240813Schema),
    ])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    }),
})

export type AddGuestsOutput20240813 = z.infer<typeof AddGuestsOutput20240813Schema>

export const UpdateInputAddressLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `address` - it refers to address defined by the organizer.',
      examples: ['address'],
    }),
  address: z.string().meta({ examples: ['123 Example St, City, Country'] }),
})

export type UpdateInputAddressLocation20240813 = z.infer<
  typeof UpdateInputAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeAddressLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeeAddress`',
      examples: ['attendeeAddress'],
    }),
  address: z.string().meta({ examples: ['123 Example St, City, Country'] }),
})

export type UpdateBookingInputAttendeeAddressLocation20240813 = z.infer<
  typeof UpdateBookingInputAttendeeAddressLocation20240813Schema
>

export const UpdateBookingInputAttendeeDefinedLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeeDefined`',
      examples: ['attendeeDefined'],
    }),
  location: z.string().meta({ examples: ['321 Example St, City, Country'] }),
})

export type UpdateBookingInputAttendeeDefinedLocation20240813 = z.infer<
  typeof UpdateBookingInputAttendeeDefinedLocation20240813Schema
>

export const UpdateBookingInputAttendeePhoneLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `attendeePhone`',
      examples: ['attendeePhone'],
    }),
  phone: z.string().meta({ examples: ['+37120993151'] }),
})

export type UpdateBookingInputAttendeePhoneLocation20240813 = z.infer<
  typeof UpdateBookingInputAttendeePhoneLocation20240813Schema
>

export const UpdateBookingInputLinkLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `link` - it refers to link defined by the organizer.',
      examples: ['link'],
    }),
  link: z.string().meta({ examples: ['https://meet.google.com/txi-fein-xyz'] }),
})

export type UpdateBookingInputLinkLocation20240813 = z.infer<
  typeof UpdateBookingInputLinkLocation20240813Schema
>

export const UpdateBookingInputPhoneLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description:
        'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
      examples: ['phone'],
    }),
  phone: z.string().meta({ examples: ['+37120993151'] }),
})

export type UpdateBookingInputPhoneLocation20240813 = z.infer<
  typeof UpdateBookingInputPhoneLocation20240813Schema
>

export const UpdateBookingInputIntegrationLocation20240813Schema = z.object({
  type: z
    .string()
    .meta({
      description: 'only allowed value for type is `integration`',
      examples: ['integration'],
    }),
  integration: z
    .enum([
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
    ])
    .meta({ examples: ['cal-video'] }),
})

export type UpdateBookingInputIntegrationLocation20240813 = z.infer<
  typeof UpdateBookingInputIntegrationLocation20240813Schema
>

export const UpdateBookingLocationInput20240813Schema = z.object({
  location: z
    .xor([
      UpdateInputAddressLocation20240813Schema,
      UpdateBookingInputAttendeeAddressLocation20240813Schema,
      UpdateBookingInputAttendeeDefinedLocation20240813Schema,
      UpdateBookingInputAttendeePhoneLocation20240813Schema,
      UpdateBookingInputLinkLocation20240813Schema,
      UpdateBookingInputPhoneLocation20240813Schema,
      UpdateBookingInputIntegrationLocation20240813Schema,
    ])
    .meta({
      description:
        'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    })
    .exactOptional(),
})

export type UpdateBookingLocationInput20240813 = z.infer<
  typeof UpdateBookingLocationInput20240813Schema
>

export const UpdateBookingLocationOutput20240813Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z
    .xor([
      BookingOutput20240813Schema,
      RecurringBookingOutput20240813Schema,
      z.array(RecurringBookingOutput20240813Schema),
      GetSeatedBookingOutput20240813Schema,
      GetRecurringSeatedBookingOutput20240813Schema,
      z.array(GetRecurringSeatedBookingOutput20240813Schema),
    ])
    .meta({
      description:
        'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    }),
})

export type UpdateBookingLocationOutput20240813 = z.infer<
  typeof UpdateBookingLocationOutput20240813Schema
>

export const ReserveSlotInput20240904Schema = z.object({
  eventTypeId: z
    .number()
    .meta({
      description: 'The ID of the event type for which slot should be reserved.',
      examples: [1],
    }),
  slotStart: z
    .string()
    .meta({
      description: 'ISO 8601 datestring in UTC timezone representing available slot.',
      examples: ['2024-09-04T09:00:00Z'],
    }),
  slotDuration: z
    .number()
    .meta({
      description:
        "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
      examples: ['30'],
    })
    .exactOptional(),
  reservationDuration: z
    .number()
    .meta({
      description:
        'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
      examples: [5],
    })
    .exactOptional(),
})

export type ReserveSlotInput20240904 = z.infer<typeof ReserveSlotInput20240904Schema>

export const ReserveSlotOutput20240904Schema = z.object({
  eventTypeId: z
    .number()
    .meta({ description: 'The ID of the event type for which slot was reserved.', examples: [1] }),
  slotStart: z
    .string()
    .meta({
      description: 'ISO 8601 datestring in UTC timezone representing available slot.',
      examples: ['2024-09-04T09:00:00Z'],
    }),
  slotEnd: z
    .string()
    .meta({
      description: 'ISO 8601 datestring in UTC timezone representing slot end.',
      examples: ['2024-09-04T10:00:00Z'],
    }),
  slotDuration: z
    .number()
    .meta({
      description:
        "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
      examples: ['30'],
    }),
  reservationUid: z
    .string()
    .meta({
      description:
        'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
      examples: ['e84be5a3-4696-49e3-acc7-b2f3999c3b94'],
    }),
  reservationDuration: z
    .number()
    .meta({
      description:
        'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
      examples: [5],
    }),
  reservationUntil: z
    .string()
    .meta({
      description:
        'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
      examples: ['2023-09-04T10:00:00Z'],
    }),
})

export type ReserveSlotOutput20240904 = z.infer<typeof ReserveSlotOutput20240904Schema>

export const ReserveSlotOutputResponse20240904Schema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ReserveSlotOutput20240904Schema,
})

export type ReserveSlotOutputResponse20240904 = z.infer<
  typeof ReserveSlotOutputResponse20240904Schema
>

type GetReservedSlotOutput20240904Type = {
  status: 'success' | 'error'
  data: GetReservedSlotOutput20240904Type
}

export const GetReservedSlotOutput20240904Schema: z.ZodType<GetReservedSlotOutput20240904Type> =
  z.object({
    status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
    data: z.lazy(() => GetReservedSlotOutput20240904Schema).nullable(),
  })

export type GetReservedSlotOutput20240904 = z.infer<typeof GetReservedSlotOutput20240904Schema>

export const CreateWebhookInputDtoSchema = z.object({
  payloadTemplate: z
    .string()
    .meta({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    })
    .exactOptional(),
  active: z.boolean(),
  subscriberUrl: z.string(),
  triggers: z
    .array(
      z.enum([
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
    )
    .meta({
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
  secret: z.string().exactOptional(),
  version: z
    .literal('2021-10-20')
    .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
    .exactOptional(),
})

export type CreateWebhookInputDto = z.infer<typeof CreateWebhookInputDtoSchema>

export const UserWebhookOutputDtoSchema = z.object({
  payloadTemplate: z
    .string()
    .meta({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  triggers: z.array(
    z.enum([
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
  userId: z.number(),
  id: z.number(),
  subscriberUrl: z.string(),
  active: z.boolean(),
  secret: z.string().exactOptional(),
})

export type UserWebhookOutputDto = z.infer<typeof UserWebhookOutputDtoSchema>

export const UserWebhookOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: UserWebhookOutputDtoSchema,
})

export type UserWebhookOutputResponseDto = z.infer<typeof UserWebhookOutputResponseDtoSchema>

export const UpdateWebhookInputDtoSchema = z.object({
  payloadTemplate: z
    .string()
    .meta({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    })
    .exactOptional(),
  active: z.boolean().exactOptional(),
  subscriberUrl: z.string().exactOptional(),
  triggers: z
    .array(
      z.enum([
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
    )
    .meta({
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
    })
    .exactOptional(),
  secret: z.string().exactOptional(),
  version: z
    .literal('2021-10-20')
    .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
    .exactOptional(),
})

export type UpdateWebhookInputDto = z.infer<typeof UpdateWebhookInputDtoSchema>

export const UserWebhooksOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(UserWebhookOutputDtoSchema),
})

export type UserWebhooksOutputResponseDto = z.infer<typeof UserWebhooksOutputResponseDtoSchema>

export const EventTypeWebhookOutputDtoSchema = z.object({
  payloadTemplate: z
    .string()
    .meta({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  triggers: z.array(
    z.enum([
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
  eventTypeId: z.number(),
  id: z.number(),
  subscriberUrl: z.string(),
  active: z.boolean(),
  secret: z.string().exactOptional(),
})

export type EventTypeWebhookOutputDto = z.infer<typeof EventTypeWebhookOutputDtoSchema>

export const EventTypeWebhookOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: EventTypeWebhookOutputDtoSchema,
})

export type EventTypeWebhookOutputResponseDto = z.infer<
  typeof EventTypeWebhookOutputResponseDtoSchema
>

export const EventTypeWebhooksOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(EventTypeWebhookOutputDtoSchema),
})

export type EventTypeWebhooksOutputResponseDto = z.infer<
  typeof EventTypeWebhooksOutputResponseDtoSchema
>

export const DeleteManyWebhooksOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.string(),
})

export type DeleteManyWebhooksOutputResponseDto = z.infer<
  typeof DeleteManyWebhooksOutputResponseDtoSchema
>

export const OAuthClientWebhookOutputDtoSchema = z.object({
  payloadTemplate: z
    .string()
    .meta({
      description:
        'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
      examples: [
        '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
      ],
    }),
  triggers: z.array(
    z.enum([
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
  oAuthClientId: z.string(),
  id: z.number(),
  subscriberUrl: z.string(),
  active: z.boolean(),
  secret: z.string().exactOptional(),
})

export type OAuthClientWebhookOutputDto = z.infer<typeof OAuthClientWebhookOutputDtoSchema>

export const OAuthClientWebhookOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: OAuthClientWebhookOutputDtoSchema,
})

export type OAuthClientWebhookOutputResponseDto = z.infer<
  typeof OAuthClientWebhookOutputResponseDtoSchema
>

export const OAuthClientWebhooksOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(OAuthClientWebhookOutputDtoSchema),
})

export type OAuthClientWebhooksOutputResponseDto = z.infer<
  typeof OAuthClientWebhooksOutputResponseDtoSchema
>

export const DestinationCalendarsInputBodyDtoSchema = z.object({
  integration: z
    .enum(['apple_calendar', 'google_calendar', 'office365_calendar'])
    .meta({
      description:
        'The calendar service you want to integrate, as returned by the /calendars endpoint',
      examples: ['apple_calendar'],
    }),
  externalId: z
    .string()
    .meta({
      description:
        'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
      examples: [
        'https://caldav.icloud.com/26962146906/calendars/1644422A-1945-4438-BBC0-4F0Q23A57R7S/',
      ],
    }),
  delegationCredentialId: z.string().exactOptional(),
})

export type DestinationCalendarsInputBodyDto = z.infer<
  typeof DestinationCalendarsInputBodyDtoSchema
>

export const DestinationCalendarsOutputDtoSchema = z.object({
  userId: z.number(),
  integration: z.string(),
  externalId: z.string(),
  credentialId: z.number().nullable(),
})

export type DestinationCalendarsOutputDto = z.infer<typeof DestinationCalendarsOutputDtoSchema>

export const DestinationCalendarsOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: DestinationCalendarsOutputDtoSchema,
})

export type DestinationCalendarsOutputResponseDto = z.infer<
  typeof DestinationCalendarsOutputResponseDtoSchema
>

export const ConferencingAppsOutputDtoSchema = z.object({
  id: z.number().meta({ description: 'Id of the conferencing app credentials' }),
  type: z.string().meta({ description: 'Type of conferencing app', examples: ['google_video'] }),
  userId: z.number().meta({ description: 'Id of the user associated to the conferencing app' }),
  invalid: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether if the connection is working or not.', examples: [true] })
    .exactOptional(),
})

export type ConferencingAppsOutputDto = z.infer<typeof ConferencingAppsOutputDtoSchema>

export const ConferencingAppOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']),
  data: ConferencingAppsOutputDtoSchema,
})

export type ConferencingAppOutputResponseDto = z.infer<
  typeof ConferencingAppOutputResponseDtoSchema
>

export const GetConferencingAppsOauthUrlResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
})

export type GetConferencingAppsOauthUrlResponseDto = z.infer<
  typeof GetConferencingAppsOauthUrlResponseDtoSchema
>

export const ConferencingAppsOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']),
  data: z.array(ConferencingAppsOutputDtoSchema),
})

export type ConferencingAppsOutputResponseDto = z.infer<
  typeof ConferencingAppsOutputResponseDtoSchema
>

export const SetDefaultConferencingAppOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
})

export type SetDefaultConferencingAppOutputResponseDto = z.infer<
  typeof SetDefaultConferencingAppOutputResponseDtoSchema
>

export const DefaultConferencingAppsOutputDtoSchema = z.object({
  appSlug: z.string().exactOptional(),
  appLink: z.string().exactOptional(),
})

export type DefaultConferencingAppsOutputDto = z.infer<
  typeof DefaultConferencingAppsOutputDtoSchema
>

export const GetDefaultConferencingAppOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: DefaultConferencingAppsOutputDtoSchema.exactOptional(),
})

export type GetDefaultConferencingAppOutputResponseDto = z.infer<
  typeof GetDefaultConferencingAppOutputResponseDtoSchema
>

export const DisconnectConferencingAppOutputResponseDtoSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
})

export type DisconnectConferencingAppOutputResponseDto = z.infer<
  typeof DisconnectConferencingAppOutputResponseDtoSchema
>

export const CalendarConnectionItemSchema = z.object({
  connectionId: z
    .string()
    .meta({
      description: 'Stable ID for this calendar connection (use in connection-scoped endpoints)',
      examples: ['123'],
    }),
  type: z
    .enum(['google', 'office365', 'apple'])
    .meta({ description: 'Calendar provider type', examples: ['google'] }),
  email: z
    .string()
    .nullable()
    .meta({
      description: 'Primary email for this connection (null if unavailable)',
      examples: ['user@gmail.com'],
    })
    .exactOptional(),
})

export type CalendarConnectionItem = z.infer<typeof CalendarConnectionItemSchema>

export const ListConnectionsDataSchema = z.object({
  connections: z.array(CalendarConnectionItemSchema),
})

export type ListConnectionsData = z.infer<typeof ListConnectionsDataSchema>

export const ListConnectionsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: ListConnectionsDataSchema,
})

export type ListConnectionsOutput = z.infer<typeof ListConnectionsOutputSchema>

export const CalendarEventVideoLocationSchema = z.object({
  type: z
    .literal('video')
    .default('video')
    .meta({ description: 'Indicates this is a video conference location' }),
  url: z.string().meta({ description: 'URL for joining the video conference' }),
  label: z
    .string()
    .nullable()
    .meta({ description: 'Display name for the video conference' })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ description: 'Password required to join the video conference' })
    .exactOptional(),
  meetingCode: z
    .string()
    .nullable()
    .meta({ description: 'Meeting code or ID required to join the conference' })
    .exactOptional(),
  accessCode: z
    .string()
    .nullable()
    .meta({ description: 'Access code required to join the conference' })
    .exactOptional(),
})

export type CalendarEventVideoLocation = z.infer<typeof CalendarEventVideoLocationSchema>

export const CalendarEventPhoneLocationSchema = z.object({
  type: z
    .literal('phone')
    .default('phone')
    .meta({ description: 'Indicates this is a phone conference location' }),
  url: z.string().meta({ description: 'Phone number or URL for dialing into the conference' }),
  label: z
    .string()
    .nullable()
    .meta({ description: 'Display name for the phone conference' })
    .exactOptional(),
  pin: z
    .string()
    .nullable()
    .meta({ description: 'PIN number required for the phone conference' })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ description: 'Password required for the phone conference' })
    .exactOptional(),
  accessCode: z
    .string()
    .nullable()
    .meta({ description: 'Access code required for the phone conference' })
    .exactOptional(),
  regionCode: z
    .string()
    .nullable()
    .meta({ description: 'Country/region code for the phone number' })
    .exactOptional(),
})

export type CalendarEventPhoneLocation = z.infer<typeof CalendarEventPhoneLocationSchema>

export const CalendarEventSipLocationSchema = z.object({
  type: z
    .literal('sip')
    .default('sip')
    .meta({
      description: 'Indicates this is a SIP (Session Initiation Protocol) conference location',
    }),
  url: z.string().meta({ description: 'SIP URL for joining the conference' }),
  label: z
    .string()
    .nullable()
    .meta({ description: 'Display name for the SIP conference' })
    .exactOptional(),
  pin: z
    .string()
    .nullable()
    .meta({ description: 'PIN number required for the SIP conference' })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ description: 'Password required for the SIP conference' })
    .exactOptional(),
})

export type CalendarEventSipLocation = z.infer<typeof CalendarEventSipLocationSchema>

export const CalendarEventMoreLocationSchema = z.object({
  type: z
    .literal('more')
    .default('more')
    .meta({ description: 'Indicates this is an additional conference location type' }),
  url: z.string().meta({ description: 'URL for accessing this location' }),
  label: z
    .string()
    .nullable()
    .meta({ description: 'Display name for this location' })
    .exactOptional(),
})

export type CalendarEventMoreLocation = z.infer<typeof CalendarEventMoreLocationSchema>

export const CalendarEventResponseStatusSchema = z
  .enum(['accepted', 'pending', 'declined', 'needsAction'])
  .meta({ description: 'Response status of the attendee' })

export type CalendarEventResponseStatus = z.infer<typeof CalendarEventResponseStatusSchema>

export const CalendarEventAttendeeSchema = z.object({
  email: z.string().meta({ description: 'Email address of the attendee' }),
  name: z.string().meta({ description: 'Display name of the attendee' }).exactOptional(),
  responseStatus: CalendarEventResponseStatusSchema.nullable()
    .meta({ examples: ['accepted'] })
    .exactOptional(),
  self: z
    .boolean()
    .nullable()
    .meta({ description: 'Indicates if this attendee is the current user' })
    .exactOptional(),
  optional: z
    .boolean()
    .nullable()
    .meta({ description: "Indicates if this attendee's attendance is optional" })
    .exactOptional(),
  host: z
    .boolean()
    .nullable()
    .meta({ description: 'Indicates if this attendee is the host' })
    .exactOptional(),
})

export type CalendarEventAttendee = z.infer<typeof CalendarEventAttendeeSchema>

export const CalendarEventStatusSchema = z
  .enum(['accepted', 'pending', 'declined', 'cancelled'])
  .meta({ description: 'Status of the event (accepted, pending, declined, cancelled)' })

export type CalendarEventStatus = z.infer<typeof CalendarEventStatusSchema>

export const CalendarEventHostSchema = z.object({
  email: z.string().meta({ description: 'Email address of the event host' }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Display name of the event host' })
    .exactOptional(),
  responseStatus: CalendarEventResponseStatusSchema.nullable()
    .meta({ examples: ['accepted'] })
    .exactOptional(),
})

export type CalendarEventHost = z.infer<typeof CalendarEventHostSchema>

export const CalendarEventOwnerSchema = z.object({
  email: z.string().meta({ description: 'Email address of the event host' }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Display name of the event host' })
    .exactOptional(),
})

export type CalendarEventOwner = z.infer<typeof CalendarEventOwnerSchema>

export const CalendarSourceSchema = z
  .enum(['google', 'office365', 'apple'])
  .meta({
    description:
      'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
  })

export type CalendarSource = z.infer<typeof CalendarSourceSchema>

export const UnifiedCalendarEventOutputSchema = z.object({
  start: z
    .object({
      time: z.iso.datetime({ offset: true }).exactOptional(),
      timeZone: z.string().exactOptional(),
    })
    .meta({ description: 'Start date and time of the calendar event with timezone information' }),
  end: z
    .object({
      time: z.iso.datetime({ offset: true }).exactOptional(),
      timeZone: z.string().exactOptional(),
    })
    .meta({ description: 'End date and time of the calendar event with timezone information' }),
  id: z.string().meta({ description: 'Unique identifier of the calendar event' }),
  title: z.string().meta({ description: 'Title of the calendar event' }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Detailed description of the calendar event' })
    .exactOptional(),
  locations: z
    .array(
      z.xor([
        z.intersection(
          CalendarEventVideoLocationSchema,
          z.object({ type: z.literal('CalendarEventVideoLocation') }),
        ),
        z.intersection(
          CalendarEventPhoneLocationSchema,
          z.object({ type: z.literal('CalendarEventPhoneLocation') }),
        ),
        z.intersection(
          CalendarEventSipLocationSchema,
          z.object({ type: z.literal('CalendarEventSipLocation') }),
        ),
        z.intersection(
          CalendarEventMoreLocationSchema,
          z.object({ type: z.literal('CalendarEventMoreLocation') }),
        ),
      ]),
    )
    .nullable()
    .meta({ description: 'Conference locations with entry points (video, phone, sip, more)' })
    .exactOptional(),
  attendees: z
    .array(CalendarEventAttendeeSchema)
    .nullable()
    .meta({ description: 'List of attendees with their response status' })
    .exactOptional(),
  status: CalendarEventStatusSchema.nullable()
    .meta({ examples: ['accepted'] })
    .exactOptional(),
  hosts: z
    .array(CalendarEventHostSchema)
    .nullable()
    .meta({ description: 'Information about the event hosts (organizers)' })
    .exactOptional(),
  calendarEventOwner: CalendarEventOwnerSchema.nullable()
    .meta({
      description:
        'The calendar account that owns this event. This is the primary calendar where the event is stored and cannot be modified without appropriate permissions. Changing this would require moving the event to a different calendar',
    })
    .exactOptional(),
  source: CalendarSourceSchema.meta({ examples: ['google'] }),
})

export type UnifiedCalendarEventOutput = z.infer<typeof UnifiedCalendarEventOutputSchema>

export const ListUnifiedCalendarEventsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(UnifiedCalendarEventOutputSchema),
})

export type ListUnifiedCalendarEventsOutput = z.infer<typeof ListUnifiedCalendarEventsOutputSchema>

export const CreateEventDateTimeWithZoneSchema = z.object({
  time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Start or end time in ISO 8601 format' }),
  timeZone: z.string().meta({ description: 'IANA time zone (e.g. America/New_York)' }),
})

export type CreateEventDateTimeWithZone = z.infer<typeof CreateEventDateTimeWithZoneSchema>

export const CreateEventAttendeeSchema = z.object({
  email: z.string().meta({ description: 'Email address of the attendee' }),
  name: z.string().meta({ description: 'Display name of the attendee' }).exactOptional(),
})

export type CreateEventAttendee = z.infer<typeof CreateEventAttendeeSchema>

export const CreateUnifiedCalendarEventInputSchema = z.object({
  title: z.string().meta({ description: 'Title of the calendar event' }),
  start: CreateEventDateTimeWithZoneSchema.meta({
    description: 'Start date and time with time zone',
  }),
  end: CreateEventDateTimeWithZoneSchema.meta({ description: 'End date and time with time zone' }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Description of the event' })
    .exactOptional(),
  attendees: z
    .array(CreateEventAttendeeSchema)
    .meta({ description: 'List of attendees' })
    .exactOptional(),
})

export type CreateUnifiedCalendarEventInput = z.infer<typeof CreateUnifiedCalendarEventInputSchema>

export const GetUnifiedCalendarEventOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: UnifiedCalendarEventOutputSchema,
})

export type GetUnifiedCalendarEventOutput = z.infer<typeof GetUnifiedCalendarEventOutputSchema>

export const UpdateCalendarEventAttendeeSchema = z.object({
  email: z.string().meta({ description: 'Email address of the attendee' }).exactOptional(),
  name: z.string().meta({ description: 'Display name of the attendee' }).exactOptional(),
  responseStatus: CalendarEventResponseStatusSchema.nullable().exactOptional(),
  self: z
    .boolean()
    .nullable()
    .meta({ description: 'Indicates if this attendee is the current user' })
    .exactOptional(),
  optional: z
    .boolean()
    .nullable()
    .meta({ description: "Indicates if this attendee's attendance is optional" })
    .exactOptional(),
  host: z
    .boolean()
    .nullable()
    .meta({ description: 'Indicates if this attendee is the host' })
    .exactOptional(),
})

export type UpdateCalendarEventAttendee = z.infer<typeof UpdateCalendarEventAttendeeSchema>

export const UpdateUnifiedCalendarEventInputSchema = z.object({
  start: z
    .object({
      time: z.iso.datetime({ offset: true }).exactOptional(),
      timeZone: z.string().exactOptional(),
    })
    .meta({ description: 'Start date and time of the calendar event with timezone information' })
    .exactOptional(),
  end: z
    .object({
      time: z.iso.datetime({ offset: true }).exactOptional(),
      timeZone: z.string().exactOptional(),
    })
    .meta({ description: 'End date and time of the calendar event with timezone information' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the calendar event' }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Detailed description of the calendar event' })
    .exactOptional(),
  attendees: z
    .array(UpdateCalendarEventAttendeeSchema)
    .nullable()
    .meta({
      description:
        'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
    })
    .exactOptional(),
  status: CalendarEventStatusSchema.nullable()
    .meta({ examples: ['accepted'] })
    .exactOptional(),
})

export type UpdateUnifiedCalendarEventInput = z.infer<typeof UpdateUnifiedCalendarEventInputSchema>

export const RequestEmailVerificationInputSchema = z.object({
  email: z.string().meta({ description: 'Email to verify.', examples: ['acme@example.com'] }),
})

export type RequestEmailVerificationInput = z.infer<typeof RequestEmailVerificationInputSchema>

export const RequestEmailVerificationOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
})

export type RequestEmailVerificationOutput = z.infer<typeof RequestEmailVerificationOutputSchema>

export const RequestPhoneVerificationInputSchema = z.object({
  phone: z.string().meta({ description: 'Phone number to verify.', examples: ['+372 5555 6666'] }),
})

export type RequestPhoneVerificationInput = z.infer<typeof RequestPhoneVerificationInputSchema>

export const RequestPhoneVerificationOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
})

export type RequestPhoneVerificationOutput = z.infer<typeof RequestPhoneVerificationOutputSchema>

export const VerifyEmailInputSchema = z.object({
  email: z.string().meta({ description: 'Email to verify.', examples: ['example@acme.com'] }),
  code: z
    .string()
    .meta({ description: 'verification code sent to the email to verify', examples: ['1ABG2C'] }),
})

export type VerifyEmailInput = z.infer<typeof VerifyEmailInputSchema>

export const UserVerifiedEmailOutputDataSchema = z.object({
  id: z
    .number()
    .meta({ description: 'The unique identifier for the verified email.', examples: [789] }),
  email: z
    .email()
    .meta({ description: 'The verified email address.', examples: ['user@example.com'] }),
  userId: z
    .number()
    .meta({ description: 'The ID of the associated user, if applicable.', examples: [45] }),
})

export type UserVerifiedEmailOutputData = z.infer<typeof UserVerifiedEmailOutputDataSchema>

export const UserVerifiedEmailOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: UserVerifiedEmailOutputDataSchema,
})

export type UserVerifiedEmailOutput = z.infer<typeof UserVerifiedEmailOutputSchema>

export const VerifyPhoneInputSchema = z.object({
  phone: z.string().meta({ description: 'phone number to verify.', examples: ['+37255556666'] }),
  code: z
    .string()
    .meta({
      description: 'verification code sent to the phone number to verify',
      examples: ['1ABG2C'],
    }),
})

export type VerifyPhoneInput = z.infer<typeof VerifyPhoneInputSchema>

export const UserVerifiedPhoneOutputDataSchema = z.object({
  id: z
    .number()
    .meta({ description: 'The unique identifier for the verified email.', examples: [789] }),
  phoneNumber: z
    .string()
    .meta({ description: 'The verified phone number.', examples: ['+37255556666'] }),
  userId: z
    .number()
    .meta({ description: 'The ID of the associated user, if applicable.', examples: [45] }),
})

export type UserVerifiedPhoneOutputData = z.infer<typeof UserVerifiedPhoneOutputDataSchema>

export const UserVerifiedPhoneOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: UserVerifiedPhoneOutputDataSchema,
})

export type UserVerifiedPhoneOutput = z.infer<typeof UserVerifiedPhoneOutputSchema>

export const UserVerifiedEmailsOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(UserVerifiedEmailOutputDataSchema),
})

export type UserVerifiedEmailsOutput = z.infer<typeof UserVerifiedEmailsOutputSchema>

export const UserVerifiedPhonesOutputSchema = z.object({
  status: z.enum(['success', 'error']).meta({ examples: ['success'] }),
  data: z.array(UserVerifiedPhoneOutputDataSchema),
})

export type UserVerifiedPhonesOutput = z.infer<typeof UserVerifiedPhonesOutputSchema>

export const postV2ApiKeysRefreshHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: RefreshApiKeyInputSchema,
  response: RefreshApiKeyOutputSchema,
})

export const getV2BookingsHandler = defineHandler({
  query: z.object({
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
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: GetBookingsOutput20240813Schema,
})

export const postV2BookingsHandler = defineHandler({
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string().exactOptional(),
    'x-cal-secret-key': z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  json: z.xor([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
  response: CreateBookingOutput20240813Schema,
})

export const getV2BookingsBySeatSeatUidHandler = defineHandler({
  param: z.object({ seatUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string().exactOptional(),
    'x-cal-secret-key': z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  response: GetBookingOutput20240813Schema,
})

export const getV2BookingsBookingUidHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string().exactOptional(),
    'x-cal-secret-key': z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  response: GetBookingOutput20240813Schema,
})

export const getV2BookingsBookingUidRecordingsHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: GetBookingRecordingsOutputSchema,
})

export const getV2BookingsBookingUidTranscriptsHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: GetBookingTranscriptsOutputSchema,
})

export const postV2BookingsBookingUidRescheduleHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string().exactOptional(),
    'x-cal-secret-key': z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  json: z.xor([RescheduleBookingInput20240813Schema, RescheduleSeatedBookingInput20240813Schema]),
  response: RescheduleBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidCancelHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string().exactOptional(),
    'x-cal-secret-key': z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  json: z.xor([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
  response: CancelBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidMarkAbsentHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  json: MarkAbsentBookingInput20240813Schema,
  response: MarkAbsentBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidReassignHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: ReassignBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidReassignUserIdHandler = defineHandler({
  param: z.object({
    bookingUid: z.string(),
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  json: ReassignToUserBookingInput20240813Schema,
  response: ReassignBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidConfirmHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: GetBookingOutput20240813Schema,
})

export const postV2BookingsBookingUidDeclineHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  json: DeclineBookingInput20240813Schema,
  response: GetBookingOutput20240813Schema,
})

export const getV2BookingsBookingUidCalendarLinksHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: CalendarLinksOutput20240813Schema,
})

export const getV2BookingsBookingUidReferencesHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  query: z.object({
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
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: BookingReferencesOutput20240813Schema,
})

export const getV2BookingsBookingUidConferencingSessionsHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-08-13'),
    authorization: z.string(),
  }),
  response: GetBookingVideoSessionsOutputSchema,
})

export const patchV2BookingsBookingUidLocationHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({ 'cal-api-version': z.string(), authorization: z.string() }),
  json: UpdateBookingLocationInput20240813Schema,
  response: UpdateBookingLocationOutput20240813Schema,
})

export const getV2BookingsBookingUidAttendeesHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({ 'cal-api-version': z.string(), authorization: z.string() }),
  response: GetBookingAttendeesOutput20240813Schema,
})

export const postV2BookingsBookingUidAttendeesHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({ 'cal-api-version': z.string(), authorization: z.string() }),
  json: AddAttendeeInput20240813Schema,
  response: AddAttendeeOutput20240813Schema,
})

export const getV2BookingsBookingUidAttendeesAttendeeIdHandler = defineHandler({
  param: z.object({
    bookingUid: z.string(),
    attendeeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'cal-api-version': z.string(), authorization: z.string() }),
  response: GetBookingAttendeeOutput20240813Schema,
})

export const deleteV2BookingsBookingUidAttendeesAttendeeIdHandler = defineHandler({
  param: z.object({
    bookingUid: z.string(),
    attendeeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'cal-api-version': z.string(), authorization: z.string() }),
  response: RemoveAttendeeOutput20240813Schema,
})

export const postV2BookingsBookingUidGuestsHandler = defineHandler({
  param: z.object({ bookingUid: z.string() }),
  header: z.object({ 'cal-api-version': z.string(), authorization: z.string() }),
  json: AddGuestsInput20240813Schema,
  response: AddGuestsOutput20240813Schema,
})

export const getV2CalendarsConnectionsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: ListConnectionsOutputSchema,
})

export const getV2CalendarsConnectionsConnectionIdEventsHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({
    from: z.string().meta({ examples: ['2026-03-01'] }),
    to: z.string().meta({ examples: ['2026-03-31'] }),
    timeZone: z.string().exactOptional(),
    calendarId: z.string().default('primary').exactOptional(),
  }),
  header: z.object({ authorization: z.string() }),
  response: ListUnifiedCalendarEventsOutputSchema,
})

export const postV2CalendarsConnectionsConnectionIdEventsHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({ calendarId: z.string().exactOptional() }),
  header: z.object({ authorization: z.string() }),
  json: CreateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: z.object({ connectionId: z.string(), eventId: z.string() }),
  query: z.object({ calendarId: z.string().exactOptional() }),
  header: z.object({ authorization: z.string() }),
  response: GetUnifiedCalendarEventOutputSchema,
})

export const deleteV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: z.object({ connectionId: z.string(), eventId: z.string() }),
  query: z.object({ calendarId: z.string().exactOptional() }),
  header: z.object({ authorization: z.string() }),
})

export const patchV2CalendarsConnectionsConnectionIdEventsEventIdHandler = defineHandler({
  param: z.object({ connectionId: z.string(), eventId: z.string() }),
  query: z.object({ calendarId: z.string().exactOptional() }),
  header: z.object({ authorization: z.string() }),
  json: UpdateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsConnectionsConnectionIdFreebusyHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  query: z.object({
    from: z.string().meta({ examples: ['2026-03-10'] }),
    to: z.string().meta({ examples: ['2026-03-10'] }),
    timeZone: z.string().exactOptional(),
  }),
  header: z.object({ authorization: z.string() }),
  response: GetBusyTimesOutputSchema,
})

export const getV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: z.object({ calendar: z.literal('google'), eventUid: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: GetUnifiedCalendarEventOutputSchema,
})

export const deleteV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: z.object({ calendar: z.enum(['google', 'office365', 'apple']), eventUid: z.string() }),
  header: z.object({ authorization: z.string() }),
})

export const patchV2CalendarsCalendarEventsEventUidHandler = defineHandler({
  param: z.object({ calendar: z.literal('google'), eventUid: z.string() }),
  header: z.object({ authorization: z.string() }),
  json: UpdateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsCalendarEventEventUidHandler = defineHandler({
  param: z.object({ calendar: z.literal('google'), eventUid: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: GetUnifiedCalendarEventOutputSchema,
})

export const patchV2CalendarsCalendarEventEventUidHandler = defineHandler({
  param: z.object({ calendar: z.literal('google'), eventUid: z.string() }),
  header: z.object({ authorization: z.string() }),
  json: UpdateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsCalendarEventsHandler = defineHandler({
  param: z.object({ calendar: z.enum(['google', 'office365', 'apple']) }),
  query: z.object({
    from: z.string().meta({ examples: ['2026-03-01'] }),
    to: z.string().meta({ examples: ['2026-03-31'] }),
    timeZone: z.string().exactOptional(),
    calendarId: z.string().default('primary').exactOptional(),
  }),
  header: z.object({ authorization: z.string() }),
  response: ListUnifiedCalendarEventsOutputSchema,
})

export const postV2CalendarsCalendarEventsHandler = defineHandler({
  param: z.object({ calendar: z.enum(['google', 'office365', 'apple']) }),
  header: z.object({ authorization: z.string() }),
  json: CreateUnifiedCalendarEventInputSchema,
  response: GetUnifiedCalendarEventOutputSchema,
})

export const getV2CalendarsCalendarFreebusyHandler = defineHandler({
  param: z.object({ calendar: z.enum(['google', 'office365', 'apple']) }),
  query: z.object({
    from: z.string().meta({ examples: ['2026-03-10'] }),
    to: z.string().meta({ examples: ['2026-03-10'] }),
    timeZone: z.string().exactOptional(),
  }),
  header: z.object({ authorization: z.string() }),
  response: GetBusyTimesOutputSchema,
})

export const postV2CalendarsIcsFeedSaveHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: CreateIcsFeedInputDtoSchema,
  response: CreateIcsFeedOutputResponseDtoSchema,
})

export const getV2CalendarsIcsFeedCheckHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: z.object({}),
})

export const getV2CalendarsBusyTimesHandler = defineHandler({
  query: z.object({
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
  header: z.object({ authorization: z.string() }),
  response: GetBusyTimesOutputSchema,
})

export const getV2CalendarsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: ConnectedCalendarsOutputSchema,
})

export const getV2CalendarsCalendarConnectHandler = defineHandler({
  param: z.object({ calendar: z.enum(['office365', 'google']) }),
  query: z.object({ isDryRun: z.stringbool(), redir: z.string().exactOptional() }),
  header: z.object({ authorization: z.string() }),
  response: z.object({}),
})

export const getV2CalendarsCalendarSaveHandler = defineHandler({
  param: z.object({ calendar: z.enum(['office365', 'google']) }),
  query: z.object({ state: z.string(), code: z.string() }),
})

export const postV2CalendarsCalendarCredentialsHandler = defineHandler({
  param: z.object({ calendar: z.literal('apple') }),
  header: z.object({ authorization: z.string() }),
  json: CreateCalendarCredentialsInputSchema,
})

export const getV2CalendarsCalendarCheckHandler = defineHandler({
  param: z.object({ calendar: z.enum(['apple', 'google', 'office365']) }),
  header: z.object({ authorization: z.string() }),
  response: z.object({}),
})

export const postV2CalendarsCalendarDisconnectHandler = defineHandler({
  param: z.object({ calendar: z.enum(['apple', 'google', 'office365']) }),
  header: z.object({ authorization: z.string() }),
  json: DeleteCalendarCredentialsInputBodyDtoSchema,
  response: DeletedCalendarCredentialsOutputResponseDtoSchema,
})

export const postV2ConferencingAppConnectHandler = defineHandler({
  param: z.object({ app: z.literal('google-meet') }),
  header: z.object({ authorization: z.string() }),
  response: ConferencingAppOutputResponseDtoSchema,
})

export const getV2ConferencingAppOauthAuthUrlHandler = defineHandler({
  param: z.object({ app: z.enum(['zoom', 'msteams']) }),
  query: z.object({ returnTo: z.string(), onErrorReturnTo: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: GetConferencingAppsOauthUrlResponseDtoSchema,
})

export const getV2ConferencingAppOauthCallbackHandler = defineHandler({
  param: z.object({ app: z.enum(['zoom', 'msteams']) }),
  query: z.object({ state: z.string(), code: z.string() }),
})

export const getV2ConferencingHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: ConferencingAppsOutputResponseDtoSchema,
})

export const postV2ConferencingAppDefaultHandler = defineHandler({
  param: z.object({ app: z.enum(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
  header: z.object({ authorization: z.string() }),
  response: SetDefaultConferencingAppOutputResponseDtoSchema,
})

export const getV2ConferencingDefaultHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: GetDefaultConferencingAppOutputResponseDtoSchema,
})

export const deleteV2ConferencingAppDisconnectHandler = defineHandler({
  param: z.object({ app: z.enum(['google-meet', 'zoom', 'msteams']) }),
  header: z.object({ authorization: z.string() }),
  response: DisconnectConferencingAppOutputResponseDtoSchema,
})

export const getV2OauthClientsClientIdUsersHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  query: z.object({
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
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: GetManagedUsersOutputSchema,
})

export const postV2OauthClientsClientIdUsersHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  json: CreateManagedUserInputSchema,
  response: CreateManagedUserOutputSchema,
})

export const getV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: z.object({
    clientId: z.string(),
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: GetManagedUserOutputSchema,
})

export const deleteV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: z.object({
    clientId: z.string(),
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: GetManagedUserOutputSchema,
})

export const patchV2OauthClientsClientIdUsersUserIdHandler = defineHandler({
  param: z.object({
    clientId: z.string(),
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  json: UpdateManagedUserInputSchema,
  response: GetManagedUserOutputSchema,
})

export const postV2OauthClientsClientIdUsersUserIdForceRefreshHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    clientId: z.string(),
  }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: KeysResponseDtoSchema,
})

export const postV2OauthClientIdRefreshHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  json: RefreshTokenInputSchema,
  response: KeysResponseDtoSchema,
})

export const getV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  query: z.object({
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
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: OAuthClientWebhooksOutputResponseDtoSchema,
})

export const postV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  json: CreateWebhookInputDtoSchema,
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const deleteV2OauthClientsClientIdWebhooksHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: DeleteManyWebhooksOutputResponseDtoSchema,
})

export const getV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string(), clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const deleteV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string(), clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const patchV2OauthClientsClientIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string(), clientId: z.string() }),
  header: z.object({ 'x-cal-secret-key': z.string() }),
  json: UpdateWebhookInputDtoSchema,
  response: OAuthClientWebhookOutputResponseDtoSchema,
})

export const getV2OauthClientsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: GetOAuthClientsResponseDtoSchema,
})

export const postV2OauthClientsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: CreateOAuthClientInputSchema,
  response: CreateOAuthClientResponseDtoSchema,
})

export const getV2OauthClientsClientIdHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: GetOAuthClientResponseDtoSchema,
})

export const deleteV2OauthClientsClientIdHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: GetOAuthClientResponseDtoSchema,
})

export const patchV2OauthClientsClientIdHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  header: z.object({ authorization: z.string() }),
  json: UpdateOAuthClientInputSchema,
  response: GetOAuthClientResponseDtoSchema,
})

export const putV2DestinationCalendarsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: DestinationCalendarsInputBodyDtoSchema,
  response: DestinationCalendarsOutputResponseDtoSchema,
})

export const getV2EventTypesHandler = defineHandler({
  query: z.object({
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
  header: z.object({
    'cal-api-version': z.string().default('2024-06-14'),
    authorization: z.string().exactOptional(),
    'x-cal-secret-key': z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  response: GetEventTypesOutput20240614Schema,
})

export const postV2EventTypesHandler = defineHandler({
  header: z.object({
    'cal-api-version': z.string().default('2024-06-14'),
    authorization: z.string(),
  }),
  json: CreateEventTypeInput20240614Schema,
  response: CreateEventTypeOutput20240614Schema,
})

export const getV2EventTypesEventTypeIdHandler = defineHandler({
  param: z.object({ eventTypeId: z.string() }),
  header: z.object({
    'cal-api-version': z.string().default('2024-06-14'),
    authorization: z.string(),
  }),
  response: GetEventTypeOutput20240614Schema,
})

export const deleteV2EventTypesEventTypeIdHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    'cal-api-version': z.string().default('2024-06-14'),
    authorization: z.string(),
  }),
  response: DeleteEventTypeOutput20240614Schema,
})

export const patchV2EventTypesEventTypeIdHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    'cal-api-version': z.string().default('2024-06-14'),
    authorization: z.string(),
  }),
  json: UpdateEventTypeInput20240614Schema,
  response: UpdateEventTypeOutput20240614Schema,
})

export const getV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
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
  header: z.object({ authorization: z.string() }),
  response: EventTypeWebhooksOutputResponseDtoSchema,
})

export const postV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  json: CreateWebhookInputDtoSchema,
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const deleteV2EventTypesEventTypeIdWebhooksHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  response: DeleteManyWebhooksOutputResponseDtoSchema,
})

export const getV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    webhookId: z.string(),
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const deleteV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    webhookId: z.string(),
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const patchV2EventTypesEventTypeIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    webhookId: z.string(),
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  json: UpdateWebhookInputDtoSchema,
  response: EventTypeWebhookOutputResponseDtoSchema,
})

export const getV2EventTypesEventTypeIdPrivateLinksHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  response: GetPrivateLinksOutputSchema,
})

export const postV2EventTypesEventTypeIdPrivateLinksHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  json: CreatePrivateLinkInputSchema,
  response: CreatePrivateLinkOutputSchema,
})

export const deleteV2EventTypesEventTypeIdPrivateLinksLinkIdHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    linkId: z.string(),
  }),
  header: z.object({ authorization: z.string() }),
  response: DeletePrivateLinkOutputSchema,
})

export const patchV2EventTypesEventTypeIdPrivateLinksLinkIdHandler = defineHandler({
  param: z.object({
    eventTypeId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    linkId: z.string(),
  }),
  header: z.object({ authorization: z.string() }),
  json: UpdatePrivateLinkBodySchema,
  response: UpdatePrivateLinkOutputSchema,
})

export const getV2MeHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: GetMeOutputSchema,
})

export const patchV2MeHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: UpdateManagedUserInputSchema,
  response: UpdateMeOutputSchema,
})

export const getV2AuthOauth2ClientsClientIdHandler = defineHandler({
  param: z.object({ clientId: z.string() }),
  response: OAuth2ClientResponseDtoSchema,
})

export const postV2AuthOauth2TokenHandler = defineHandler({
  json: z.xor([
    OAuth2ExchangeConfidentialInputSchema,
    OAuth2ExchangePublicInputSchema,
    OAuth2RefreshConfidentialInputSchema,
    OAuth2RefreshPublicInputSchema,
  ]),
  response: OAuth2TokensDtoSchema,
})

export const getV2SchedulesHandler = defineHandler({
  header: z.object({
    authorization: z.string(),
    'cal-api-version': z.string().default('2024-06-11'),
  }),
  response: GetSchedulesOutput20240611Schema,
})

export const postV2SchedulesHandler = defineHandler({
  header: z.object({
    authorization: z.string(),
    'cal-api-version': z.string().default('2024-06-11'),
  }),
  json: CreateScheduleInput20240611Schema,
  response: CreateScheduleOutput20240611Schema,
})

export const getV2SchedulesDefaultHandler = defineHandler({
  header: z.object({
    authorization: z.string(),
    'cal-api-version': z.string().default('2024-06-11'),
  }),
  response: GetDefaultScheduleOutput20240611Schema,
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: z.object({
    scheduleId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    authorization: z.string(),
    'cal-api-version': z.string().default('2024-06-11'),
  }),
  response: GetScheduleOutput20240611Schema,
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: z.object({
    scheduleId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({
    authorization: z.string(),
    'cal-api-version': z.string().default('2024-06-11'),
  }),
  response: DeleteScheduleOutput20240611Schema,
})

export const patchV2SchedulesScheduleIdHandler = defineHandler({
  param: z.object({ scheduleId: z.string() }),
  header: z.object({
    authorization: z.string(),
    'cal-api-version': z.string().default('2024-06-11'),
  }),
  json: UpdateScheduleInput20240611Schema,
  response: UpdateScheduleOutput20240611Schema,
})

export const postV2SelectedCalendarsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: SelectedCalendarsInputDtoSchema,
  response: SelectedCalendarOutputResponseDtoSchema,
})

export const deleteV2SelectedCalendarsHandler = defineHandler({
  query: z.object({
    integration: z.string(),
    externalId: z.string(),
    credentialId: z.string(),
    delegationCredentialId: z.string().exactOptional(),
  }),
  header: z.object({ authorization: z.string() }),
  response: SelectedCalendarOutputResponseDtoSchema,
})

export const getV2SlotsHandler = defineHandler({
  query: z.object({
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
  header: z.object({ 'cal-api-version': z.string().default('2024-09-04') }),
  response: z.xor([
    z
      .record(z.string(), z.array(z.string()))
      .meta({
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
    z
      .record(
        z.string(),
        z.array(z.object({ start: z.string().exactOptional(), end: z.string().exactOptional() })),
      )
      .meta({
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
  ]),
})

export const postV2SlotsReservationsHandler = defineHandler({
  header: z.object({
    'cal-api-version': z.string().default('2024-09-04'),
    authorization: z.string().exactOptional(),
    'x-cal-client-id': z.string().exactOptional(),
  }),
  json: ReserveSlotInput20240904Schema,
  response: ReserveSlotOutputResponse20240904Schema,
})

export const getV2SlotsReservationsUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  header: z.object({ 'cal-api-version': z.string().default('2024-09-04') }),
  response: GetReservedSlotOutput20240904Schema,
})

export const deleteV2SlotsReservationsUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  header: z.object({ 'cal-api-version': z.string().default('2024-09-04') }),
  response: z.object({}).meta({ examples: [{ status: 'success' }] }),
})

export const patchV2SlotsReservationsUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  header: z.object({ 'cal-api-version': z.string().default('2024-09-04') }),
  json: ReserveSlotInput20240904Schema,
  response: ReserveSlotOutputResponse20240904Schema,
})

export const getV2StripeConnectHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: StripConnectOutputResponseDtoSchema,
})

export const getV2StripeSaveHandler = defineHandler({
  query: z.object({ state: z.string(), code: z.string() }),
  response: StripCredentialsSaveOutputResponseDtoSchema,
})

export const getV2StripeCheckHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  response: StripCredentialsCheckOutputResponseDtoSchema,
})

export const postV2VerifiedResourcesEmailsVerificationCodeRequestHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: RequestEmailVerificationInputSchema,
  response: RequestEmailVerificationOutputSchema,
})

export const postV2VerifiedResourcesPhonesVerificationCodeRequestHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: RequestPhoneVerificationInputSchema,
  response: RequestPhoneVerificationOutputSchema,
})

export const postV2VerifiedResourcesEmailsVerificationCodeVerifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: VerifyEmailInputSchema,
  response: UserVerifiedEmailOutputSchema,
})

export const postV2VerifiedResourcesPhonesVerificationCodeVerifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: VerifyPhoneInputSchema,
  response: UserVerifiedPhoneOutputSchema,
})

export const getV2VerifiedResourcesEmailsHandler = defineHandler({
  query: z.object({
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
  header: z.object({ authorization: z.string() }),
  response: UserVerifiedEmailsOutputSchema,
})

export const getV2VerifiedResourcesPhonesHandler = defineHandler({
  query: z.object({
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
  header: z.object({ authorization: z.string() }),
  response: UserVerifiedPhonesOutputSchema,
})

export const getV2VerifiedResourcesEmailsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  response: UserVerifiedEmailOutputSchema,
})

export const getV2VerifiedResourcesPhonesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ authorization: z.string() }),
  response: UserVerifiedPhoneOutputSchema,
})

export const getV2WebhooksHandler = defineHandler({
  query: z.object({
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
  header: z.object({ authorization: z.string() }),
  response: UserWebhooksOutputResponseDtoSchema,
})

export const postV2WebhooksHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: CreateWebhookInputDtoSchema,
  response: UserWebhookOutputResponseDtoSchema,
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: UserWebhookOutputResponseDtoSchema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  header: z.object({ authorization: z.string() }),
  response: UserWebhookOutputResponseDtoSchema,
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  header: z.object({ authorization: z.string() }),
  json: UpdateWebhookInputDtoSchema,
  response: UserWebhookOutputResponseDtoSchema,
})
