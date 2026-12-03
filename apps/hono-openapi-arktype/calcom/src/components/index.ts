import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OAuth2ClientDtoSchema = type({
  client_id: type('string').describe('The OAuth client ID'),
  redirect_uris: type('string[]').describe('The redirect URIs for the OAuth client'),
  name: type('string').describe('The name of the OAuth client'),
  'logo?': type('string | null').describe('The logo URL of the OAuth client'),
  is_trusted: type('boolean').describe('Whether the OAuth client is trusted'),
  client_type: type("'CONFIDENTIAL' | 'PUBLIC'").describe(
    'The type of OAuth client (CONFIDENTIAL or PUBLIC)',
  ),
}).configure({ ref: 'OAuth2ClientDto' })

export type OAuth2ClientDto = typeof OAuth2ClientDtoSchema.infer

export const OAuth2ClientResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: OAuth2ClientDtoSchema,
}).configure({ ref: 'OAuth2ClientResponseDto' })

export type OAuth2ClientResponseDto = typeof OAuth2ClientResponseDtoSchema.infer

export const OAuth2ExchangeConfidentialInputSchema = type({
  client_id: type('string').describe('The client identifier'),
  grant_type: type("'authorization_code'").describe(
    "The grant type — must be 'authorization_code'",
  ),
  code: type('string').describe('The authorization code received from the authorize endpoint'),
  redirect_uri: type('string').describe('The redirect URI used in the authorization request'),
  client_secret: type('string').describe('The client secret for confidential clients'),
}).configure({ ref: 'OAuth2ExchangeConfidentialInput' })

export type OAuth2ExchangeConfidentialInput = typeof OAuth2ExchangeConfidentialInputSchema.infer

export const OAuth2ExchangePublicInputSchema = type({
  client_id: type('string').describe('The client identifier'),
  grant_type: type("'authorization_code'").describe(
    "The grant type — must be 'authorization_code'",
  ),
  code: type('string').describe('The authorization code received from the authorize endpoint'),
  redirect_uri: type('string').describe('The redirect URI used in the authorization request'),
  code_verifier: type('string').describe(
    'PKCE code verifier (required for public clients that used code_challenge)',
  ),
}).configure({ ref: 'OAuth2ExchangePublicInput' })

export type OAuth2ExchangePublicInput = typeof OAuth2ExchangePublicInputSchema.infer

export const OAuth2RefreshConfidentialInputSchema = type({
  client_id: type('string').describe('The client identifier'),
  grant_type: type("'refresh_token'").describe("The grant type — must be 'refresh_token'"),
  refresh_token: type('string').describe('The refresh token'),
  client_secret: type('string').describe('The client secret for confidential clients'),
}).configure({ ref: 'OAuth2RefreshConfidentialInput' })

export type OAuth2RefreshConfidentialInput = typeof OAuth2RefreshConfidentialInputSchema.infer

export const OAuth2RefreshPublicInputSchema = type({
  client_id: type('string').describe('The client identifier'),
  grant_type: type("'refresh_token'").describe("The grant type — must be 'refresh_token'"),
  refresh_token: type('string').describe('The refresh token'),
}).configure({ ref: 'OAuth2RefreshPublicInput' })

export type OAuth2RefreshPublicInput = typeof OAuth2RefreshPublicInputSchema.infer

export const OAuth2TokensDtoSchema = type({
  access_token: type('string').describe('The access token'),
  token_type: type('string').describe('The token type'),
  refresh_token: type('string').describe('The refresh token'),
  expires_in: type('number').describe('The number of seconds until the access token expires'),
}).configure({ ref: 'OAuth2TokensDto' })

export type OAuth2TokensDto = typeof OAuth2TokensDtoSchema.infer

export const ManagedUserOutputSchema = type({
  id: 'number',
  email: 'string',
  username: 'string | null',
  name: 'string | null',
  bio: 'string | null',
  timeZone: 'string',
  weekStart: 'string',
  createdDate: 'string',
  timeFormat: 'number | null',
  defaultScheduleId: 'number | null',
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
  'avatarUrl?': type('string | null').describe("URL of the user's avatar image"),
  'metadata?': type({}),
}).configure({ ref: 'ManagedUserOutput' })

export type ManagedUserOutput = typeof ManagedUserOutputSchema.infer

export const GetManagedUsersOutputSchema = type({
  status: "'success' | 'error'",
  data: type(ManagedUserOutputSchema).array(),
}).configure({ ref: 'GetManagedUsersOutput' })

export type GetManagedUsersOutput = typeof GetManagedUsersOutputSchema.infer

export const CreateManagedUserInputSchema = type({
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
}).configure({ ref: 'CreateManagedUserInput' })

export type CreateManagedUserInput = typeof CreateManagedUserInputSchema.infer

export const CreateManagedUserDataSchema = type({
  accessToken: 'string',
  refreshToken: 'string',
  user: ManagedUserOutputSchema,
  accessTokenExpiresAt: 'number',
  refreshTokenExpiresAt: 'number',
}).configure({ ref: 'CreateManagedUserData' })

export type CreateManagedUserData = typeof CreateManagedUserDataSchema.infer

export const CreateManagedUserOutputSchema = type({
  status: "'success' | 'error'",
  data: CreateManagedUserDataSchema,
  'error?': type({}),
}).configure({ ref: 'CreateManagedUserOutput' })

export type CreateManagedUserOutput = typeof CreateManagedUserOutputSchema.infer

export const GetManagedUserOutputSchema = type({
  status: "'success' | 'error'",
  data: ManagedUserOutputSchema,
}).configure({ ref: 'GetManagedUserOutput' })

export type GetManagedUserOutput = typeof GetManagedUserOutputSchema.infer

export const UpdateManagedUserInputSchema = type({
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
}).configure({ ref: 'UpdateManagedUserInput' })

export type UpdateManagedUserInput = typeof UpdateManagedUserInputSchema.infer

export const KeysDtoSchema = type({
  accessToken: 'string',
  refreshToken: 'string',
  accessTokenExpiresAt: 'number',
  refreshTokenExpiresAt: 'number',
}).configure({ ref: 'KeysDto' })

export type KeysDto = typeof KeysDtoSchema.infer

export const KeysResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: KeysDtoSchema,
}).configure({ ref: 'KeysResponseDto' })

export type KeysResponseDto = typeof KeysResponseDtoSchema.infer

export const CreateOAuthClientInputSchema = type({
  'logo?': 'string',
  name: 'string',
  redirectUris: 'string[]',
  permissions: type(
    "'EVENT_TYPE_READ' | 'EVENT_TYPE_WRITE' | 'BOOKING_READ' | 'BOOKING_WRITE' | 'SCHEDULE_READ' | 'SCHEDULE_WRITE' | 'APPS_READ' | 'APPS_WRITE' | 'PROFILE_READ' | 'PROFILE_WRITE' | '*'",
  )
    .array()
    .describe(
      'Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]. Use ["*"] to grant all permissions.',
    ),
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
}).configure({ ref: 'CreateOAuthClientInput' })

export type CreateOAuthClientInput = typeof CreateOAuthClientInputSchema.infer

export const CreateOAuthClientOutputSchema = type({
  clientId: 'string',
  clientSecret: 'string',
}).configure({ ref: 'CreateOAuthClientOutput' })

export type CreateOAuthClientOutput = typeof CreateOAuthClientOutputSchema.infer

export const CreateOAuthClientResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: CreateOAuthClientOutputSchema,
}).configure({ ref: 'CreateOAuthClientResponseDto' })

export type CreateOAuthClientResponseDto = typeof CreateOAuthClientResponseDtoSchema.infer

export const PlatformOAuthClientDtoSchema = type({
  id: 'string',
  name: 'string',
  secret: 'string',
  permissions: type(
    "'EVENT_TYPE_READ' | 'EVENT_TYPE_WRITE' | 'BOOKING_READ' | 'BOOKING_WRITE' | 'SCHEDULE_READ' | 'SCHEDULE_WRITE' | 'APPS_READ' | 'APPS_WRITE' | 'PROFILE_READ' | 'PROFILE_WRITE'",
  )
    .array()
    .describe('Array of permission keys like ["BOOKING_READ", "BOOKING_WRITE"]'),
  'logo?': type({}),
  redirectUris: 'string[]',
  organizationId: 'number',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  areEmailsEnabled: 'boolean',
  areDefaultEventTypesEnabled: type('boolean').describe(
    'If enabled, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Leave this disabled if you want to create a managed user and then manually create event types for the user.',
  ),
  areCalendarEventsEnabled: type('boolean').describe(
    'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
  ),
  'bookingRedirectUri?': 'string',
  'bookingCancelRedirectUri?': 'string',
  'bookingRescheduleRedirectUri?': 'string',
}).configure({ ref: 'PlatformOAuthClientDto' })

export type PlatformOAuthClientDto = typeof PlatformOAuthClientDtoSchema.infer

export const GetOAuthClientsResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: type(PlatformOAuthClientDtoSchema).array(),
}).configure({ ref: 'GetOAuthClientsResponseDto' })

export type GetOAuthClientsResponseDto = typeof GetOAuthClientsResponseDtoSchema.infer

export const GetOAuthClientResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: PlatformOAuthClientDtoSchema,
}).configure({ ref: 'GetOAuthClientResponseDto' })

export type GetOAuthClientResponseDto = typeof GetOAuthClientResponseDtoSchema.infer

export const UpdateOAuthClientInputSchema = type({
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
}).configure({ ref: 'UpdateOAuthClientInput' })

export type UpdateOAuthClientInput = typeof UpdateOAuthClientInputSchema.infer

export const RefreshTokenInputSchema = type({
  refreshToken: type('string').describe("Managed user's refresh token."),
}).configure({ ref: 'RefreshTokenInput' })

export type RefreshTokenInput = typeof RefreshTokenInputSchema.infer

export const RefreshApiKeyInputSchema = type({
  'apiKeyDaysValid?': type('number >= 1').describe(
    'For how many days is managed organization api key valid. Defaults to 30 days.',
  ),
  'apiKeyNeverExpires?': type('boolean').describe('If true, organization api key never expires.'),
}).configure({ ref: 'RefreshApiKeyInput' })

export type RefreshApiKeyInput = typeof RefreshApiKeyInputSchema.infer

export const ApiKeyOutputSchema = type({ apiKey: 'string' }).configure({ ref: 'ApiKeyOutput' })

export type ApiKeyOutput = typeof ApiKeyOutputSchema.infer

export const RefreshApiKeyOutputSchema = type({
  status: "'success' | 'error'",
  data: ApiKeyOutputSchema,
}).configure({ ref: 'RefreshApiKeyOutput' })

export type RefreshApiKeyOutput = typeof RefreshApiKeyOutputSchema.infer

export const BookerLayouts20240614Schema = type({
  defaultLayout: "'month' | 'week' | 'column'",
  enabledLayouts: type("'month' | 'week' | 'column'")
    .array()
    .describe('Array of valid layouts - month, week or column'),
}).configure({ ref: 'BookerLayouts_2024_06_14' })

export type BookerLayouts20240614 = typeof BookerLayouts20240614Schema.infer

export const EventTypeColor20240614Schema = type({
  lightThemeHex: type('string').describe('Color used for event types in light theme'),
  darkThemeHex: type('string').describe('Color used for event types in dark theme'),
}).configure({ ref: 'EventTypeColor_2024_06_14' })

export type EventTypeColor20240614 = typeof EventTypeColor20240614Schema.infer

export const DestinationCalendar20240614Schema = type({
  integration: type('string').describe(
    'The integration type of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the integration type of your connected calendars.',
  ),
  externalId: type('string').describe(
    'The external ID of the destination calendar. Refer to the /api/v2/calendars endpoint to retrieve the external IDs of your connected calendars.',
  ),
}).configure({ ref: 'DestinationCalendar_2024_06_14' })

export type DestinationCalendar20240614 = typeof DestinationCalendar20240614Schema.infer

export const InputAddressLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `address`'),
  address: 'string',
  public: 'boolean',
}).configure({ ref: 'InputAddressLocation_2024_06_14' })

export type InputAddressLocation20240614 = typeof InputAddressLocation20240614Schema.infer

export const InputLinkLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `link`'),
  link: 'string',
  public: 'boolean',
}).configure({ ref: 'InputLinkLocation_2024_06_14' })

export type InputLinkLocation20240614 = typeof InputLinkLocation20240614Schema.infer

export const InputIntegrationLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `integration`'),
  integration: type.enumerated(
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
  ),
}).configure({ ref: 'InputIntegrationLocation_2024_06_14' })

export type InputIntegrationLocation20240614 = typeof InputIntegrationLocation20240614Schema.infer

export const InputPhoneLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `phone`'),
  phone: 'string',
  public: 'boolean',
}).configure({ ref: 'InputPhoneLocation_2024_06_14' })

export type InputPhoneLocation20240614 = typeof InputPhoneLocation20240614Schema.infer

export const PhoneFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `phone`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'PhoneFieldInput_2024_06_14' })

export type PhoneFieldInput20240614 = typeof PhoneFieldInput20240614Schema.infer

export const AddressFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `address`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'AddressFieldInput_2024_06_14' })

export type AddressFieldInput20240614 = typeof AddressFieldInput20240614Schema.infer

export const TextFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `text`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'TextFieldInput_2024_06_14' })

export type TextFieldInput20240614 = typeof TextFieldInput20240614Schema.infer

export const NumberFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `number`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'NumberFieldInput_2024_06_14' })

export type NumberFieldInput20240614 = typeof NumberFieldInput20240614Schema.infer

export const TextAreaFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `textarea`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'TextAreaFieldInput_2024_06_14' })

export type TextAreaFieldInput20240614 = typeof TextAreaFieldInput20240614Schema.infer

export const SelectFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `select`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'SelectFieldInput_2024_06_14' })

export type SelectFieldInput20240614 = typeof SelectFieldInput20240614Schema.infer

export const MultiSelectFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `multiselect`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'MultiSelectFieldInput_2024_06_14' })

export type MultiSelectFieldInput20240614 = typeof MultiSelectFieldInput20240614Schema.infer

export const MultiEmailFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `multiemail`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'MultiEmailFieldInput_2024_06_14' })

export type MultiEmailFieldInput20240614 = typeof MultiEmailFieldInput20240614Schema.infer

export const CheckboxGroupFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `checkbox`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'CheckboxGroupFieldInput_2024_06_14' })

export type CheckboxGroupFieldInput20240614 = typeof CheckboxGroupFieldInput20240614Schema.infer

export const RadioGroupFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `radio`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'RadioGroupFieldInput_2024_06_14' })

export type RadioGroupFieldInput20240614 = typeof RadioGroupFieldInput20240614Schema.infer

export const BooleanFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `boolean`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'BooleanFieldInput_2024_06_14' })

export type BooleanFieldInput20240614 = typeof BooleanFieldInput20240614Schema.infer

export const UrlFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `url`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
}).configure({ ref: 'UrlFieldInput_2024_06_14' })

export type UrlFieldInput20240614 = typeof UrlFieldInput20240614Schema.infer

export const BusinessDaysWindow20240614Schema = type({
  type: type("'businessDays' | 'calendarDays' | 'range'").describe(
    'Whether the window should be business days, calendar days or a range of dates',
  ),
  value: type('number').describe('How many business day into the future can this event be booked'),
  'rolling?': type('boolean').describe(
    "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
  ),
}).configure({ ref: 'BusinessDaysWindow_2024_06_14' })

export type BusinessDaysWindow20240614 = typeof BusinessDaysWindow20240614Schema.infer

export const CalendarDaysWindow20240614Schema = type({
  type: type("'businessDays' | 'calendarDays' | 'range'").describe(
    'Whether the window should be business days, calendar days or a range of dates',
  ),
  value: type('number').describe('How many calendar days into the future can this event be booked'),
  'rolling?': type('boolean').describe(
    "\n      Determines the behavior of the booking window:\n      - If **true**, the window is rolling. This means the number of available days will always be equal the specified 'value' \n        and adjust dynamically as bookings are made. For example, if 'value' is 3 and availability is only on Mondays, \n        a booker attempting to schedule on November 10 will see slots on November 11, 18, and 25. As one of these days \n        becomes fully booked, a new day (e.g., December 2) will open up to ensure 3 available days are always visible.\n      - If **false**, the window is fixed. This means the booking window only considers the next 'value' days from the\n        moment someone is trying to book. For example, if 'value' is 3, availability is only on Mondays, and the current \n        date is November 10, the booker will only see slots on November 11 because the window is restricted to the next \n        3 calendar days (November 10–12).\n    ",
  ),
}).configure({ ref: 'CalendarDaysWindow_2024_06_14' })

export type CalendarDaysWindow20240614 = typeof CalendarDaysWindow20240614Schema.infer

export const RangeWindow20240614Schema = type({
  type: type("'businessDays' | 'calendarDays' | 'range'").describe(
    'Whether the window should be business days, calendar days or a range of dates',
  ),
  value: type('string[]').describe('Date range for when this event can be booked.'),
}).configure({ ref: 'RangeWindow_2024_06_14' })

export type RangeWindow20240614 = typeof RangeWindow20240614Schema.infer

export const BaseBookingLimitsCount20240614Schema = type({
  'day?': type('number').describe('The number of bookings per day'),
  'week?': type('number').describe('The number of bookings per week'),
  'month?': type('number').describe('The number of bookings per month'),
  'year?': type('number').describe('The number of bookings per year'),
  'disabled?': 'boolean',
}).configure({ ref: 'BaseBookingLimitsCount_2024_06_14' })

export type BaseBookingLimitsCount20240614 = typeof BaseBookingLimitsCount20240614Schema.infer

export const BookerActiveBookingsLimit20240614Schema = type({
  'maximumActiveBookings?': type('number').describe(
    'The maximum number of active bookings a booker can have for this event type.',
  ),
  'offerReschedule?': type('boolean').describe(
    'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
  ),
}).configure({ ref: 'BookerActiveBookingsLimit_2024_06_14' })

export type BookerActiveBookingsLimit20240614 = typeof BookerActiveBookingsLimit20240614Schema.infer

export const Disabled20240614Schema = type({
  disabled: type('boolean').describe(
    'Only acceptable value for the `disabled` property is `true`. It is used to reset the value of the property for which previously an object containing specific settings was passed.',
  ),
}).configure({ ref: 'Disabled_2024_06_14' })

export type Disabled20240614 = typeof Disabled20240614Schema.infer

export const BaseBookingLimitsDuration20240614Schema = type({
  'day?': type('number').describe('The duration of bookings per day (must be a multiple of 15)'),
  'week?': type('number').describe('The duration of bookings per week (must be a multiple of 15)'),
  'month?': type('number').describe(
    'The duration of bookings per month (must be a multiple of 15)',
  ),
  'year?': type('number').describe('The duration of bookings per year (must be a multiple of 15)'),
}).configure({ ref: 'BaseBookingLimitsDuration_2024_06_14' })

export type BaseBookingLimitsDuration20240614 = typeof BaseBookingLimitsDuration20240614Schema.infer

export const Recurrence20240614Schema = type({
  interval: type('number').describe('Repeats every {count} week | month | year'),
  occurrences: type('number').describe('Repeats for a maximum of {count} events'),
  frequency: "'yearly' | 'monthly' | 'weekly'",
}).configure({ ref: 'Recurrence_2024_06_14' })

export type Recurrence20240614 = typeof Recurrence20240614Schema.infer

export const NoticeThreshold20240614Schema = type({
  unit: type('string').describe('The unit of time for the notice threshold (e.g., minutes, hours)'),
  count: type('number').describe('The time value for the notice threshold'),
}).configure({ ref: 'NoticeThreshold_2024_06_14' })

export type NoticeThreshold20240614 = typeof NoticeThreshold20240614Schema.infer

export const BaseConfirmationPolicy20240614Schema = type({
  type: type("'always' | 'time'").describe(
    'The policy that determines when confirmation is required',
  ),
  'noticeThreshold?': NoticeThreshold20240614Schema.describe(
    "The notice threshold required before confirmation is needed. Required when type is 'time'.",
  ),
  blockUnconfirmedBookingsInBooker: type('boolean').describe(
    'Unconfirmed bookings still block calendar slots.',
  ),
}).configure({ ref: 'BaseConfirmationPolicy_2024_06_14' })

export type BaseConfirmationPolicy20240614 = typeof BaseConfirmationPolicy20240614Schema.infer

export const Seats20240614Schema = type({
  seatsPerTimeSlot: type('number').describe('Number of seats available per time slot'),
  showAttendeeInfo: type('boolean').describe('Show attendee information to other guests'),
  showAvailabilityCount: type('boolean').describe('Display the count of available seats'),
}).configure({ ref: 'Seats_2024_06_14' })

export type Seats20240614 = typeof Seats20240614Schema.infer

export const InputAttendeeAddressLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `attendeeAddress`'),
}).configure({ ref: 'InputAttendeeAddressLocation_2024_06_14' })

export type InputAttendeeAddressLocation20240614 =
  typeof InputAttendeeAddressLocation20240614Schema.infer

export const InputAttendeePhoneLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `attendeePhone`'),
}).configure({ ref: 'InputAttendeePhoneLocation_2024_06_14' })

export type InputAttendeePhoneLocation20240614 =
  typeof InputAttendeePhoneLocation20240614Schema.infer

export const InputAttendeeDefinedLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `attendeeDefined`'),
}).configure({ ref: 'InputAttendeeDefinedLocation_2024_06_14' })

export type InputAttendeeDefinedLocation20240614 =
  typeof InputAttendeeDefinedLocation20240614Schema.infer

export const NameDefaultFieldInput20240614Schema = type({
  type: type('string').describe(
    'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
  ),
  label: 'string',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
  ),
}).configure({ ref: 'NameDefaultFieldInput_2024_06_14' })

export type NameDefaultFieldInput20240614 = typeof NameDefaultFieldInput20240614Schema.infer

export const EmailDefaultFieldInput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `email`'),
  label: 'string',
  'required?': type({}).describe(
    'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
  ),
  'hidden?': type('boolean').describe(
    'Can be set to true only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
  ),
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
}).configure({ ref: 'EmailDefaultFieldInput_2024_06_14' })

export type EmailDefaultFieldInput20240614 = typeof EmailDefaultFieldInput20240614Schema.infer

export const TitleDefaultFieldInput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `title`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=journey`,      the title field will be prefilled with this value and disabled. In case of Booker atom need to pass 'title' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{title: 'very important meeting'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
}).configure({ ref: 'TitleDefaultFieldInput_2024_06_14' })

export type TitleDefaultFieldInput20240614 = typeof TitleDefaultFieldInput20240614Schema.infer

export const LocationDefaultFieldInput20240614Schema = type({
  slug: type('string').describe(
    'only allowed value for type is `location`. This booking field is displayed only when event type has 2 or more locations in order to allow person doing the booking pick the location.',
  ),
  'label?': 'string',
}).configure({ ref: 'LocationDefaultFieldInput_2024_06_14' })

export type LocationDefaultFieldInput20240614 = typeof LocationDefaultFieldInput20240614Schema.infer

export const NotesDefaultFieldInput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `notes`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=journey`,      the notes field will be prefilled with this value and disabled. In case of Booker atom need to pass 'notes' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{notes: 'bring notebook and paper'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
}).configure({ ref: 'NotesDefaultFieldInput_2024_06_14' })

export type NotesDefaultFieldInput20240614 = typeof NotesDefaultFieldInput20240614Schema.infer

export const GuestsDefaultFieldInput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `guests`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=bob@cal.com`,      the guests field will be prefilled with this value and disabled. In case of Booker atom need to pass 'guests' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{guests: ['bob@gmail.com', 'alice@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
}).configure({ ref: 'GuestsDefaultFieldInput_2024_06_14' })

export type GuestsDefaultFieldInput20240614 = typeof GuestsDefaultFieldInput20240614Schema.infer

export const RescheduleReasonDefaultFieldInput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `rescheduleReason`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=travel`,      the rescheduleReason field will be prefilled with this value and disabled. In case of Booker atom need to pass 'rescheduleReason' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{rescheduleReason: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
}).configure({ ref: 'RescheduleReasonDefaultFieldInput_2024_06_14' })

export type RescheduleReasonDefaultFieldInput20240614 =
  typeof RescheduleReasonDefaultFieldInput20240614Schema.infer

export const InputOrganizersDefaultApp20240614Schema = type({
  type: type('string').describe('only allowed value for type is `organizersDefaultApp`'),
}).configure({ ref: 'InputOrganizersDefaultApp_2024_06_14' })

export type InputOrganizersDefaultApp20240614 = typeof InputOrganizersDefaultApp20240614Schema.infer

export const EmailSettings20240614Schema = type({
  'disableEmailsToAttendees?': type('boolean').describe(
    'Disables all email communication to attendees for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
  ),
  'disableEmailsToHosts?': type('boolean').describe(
    'Disables all email communication to hosts for this event type, including booking confirmations, reminders, and cancellations. This DOES NOT include emails sent by custom email workflows.',
  ),
}).configure({ ref: 'EmailSettings_2024_06_14' })

export type EmailSettings20240614 = typeof EmailSettings20240614Schema.infer

export const DisableRescheduling20240614Schema = type({
  'disabled?': type('boolean').describe(
    'If true, rescheduling is always disabled for this event type.',
  ),
  'minutesBefore?': type('number').describe(
    'Disable rescheduling when less than the specified number of minutes before the meeting. If set, `disabled` should be false or undefined.',
  ),
}).configure({ ref: 'DisableRescheduling_2024_06_14' })

export type DisableRescheduling20240614 = typeof DisableRescheduling20240614Schema.infer

export const DisableCancelling20240614Schema = type({
  'disabled?': type('boolean').describe(
    'If true, cancelling is always disabled for this event type.',
  ),
}).configure({ ref: 'DisableCancelling_2024_06_14' })

export type DisableCancelling20240614 = typeof DisableCancelling20240614Schema.infer

export const CalVideoSettingsSchema = type({
  'disableRecordingForOrganizer?': type('boolean').describe(
    'If true, the organizer will not be able to record the meeting',
  ),
  'disableRecordingForGuests?': type('boolean').describe(
    'If true, the guests will not be able to record the meeting',
  ),
  'redirectUrlOnExit?': type({}).describe(
    'URL to which participants are redirected when they exit the call',
  ),
  'enableAutomaticRecordingForOrganizer?': type('boolean').describe(
    'If true, enables the automatic recording for the event when organizer joins the call',
  ),
  'enableAutomaticTranscription?': type('boolean').describe(
    'If true, enables the automatic transcription for the event whenever someone joins the call',
  ),
  'disableTranscriptionForGuests?': type('boolean').describe(
    'If true, the guests will not be able to receive transcription of the meeting',
  ),
  'disableTranscriptionForOrganizer?': type('boolean').describe(
    'If true, the organizer will not be able to receive transcription of the meeting',
  ),
  'sendTranscriptionEmails?': type('boolean').describe(
    'Send emails with the transcription of the Cal Video after the meeting ends.',
  ),
}).configure({ ref: 'CalVideoSettings' })

export type CalVideoSettings = typeof CalVideoSettingsSchema.infer

export const CreateEventTypeInput20240614Schema = type({
  lengthInMinutes: 'number',
  'lengthInMinutesOptions?': type('string[]').describe(
    'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
  ),
  title: 'string',
  slug: 'string',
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
    ).or(UrlFieldInput20240614Schema),
  )
    .array()
    .describe(
      'Custom fields that can be added to the booking form when the event is booked by someone. By default booking form has name and email field.',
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
    "Cal video settings for the event type. Platform customers can't manage this property because currently we have no way of determining if managed user is a host or an attendee.",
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
  'showOptimizedSlots?': type('boolean').describe('Arrange time slots to optimize availability.'),
  'locations?': type(
    type(
      type(
        type(
          type(
            type(type(InputAddressLocation20240614Schema).or(InputLinkLocation20240614Schema)).or(
              InputIntegrationLocation20240614Schema,
            ),
          ).or(InputPhoneLocation20240614Schema),
        ).or(InputAttendeeAddressLocation20240614Schema),
      ).or(InputAttendeePhoneLocation20240614Schema),
    ).or(InputAttendeeDefinedLocation20240614Schema),
  )
    .array()
    .describe(
      'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
    ),
}).configure({ ref: 'CreateEventTypeInput_2024_06_14' })

export type CreateEventTypeInput20240614 = typeof CreateEventTypeInput20240614Schema.infer

export const OutputAddressLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `address`'),
  address: 'string',
  public: 'boolean',
}).configure({ ref: 'OutputAddressLocation_2024_06_14' })

export type OutputAddressLocation20240614 = typeof OutputAddressLocation20240614Schema.infer

export const OutputLinkLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `link`'),
  link: 'string',
  public: 'boolean',
}).configure({ ref: 'OutputLinkLocation_2024_06_14' })

export type OutputLinkLocation20240614 = typeof OutputLinkLocation20240614Schema.infer

export const OutputIntegrationLocation20240614Schema = type({
  type: type('string').describe('Only allowed value for type is `integration`'),
  integration: type.enumerated(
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
  ),
  'link?': 'string',
  'credentialId?': type('number').describe('Credential ID associated with the integration'),
}).configure({ ref: 'OutputIntegrationLocation_2024_06_14' })

export type OutputIntegrationLocation20240614 = typeof OutputIntegrationLocation20240614Schema.infer

export const OutputPhoneLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `phone`'),
  phone: 'string',
  public: 'boolean',
}).configure({ ref: 'OutputPhoneLocation_2024_06_14' })

export type OutputPhoneLocation20240614 = typeof OutputPhoneLocation20240614Schema.infer

export const OutputOrganizersDefaultAppLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `organizersDefaultApp`'),
}).configure({ ref: 'OutputOrganizersDefaultAppLocation_2024_06_14' })

export type OutputOrganizersDefaultAppLocation20240614 =
  typeof OutputOrganizersDefaultAppLocation20240614Schema.infer

export const OutputUnknownLocation20240614Schema = type({
  type: type('string').describe('only allowed value for type is `unknown`'),
  location: 'string',
}).configure({ ref: 'OutputUnknownLocation_2024_06_14' })

export type OutputUnknownLocation20240614 = typeof OutputUnknownLocation20240614Schema.infer

export const EmailDefaultFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `email`'),
  label: 'string',
  'required?': type({}).describe(
    'Can be set to false only for organization team event types and if you also pass booking field {type: "phone", slug: "attendeePhoneNumber", required: true, hidden: false, label: "whatever label"} of booking field type PhoneFieldInput_2024_06_14 - this is done\n      to enable phone only bookings where during the booking attendee can provide only their phone number and not provide email, so you must pass to the email booking field {hidden: true, required: false}.\n      If true show under event type settings but don\'t show this booking field in the Booker. If false show in both.',
  ),
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both. Can only be hidden\n      for organization team event types when also providing attendee phone number booking field.",
  ),
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&email=bob@gmail.com`,      the email field will be prefilled with this value and disabled. In case of Booker atom need to pass 'email' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{email: 'bob@gmail.com'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  isDefault: type({}).describe("This property is always true because it's a default field"),
  slug: 'string',
}).configure({ ref: 'EmailDefaultFieldOutput_2024_06_14' })

export type EmailDefaultFieldOutput20240614 = typeof EmailDefaultFieldOutput20240614Schema.infer

export const NameDefaultFieldOutput20240614Schema = type({
  type: type('string').describe(
    'only allowed value for type is `name`. Used for having 1 booking field for both first name and last name.',
  ),
  label: 'string',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&name=bob`,      the name field will be prefilled with this value and disabled. In case of Booker atom need to pass 'name' to defaultFormValues prop with the desired value e.g. `defaultFormValues={{name: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-fields",
  ),
  isDefault: type({}).describe("This property is always true because it's a default field"),
  slug: 'string',
  required: 'boolean',
}).configure({ ref: 'NameDefaultFieldOutput_2024_06_14' })

export type NameDefaultFieldOutput20240614 = typeof NameDefaultFieldOutput20240614Schema.infer

export const LocationDefaultFieldOutput20240614Schema = type({
  isDefault: type({}).describe("This property is always true because it's a default field"),
  slug: type('string').describe(
    'This booking field is returned only if the event type has more than one location. The purpose of this field is to allow the user to select the location where the event will take place.',
  ),
  type: 'string',
  required: 'boolean',
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  label: 'string',
}).configure({ ref: 'LocationDefaultFieldOutput_2024_06_14' })

export type LocationDefaultFieldOutput20240614 =
  typeof LocationDefaultFieldOutput20240614Schema.infer

export const RescheduleReasonDefaultFieldOutput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `rescheduleReason`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&rescheduleReason=busy`,      the reschedule reason field will be prefilled with this value and disabled.',
  ),
  isDefault: type({}).describe("This property is always true because it's a default field"),
  type: 'string',
}).configure({ ref: 'RescheduleReasonDefaultFieldOutput_2024_06_14' })

export type RescheduleReasonDefaultFieldOutput20240614 =
  typeof RescheduleReasonDefaultFieldOutput20240614Schema.infer

export const TitleDefaultFieldOutput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `title`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&title=masterclass`,      the title field will be prefilled with this value and disabled.',
  ),
  isDefault: type({}).describe("This property is always true because it's a default field"),
  type: 'string',
}).configure({ ref: 'TitleDefaultFieldOutput_2024_06_14' })

export type TitleDefaultFieldOutput20240614 = typeof TitleDefaultFieldOutput20240614Schema.infer

export const NotesDefaultFieldOutput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `notes`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&notes=hello`,      the notes field will be prefilled with this value and disabled.',
  ),
  isDefault: type({}).describe("This property is always true because it's a default field"),
  type: 'string',
}).configure({ ref: 'NotesDefaultFieldOutput_2024_06_14' })

export type NotesDefaultFieldOutput20240614 = typeof NotesDefaultFieldOutput20240614Schema.infer

export const GuestsDefaultFieldOutput20240614Schema = type({
  slug: type('string').describe('only allowed value for type is `guests`'),
  'required?': 'boolean',
  'hidden?': type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  'label?': 'string',
  'placeholder?': 'string',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if URL contains query parameter `&guests=lauris@cal.com`,      the guests field will be prefilled with this value and disabled.',
  ),
  isDefault: type({}).describe("This property is always true because it's a default field"),
  type: 'string',
}).configure({ ref: 'GuestsDefaultFieldOutput_2024_06_14' })

export type GuestsDefaultFieldOutput20240614 = typeof GuestsDefaultFieldOutput20240614Schema.infer

export const AddressFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `address`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `address` and the URL contains query parameter `&address=1234 Main St, London`,      the address field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{address: 'mainstreat 10, new york'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'AddressFieldOutput_2024_06_14' })

export type AddressFieldOutput20240614 = typeof AddressFieldOutput20240614Schema.infer

export const BooleanFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `boolean`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'BooleanFieldOutput_2024_06_14' })

export type BooleanFieldOutput20240614 = typeof BooleanFieldOutput20240614Schema.infer

export const CheckboxGroupFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `checkbox`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `notify` and the URL contains query parameter `&notify=true`,      the checkbox will be selected and the checkbox field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{notify: true}}`. See guide https://cal.com/docs/platform/guides/booking-field',
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'CheckboxGroupFieldOutput_2024_06_14' })

export type CheckboxGroupFieldOutput20240614 = typeof CheckboxGroupFieldOutput20240614Schema.infer

export const MultiEmailFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `multiemail`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `consultants` and the URL contains query parameter `&consultants=alice@gmail.com&consultants=bob@gmail.com`,      the these emails will be added and none more can be added. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{consultants: ['alice@gmail.com', 'bob@gmail.com']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'MultiEmailFieldOutput_2024_06_14' })

export type MultiEmailFieldOutput20240614 = typeof MultiEmailFieldOutput20240614Schema.infer

export const MultiSelectFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `multiselect`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and the URL contains query parameter `&language=en&language=it`,      the 'en' and 'it' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: ['en', 'it']}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'MultiSelectFieldOutput_2024_06_14' })

export type MultiSelectFieldOutput20240614 = typeof MultiSelectFieldOutput20240614Schema.infer

export const UrlFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `url`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `videourl` and the URL contains query parameter `&videourl=https://youtube.com/abc`the url field will be prefilled with this value and disabled.       In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{videourl: 'https://caltube.com/123'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'UrlFieldOutput_2024_06_14' })

export type UrlFieldOutput20240614 = typeof UrlFieldOutput20240614Schema.infer

export const NumberFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `number`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    'Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `calories` and the URL contains query parameter `&calories=3000`,      the number field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{calories: 3000}}`. See guide https://cal.com/docs/platform/guides/booking-field',
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'NumberFieldOutput_2024_06_14' })

export type NumberFieldOutput20240614 = typeof NumberFieldOutput20240614Schema.infer

export const PhoneFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `phone`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking. Special slug is `attendeePhoneNumber` - if you create\n      a phone input field with this slug for organization team event type you can create an organization team event type that can be booked using phone without requiring an email by setting {"type": "email", "required": false, "hidden": true} to the email booking field input in the request body.',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `phone` and the URL contains query parameter `&phone=1234567890`,      the phone field will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{phone: '+37122222222'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'PhoneFieldOutput_2024_06_14' })

export type PhoneFieldOutput20240614 = typeof PhoneFieldOutput20240614Schema.infer

export const RadioGroupFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `radio`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' radio button will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'RadioGroupFieldOutput_2024_06_14' })

export type RadioGroupFieldOutput20240614 = typeof RadioGroupFieldOutput20240614Schema.infer

export const SelectFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `select`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  options: 'string[]',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `language` and options of this select field are ['english', 'italian'] and the URL contains query parameter `&language=italian`,      the 'italian' will be selected and the select field will be disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{language: 'italian'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'SelectFieldOutput_2024_06_14' })

export type SelectFieldOutput20240614 = typeof SelectFieldOutput20240614Schema.infer

export const TextAreaFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `textarea`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `reflection` and the URL contains query parameter `&reflection=Today I shipped a feature`,      the text area will be prefilled with this value and disabled. In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value  e.g. `defaultFormValues={{reflection: 'Today i shipped a feature'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'TextAreaFieldOutput_2024_06_14' })

export type TextAreaFieldOutput20240614 = typeof TextAreaFieldOutput20240614Schema.infer

export const TextFieldOutput20240614Schema = type({
  type: type('string').describe('only allowed value for type is `text`'),
  slug: type('string').describe(
    'Unique identifier for the field in format `some-slug`. It is used to access response to this booking field during the booking',
  ),
  label: 'string',
  required: 'boolean',
  placeholder: 'string',
  'disableOnPrefill?': type('boolean').describe(
    "Disable this booking field if the URL contains query parameter with key equal to the slug and prefill it with the provided value.      For example, if the slug is `friend` and the URL contains query parameter `&friend=bob`,      the text field will be prefilled with this value and disabled.  In case of Booker atom need to pass slug you used for this booking field to defaultFormValues prop with the desired value e.g. `defaultFormValues={{friend: 'bob'}}`. See guide https://cal.com/docs/platform/guides/booking-field",
  ),
  hidden: type('boolean').describe(
    "If true show under event type settings but don't show this booking field in the Booker. If false show in both.",
  ),
  isDefault: type({}).describe(
    "This property is always false because it's not default field but custom field",
  ),
}).configure({ ref: 'TextFieldOutput_2024_06_14' })

export type TextFieldOutput20240614 = typeof TextFieldOutput20240614Schema.infer

export const BookerActiveBookingsLimitOutput20240614Schema = type({
  'maximumActiveBookings?': type('number').describe(
    'The maximum number of active bookings a booker can have for this event type.',
  ),
  'offerReschedule?': type('boolean').describe(
    'Whether to offer rescheduling the last active booking to the chosen time slot when limit is reached.',
  ),
}).configure({ ref: 'BookerActiveBookingsLimitOutput_2024_06_14' })

export type BookerActiveBookingsLimitOutput20240614 =
  typeof BookerActiveBookingsLimitOutput20240614Schema.infer

export const DisableCancellingOutput20240614Schema = type({
  'disabled?': type('boolean').describe(
    'If true, cancelling is always disabled for this event type.',
  ),
}).configure({ ref: 'DisableCancellingOutput_2024_06_14' })

export type DisableCancellingOutput20240614 = typeof DisableCancellingOutput20240614Schema.infer

export const DisableReschedulingOutput20240614Schema = type({
  'disabled?': type('boolean').describe(
    'If true, rescheduling is always disabled for this event type.',
  ),
  'minutesBefore?': type('number').describe(
    'Rescheduling is disabled when less than the specified number of minutes before the meeting.',
  ),
}).configure({ ref: 'DisableReschedulingOutput_2024_06_14' })

export type DisableReschedulingOutput20240614 = typeof DisableReschedulingOutput20240614Schema.infer

export const EventTypeOutput20240614Schema = type({
  id: 'number',
  lengthInMinutes: 'number',
  'lengthInMinutesOptions?': type('number[]').describe(
    'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
  ),
  title: 'string',
  slug: 'string',
  description: 'string',
  locations: type(
    type(
      type(
        type(
          type(type(OutputAddressLocation20240614Schema).or(OutputLinkLocation20240614Schema)).or(
            OutputIntegrationLocation20240614Schema,
          ),
        ).or(OutputPhoneLocation20240614Schema),
      ).or(OutputOrganizersDefaultAppLocation20240614Schema),
    ).or(OutputUnknownLocation20240614Schema),
  ).array(),
  bookingFields: type(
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
                                    type(
                                      type(NameDefaultFieldOutput20240614Schema).or(
                                        EmailDefaultFieldOutput20240614Schema,
                                      ),
                                    ).or(LocationDefaultFieldOutput20240614Schema),
                                  ).or(RescheduleReasonDefaultFieldOutput20240614Schema),
                                ).or(TitleDefaultFieldOutput20240614Schema),
                              ).or(NotesDefaultFieldOutput20240614Schema),
                            ).or(GuestsDefaultFieldOutput20240614Schema),
                          ).or(PhoneFieldOutput20240614Schema),
                        ).or(AddressFieldOutput20240614Schema),
                      ).or(TextFieldOutput20240614Schema),
                    ).or(NumberFieldOutput20240614Schema),
                  ).or(TextAreaFieldOutput20240614Schema),
                ).or(SelectFieldOutput20240614Schema),
              ).or(MultiSelectFieldOutput20240614Schema),
            ).or(MultiEmailFieldOutput20240614Schema),
          ).or(CheckboxGroupFieldOutput20240614Schema),
        ).or(RadioGroupFieldOutput20240614Schema),
      ).or(BooleanFieldOutput20240614Schema),
    ).or(UrlFieldOutput20240614Schema),
  ).array(),
  disableGuests: 'boolean',
  'slotInterval?': type(type({})).or('null'),
  'minimumBookingNotice?': 'number',
  'beforeEventBuffer?': 'number',
  'afterEventBuffer?': 'number',
  recurrence: type(Recurrence20240614Schema).or('null'),
  metadata: type({}),
  price: 'number',
  currency: 'string',
  lockTimeZoneToggleOnBookingPage: 'boolean',
  'seatsPerTimeSlot?': type(type({})).or('null'),
  forwardParamsSuccessRedirect: type(type({})).or('null'),
  successRedirectUrl: type(type({})).or('null'),
  isInstantEvent: 'boolean',
  'seatsShowAvailabilityCount?': 'boolean | null',
  scheduleId: 'number | null',
  'bookingLimitsCount?': type({}),
  'bookerActiveBookingsLimit?': BookerActiveBookingsLimitOutput20240614Schema,
  'onlyShowFirstAvailableSlot?': 'boolean',
  'bookingLimitsDuration?': type({}),
  'bookingWindow?': type(
    type(type(BusinessDaysWindow20240614Schema).or(CalendarDaysWindow20240614Schema)).or(
      RangeWindow20240614Schema,
    ),
  )
    .array()
    .describe('Limit how far in the future this event can be booked'),
  'bookerLayouts?': BookerLayouts20240614Schema,
  'confirmationPolicy?': type({}),
  'requiresBookerEmailVerification?': 'boolean',
  'hideCalendarNotes?': 'boolean',
  'color?': EventTypeColor20240614Schema,
  'seats?': Seats20240614Schema,
  'offsetStart?': 'number',
  'customName?': 'string',
  'destinationCalendar?': DestinationCalendar20240614Schema,
  'useDestinationCalendarEmail?': 'boolean',
  'hideCalendarEventDetails?': 'boolean',
  'hideOrganizerEmail?': type('boolean').describe(
    "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
  ),
  'calVideoSettings?': CalVideoSettingsSchema.describe('Cal video settings for the event type'),
  hidden: 'boolean',
  bookingRequiresAuthentication: type('boolean').describe(
    'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  ),
  'disableCancelling?': DisableCancellingOutput20240614Schema.describe(
    'Settings for disabling cancelling of this event type.',
  ),
  'disableRescheduling?': DisableReschedulingOutput20240614Schema.describe(
    'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
  ),
  'interfaceLanguage?': type('string | null').describe(
    'Set preferred language for the booking interface.',
  ),
  'allowReschedulingPastBookings?': type('boolean').describe(
    'Enabling this option allows for past events to be rescheduled.',
  ),
  'allowReschedulingCancelledBookings?': type('boolean | null').describe(
    'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
  ),
  'showOptimizedSlots?': type('boolean | null').describe(
    'Arrange time slots to optimize availability.',
  ),
  ownerId: 'number',
  users: 'string[]',
  bookingUrl: type('string.url').describe('Full URL to the booking page for this event type'),
}).configure({ ref: 'EventTypeOutput_2024_06_14' })

export type EventTypeOutput20240614 = typeof EventTypeOutput20240614Schema.infer

export const CreateEventTypeOutput20240614Schema = type({
  status: "'success' | 'error'",
  data: EventTypeOutput20240614Schema,
}).configure({ ref: 'CreateEventTypeOutput_2024_06_14' })

export type CreateEventTypeOutput20240614 = typeof CreateEventTypeOutput20240614Schema.infer

export const EventTypeTeamSchema = type({
  id: 'number',
  slug: 'string',
  bannerUrl: 'string',
  name: 'string',
  logoUrl: 'string',
  weekStart: 'string',
  brandColor: 'string',
  darkBrandColor: 'string',
  theme: 'string',
}).configure({ ref: 'EventTypeTeam' })

export type EventTypeTeam = typeof EventTypeTeamSchema.infer

export const TeamEventTypeOutput20240614Schema = type({
  id: 'number',
  lengthInMinutes: 'number',
  'lengthInMinutesOptions?': type('number[]').describe(
    'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
  ),
  title: 'string',
  slug: 'string',
  description: 'string',
  locations: type(
    type(
      type(
        type(
          type(type(OutputAddressLocation20240614Schema).or(OutputLinkLocation20240614Schema)).or(
            OutputIntegrationLocation20240614Schema,
          ),
        ).or(OutputPhoneLocation20240614Schema),
      ).or(OutputOrganizersDefaultAppLocation20240614Schema),
    ).or(OutputUnknownLocation20240614Schema),
  ).array(),
  bookingFields: type(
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
                                    type(
                                      type(NameDefaultFieldOutput20240614Schema).or(
                                        EmailDefaultFieldOutput20240614Schema,
                                      ),
                                    ).or(LocationDefaultFieldOutput20240614Schema),
                                  ).or(RescheduleReasonDefaultFieldOutput20240614Schema),
                                ).or(TitleDefaultFieldOutput20240614Schema),
                              ).or(NotesDefaultFieldOutput20240614Schema),
                            ).or(GuestsDefaultFieldOutput20240614Schema),
                          ).or(PhoneFieldOutput20240614Schema),
                        ).or(AddressFieldOutput20240614Schema),
                      ).or(TextFieldOutput20240614Schema),
                    ).or(NumberFieldOutput20240614Schema),
                  ).or(TextAreaFieldOutput20240614Schema),
                ).or(SelectFieldOutput20240614Schema),
              ).or(MultiSelectFieldOutput20240614Schema),
            ).or(MultiEmailFieldOutput20240614Schema),
          ).or(CheckboxGroupFieldOutput20240614Schema),
        ).or(RadioGroupFieldOutput20240614Schema),
      ).or(BooleanFieldOutput20240614Schema),
    ).or(UrlFieldOutput20240614Schema),
  ).array(),
  disableGuests: 'boolean',
  'slotInterval?': type(type({})).or('null'),
  'minimumBookingNotice?': 'number',
  'beforeEventBuffer?': 'number',
  'afterEventBuffer?': 'number',
  recurrence: type(Recurrence20240614Schema).or('null'),
  metadata: type({}),
  price: 'number',
  currency: 'string',
  lockTimeZoneToggleOnBookingPage: 'boolean',
  'seatsPerTimeSlot?': type(type({})).or('null'),
  forwardParamsSuccessRedirect: type(type({})).or('null'),
  successRedirectUrl: type(type({})).or('null'),
  isInstantEvent: 'boolean',
  'seatsShowAvailabilityCount?': 'boolean | null',
  scheduleId: 'number | null',
  'bookingLimitsCount?': type({}),
  'bookerActiveBookingsLimit?': BookerActiveBookingsLimitOutput20240614Schema,
  'onlyShowFirstAvailableSlot?': 'boolean',
  'bookingLimitsDuration?': type({}),
  'bookingWindow?': type(
    type(type(BusinessDaysWindow20240614Schema).or(CalendarDaysWindow20240614Schema)).or(
      RangeWindow20240614Schema,
    ),
  )
    .array()
    .describe('Limit how far in the future this event can be booked'),
  'bookerLayouts?': BookerLayouts20240614Schema,
  'confirmationPolicy?': type({}),
  'requiresBookerEmailVerification?': 'boolean',
  'hideCalendarNotes?': 'boolean',
  'color?': EventTypeColor20240614Schema,
  'seats?': Seats20240614Schema,
  'offsetStart?': 'number',
  'customName?': 'string',
  'destinationCalendar?': DestinationCalendar20240614Schema,
  'useDestinationCalendarEmail?': 'boolean',
  'hideCalendarEventDetails?': 'boolean',
  'hideOrganizerEmail?': type('boolean').describe(
    "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
  ),
  'calVideoSettings?': CalVideoSettingsSchema.describe('Cal video settings for the event type'),
  hidden: 'boolean',
  bookingRequiresAuthentication: type('boolean').describe(
    'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
  ),
  'disableCancelling?': DisableCancellingOutput20240614Schema.describe(
    'Settings for disabling cancelling of this event type.',
  ),
  'disableRescheduling?': DisableReschedulingOutput20240614Schema.describe(
    'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
  ),
  'interfaceLanguage?': type('string | null').describe(
    'Set preferred language for the booking interface.',
  ),
  'allowReschedulingPastBookings?': type('boolean').describe(
    'Enabling this option allows for past events to be rescheduled.',
  ),
  'allowReschedulingCancelledBookings?': type('boolean | null').describe(
    'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
  ),
  'showOptimizedSlots?': type('boolean | null').describe(
    'Arrange time slots to optimize availability.',
  ),
  teamId: 'number',
  'ownerId?': type(type({})).or('null'),
  'parentEventTypeId?': type(type({}))
    .or('null')
    .describe(
      'For managed event types, parent event type is the event type that this event type is based on',
    ),
  hosts: 'string[]',
  'assignAllTeamMembers?': 'boolean',
  schedulingType: "'roundRobin' | 'collective' | 'managed'",
  team: EventTypeTeamSchema,
  'emailSettings?': EmailSettings20240614Schema.describe(
    'Email settings for this event type. Only available for organization team event types.',
  ),
  'rescheduleWithSameRoundRobinHost?': type('boolean').describe(
    'Rescheduled events will be assigned to the same host as initially scheduled.',
  ),
}).configure({ ref: 'TeamEventTypeOutput_2024_06_14' })

export type TeamEventTypeOutput20240614 = typeof TeamEventTypeOutput20240614Schema.infer

export const GetEventTypeOutput20240614Schema = type({
  status: "'success' | 'error'",
  data: type(EventTypeOutput20240614Schema).or(TeamEventTypeOutput20240614Schema),
}).configure({ ref: 'GetEventTypeOutput_2024_06_14' })

export type GetEventTypeOutput20240614 = typeof GetEventTypeOutput20240614Schema.infer

export const GetEventTypesOutput20240614Schema = type({
  status: "'success' | 'error'",
  data: type(EventTypeOutput20240614Schema).array(),
}).configure({ ref: 'GetEventTypesOutput_2024_06_14' })

export type GetEventTypesOutput20240614 = typeof GetEventTypesOutput20240614Schema.infer

export const UpdateEventTypeInput20240614Schema = type({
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
  'calVideoSettings?': CalVideoSettingsSchema.describe('Cal video settings for the event type'),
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
  'showOptimizedSlots?': type('boolean').describe('Arrange time slots to optimize availability.'),
  'locations?': type(
    type(
      type(
        type(
          type(
            type(type(InputAddressLocation20240614Schema).or(InputLinkLocation20240614Schema)).or(
              InputIntegrationLocation20240614Schema,
            ),
          ).or(InputPhoneLocation20240614Schema),
        ).or(InputAttendeeAddressLocation20240614Schema),
      ).or(InputAttendeePhoneLocation20240614Schema),
    ).or(InputAttendeeDefinedLocation20240614Schema),
  )
    .array()
    .describe(
      'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
    ),
}).configure({ ref: 'UpdateEventTypeInput_2024_06_14' })

export type UpdateEventTypeInput20240614 = typeof UpdateEventTypeInput20240614Schema.infer

export const UpdateEventTypeOutput20240614Schema = type({
  status: "'success' | 'error'",
  data: EventTypeOutput20240614Schema,
}).configure({ ref: 'UpdateEventTypeOutput_2024_06_14' })

export type UpdateEventTypeOutput20240614 = typeof UpdateEventTypeOutput20240614Schema.infer

export const DeleteData20240614Schema = type({
  id: 'number',
  lengthInMinutes: 'number',
  title: 'string',
  slug: 'string',
}).configure({ ref: 'DeleteData_2024_06_14' })

export type DeleteData20240614 = typeof DeleteData20240614Schema.infer

export const DeleteEventTypeOutput20240614Schema = type({
  status: "'success' | 'error'",
  data: DeleteData20240614Schema,
}).configure({ ref: 'DeleteEventTypeOutput_2024_06_14' })

export type DeleteEventTypeOutput20240614 = typeof DeleteEventTypeOutput20240614Schema.infer

export const SelectedCalendarsInputDtoSchema = type({
  integration: 'string',
  externalId: 'string',
  credentialId: 'number',
  'delegationCredentialId?': 'string',
}).configure({ ref: 'SelectedCalendarsInputDto' })

export type SelectedCalendarsInputDto = typeof SelectedCalendarsInputDtoSchema.infer

export const SelectedCalendarOutputDtoSchema = type({
  userId: 'number',
  integration: 'string',
  externalId: 'string',
  credentialId: 'number | null',
}).configure({ ref: 'SelectedCalendarOutputDto' })

export type SelectedCalendarOutputDto = typeof SelectedCalendarOutputDtoSchema.infer

export const SelectedCalendarOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: SelectedCalendarOutputDtoSchema,
}).configure({ ref: 'SelectedCalendarOutputResponseDto' })

export type SelectedCalendarOutputResponseDto = typeof SelectedCalendarOutputResponseDtoSchema.infer

export const StripConnectOutputDtoSchema = type({ authUrl: 'string' }).configure({
  ref: 'StripConnectOutputDto',
})

export type StripConnectOutputDto = typeof StripConnectOutputDtoSchema.infer

export const StripConnectOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: StripConnectOutputDtoSchema,
}).configure({ ref: 'StripConnectOutputResponseDto' })

export type StripConnectOutputResponseDto = typeof StripConnectOutputResponseDtoSchema.infer

export const StripCredentialsSaveOutputResponseDtoSchema = type({ url: 'string' }).configure({
  ref: 'StripCredentialsSaveOutputResponseDto',
})

export type StripCredentialsSaveOutputResponseDto =
  typeof StripCredentialsSaveOutputResponseDtoSchema.infer

export const StripCredentialsCheckOutputResponseDtoSchema = type({ status: type({}) }).configure({
  ref: 'StripCredentialsCheckOutputResponseDto',
})

export type StripCredentialsCheckOutputResponseDto =
  typeof StripCredentialsCheckOutputResponseDtoSchema.infer

export const ScheduleAvailabilityInput20240611Schema = type({
  days: type("'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'")
    .array()
    .describe('Array of days when schedule is active.'),
  startTime: type('string').describe('startTime must be a valid time in format HH:MM e.g. 08:00'),
  endTime: type('string').describe('endTime must be a valid time in format HH:MM e.g. 15:00'),
}).configure({ ref: 'ScheduleAvailabilityInput_2024_06_11' })

export type ScheduleAvailabilityInput20240611 = typeof ScheduleAvailabilityInput20240611Schema.infer

export const ScheduleOverrideInput20240611Schema = type({
  date: 'string',
  startTime: type('string').describe('startTime must be a valid time in format HH:MM e.g. 12:00'),
  endTime: type('string').describe('endTime must be a valid time in format HH:MM e.g. 13:00'),
}).configure({ ref: 'ScheduleOverrideInput_2024_06_11' })

export type ScheduleOverrideInput20240611 = typeof ScheduleOverrideInput20240611Schema.infer

export const CreateScheduleInput20240611Schema = type({
  name: 'string',
  timeZone: type('string').describe(
    'Timezone is used to calculate available times when an event using the schedule is booked.',
  ),
  'availability?': type(ScheduleAvailabilityInput20240611Schema)
    .array()
    .describe(
      'Each object contains days and times when the user is available. If not passed, the default availability is Monday to Friday from 09:00 to 17:00.',
    ),
  isDefault: type('boolean').describe(
    'Each user should have 1 default schedule. If you specified `timeZone` when creating managed user, then the default schedule will be created with that timezone.\n    Default schedule means that if an event type is not tied to a specific schedule then the default schedule is used.',
  ),
  'overrides?': type(ScheduleOverrideInput20240611Schema)
    .array()
    .describe('Need to change availability for a specific date? Add an override.'),
}).configure({ ref: 'CreateScheduleInput_2024_06_11' })

export type CreateScheduleInput20240611 = typeof CreateScheduleInput20240611Schema.infer

export const ScheduleOutput20240611Schema = type({
  id: 'number',
  ownerId: 'number',
  name: 'string',
  timeZone: 'string',
  availability: type(ScheduleAvailabilityInput20240611Schema).array(),
  isDefault: 'boolean',
  overrides: type(ScheduleOverrideInput20240611Schema).array(),
}).configure({ ref: 'ScheduleOutput_2024_06_11' })

export type ScheduleOutput20240611 = typeof ScheduleOutput20240611Schema.infer

export const CreateScheduleOutput20240611Schema = type({
  status: "'success' | 'error'",
  data: ScheduleOutput20240611Schema,
}).configure({ ref: 'CreateScheduleOutput_2024_06_11' })

export type CreateScheduleOutput20240611 = typeof CreateScheduleOutput20240611Schema.infer

export const GetDefaultScheduleOutput20240611Schema = type({
  status: "'success' | 'error'",
  data: ScheduleOutput20240611Schema,
}).configure({ ref: 'GetDefaultScheduleOutput_2024_06_11' })

export type GetDefaultScheduleOutput20240611 = typeof GetDefaultScheduleOutput20240611Schema.infer

export const GetScheduleOutput20240611Schema = type({
  status: "'success' | 'error'",
  data: type(ScheduleOutput20240611Schema).or('null'),
  'error?': type({}),
}).configure({ ref: 'GetScheduleOutput_2024_06_11' })

export type GetScheduleOutput20240611 = typeof GetScheduleOutput20240611Schema.infer

export const GetSchedulesOutput20240611Schema = type({
  status: "'success' | 'error'",
  data: type(ScheduleOutput20240611Schema).array(),
  'error?': type({}),
}).configure({ ref: 'GetSchedulesOutput_2024_06_11' })

export type GetSchedulesOutput20240611 = typeof GetSchedulesOutput20240611Schema.infer

export const UpdateScheduleInput20240611Schema = type({
  'name?': 'string',
  'timeZone?': 'string',
  'availability?': type(ScheduleAvailabilityInput20240611Schema).array(),
  'isDefault?': 'boolean',
  'overrides?': type(ScheduleOverrideInput20240611Schema).array(),
}).configure({ ref: 'UpdateScheduleInput_2024_06_11' })

export type UpdateScheduleInput20240611 = typeof UpdateScheduleInput20240611Schema.infer

export const UpdateScheduleOutput20240611Schema = type({
  status: "'success' | 'error'",
  data: ScheduleOutput20240611Schema,
  'error?': type({}),
}).configure({ ref: 'UpdateScheduleOutput_2024_06_11' })

export type UpdateScheduleOutput20240611 = typeof UpdateScheduleOutput20240611Schema.infer

export const DeleteScheduleOutput20240611Schema = type({ status: "'success' | 'error'" }).configure(
  { ref: 'DeleteScheduleOutput_2024_06_11' },
)

export type DeleteScheduleOutput20240611 = typeof DeleteScheduleOutput20240611Schema.infer

export const CreatePrivateLinkInputSchema = type({
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date for time-based links'),
  'maxUsageCount?': type('number >= 1').describe(
    'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
  ),
}).configure({ ref: 'CreatePrivateLinkInput' })

export type CreatePrivateLinkInput = typeof CreatePrivateLinkInputSchema.infer

export const TimeBasedPrivateLinkOutputSchema = type({
  linkId: type('string').describe('The private link ID'),
  eventTypeId: type('number').describe('Event type ID this link belongs to'),
  isExpired: type('boolean').describe('Whether the link is currently expired'),
  bookingUrl: type('string.url').describe('Full booking URL for this private link'),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date for this time-based link'),
}).configure({ ref: 'TimeBasedPrivateLinkOutput' })

export type TimeBasedPrivateLinkOutput = typeof TimeBasedPrivateLinkOutputSchema.infer

export const UsageBasedPrivateLinkOutputSchema = type({
  linkId: type('string').describe('The private link ID'),
  eventTypeId: type('number').describe('Event type ID this link belongs to'),
  isExpired: type('boolean').describe('Whether the link is currently expired'),
  bookingUrl: type('string.url').describe('Full booking URL for this private link'),
  maxUsageCount: type('number').describe('Maximum number of times this link can be used'),
  usageCount: type('number').describe('Current usage count for this link'),
}).configure({ ref: 'UsageBasedPrivateLinkOutput' })

export type UsageBasedPrivateLinkOutput = typeof UsageBasedPrivateLinkOutputSchema.infer

export const CreatePrivateLinkOutputSchema = type({
  status: type('string').describe('Response status'),
  data: type(TimeBasedPrivateLinkOutputSchema)
    .or(UsageBasedPrivateLinkOutputSchema)
    .describe('Created private link data (either time-based or usage-based)'),
}).configure({ ref: 'CreatePrivateLinkOutput' })

export type CreatePrivateLinkOutput = typeof CreatePrivateLinkOutputSchema.infer

export const GetPrivateLinksOutputSchema = type({
  status: type('string').describe('Response status'),
  data: type(type(TimeBasedPrivateLinkOutputSchema).or(UsageBasedPrivateLinkOutputSchema))
    .array()
    .describe('Array of private links for the event type (mix of time-based and usage-based)'),
}).configure({ ref: 'GetPrivateLinksOutput' })

export type GetPrivateLinksOutput = typeof GetPrivateLinksOutputSchema.infer

export const UpdatePrivateLinkBodySchema = type({
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('New expiration date for time-based links'),
  'maxUsageCount?': type('number >= 1').describe(
    'New maximum number of times the link can be used',
  ),
}).configure({ ref: 'UpdatePrivateLinkBody' })

export type UpdatePrivateLinkBody = typeof UpdatePrivateLinkBodySchema.infer

export const UpdatePrivateLinkOutputSchema = type({
  status: type('string').describe('Response status'),
  data: type(TimeBasedPrivateLinkOutputSchema)
    .or(UsageBasedPrivateLinkOutputSchema)
    .describe('Updated private link data (either time-based or usage-based)'),
}).configure({ ref: 'UpdatePrivateLinkOutput' })

export type UpdatePrivateLinkOutput = typeof UpdatePrivateLinkOutputSchema.infer

export const DeletePrivateLinkOutputSchema = type({
  status: type('string').describe('Response status'),
  data: type({ 'linkId?': 'string', 'message?': 'string' }).describe('Deleted link information'),
}).configure({ ref: 'DeletePrivateLinkOutput' })

export type DeletePrivateLinkOutput = typeof DeletePrivateLinkOutputSchema.infer

export const MeOrgOutputSchema = type({ isPlatform: 'boolean', id: 'number' }).configure({
  ref: 'MeOrgOutput',
})

export type MeOrgOutput = typeof MeOrgOutputSchema.infer

export const MeOutputSchema = type({
  id: 'number',
  username: 'string',
  email: 'string',
  name: 'string | null',
  avatarUrl: 'string | null',
  bio: 'string | null',
  timeFormat: 'number',
  defaultScheduleId: 'number | null',
  weekStart: 'string',
  timeZone: 'string',
  organizationId: 'number | null',
  'organization?': MeOrgOutputSchema,
}).configure({ ref: 'MeOutput' })

export type MeOutput = typeof MeOutputSchema.infer

export const GetMeOutputSchema = type({
  status: "'success' | 'error'",
  data: MeOutputSchema,
}).configure({ ref: 'GetMeOutput' })

export type GetMeOutput = typeof GetMeOutputSchema.infer

export const UpdateMeOutputSchema = type({
  status: "'success' | 'error'",
  data: MeOutputSchema,
}).configure({ ref: 'UpdateMeOutput' })

export type UpdateMeOutput = typeof UpdateMeOutputSchema.infer

export const CreateIcsFeedInputDtoSchema = type({
  urls: type('string[]').describe('An array of ICS URLs'),
  'readOnly?': type('boolean').describe('Whether to allowing writing to the calendar or not'),
}).configure({ ref: 'CreateIcsFeedInputDto' })

export type CreateIcsFeedInputDto = typeof CreateIcsFeedInputDtoSchema.infer

export const CreateIcsFeedOutputSchema = type({
  id: type('number').describe('The id of the calendar credential'),
  type: type('string').describe('The type of the calendar'),
  userId: type('number.integer | null').describe(
    'The user id of the user that created the calendar',
  ),
  teamId: type('number.integer | null').describe(
    'The team id of the user that created the calendar',
  ),
  appId: type('string | null').describe('The slug of the calendar'),
  invalid: type('boolean | null').describe('Whether the calendar credentials are valid or not'),
}).configure({ ref: 'CreateIcsFeedOutput' })

export type CreateIcsFeedOutput = typeof CreateIcsFeedOutputSchema.infer

export const CreateIcsFeedOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: CreateIcsFeedOutputSchema,
}).configure({ ref: 'CreateIcsFeedOutputResponseDto' })

export type CreateIcsFeedOutputResponseDto = typeof CreateIcsFeedOutputResponseDtoSchema.infer

export const BusyTimesOutputSchema = type({
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'source?': 'string | null',
}).configure({ ref: 'BusyTimesOutput' })

export type BusyTimesOutput = typeof BusyTimesOutputSchema.infer

export const GetBusyTimesOutputSchema = type({
  status: "'success' | 'error'",
  data: type(BusyTimesOutputSchema).array(),
}).configure({ ref: 'GetBusyTimesOutput' })

export type GetBusyTimesOutput = typeof GetBusyTimesOutputSchema.infer

export const IntegrationSchema = type({
  'appData?': type(type({})).or('null'),
  'dirName?': 'string',
  '__template?': 'string',
  name: 'string',
  description: 'string',
  'installed?': 'boolean',
  type: 'string',
  'title?': 'string',
  variant: 'string',
  'category?': 'string',
  categories: 'string[]',
  logo: 'string',
  publisher: 'string',
  slug: 'string',
  url: 'string',
  email: 'string',
  locationOption: type(type({})).or('null'),
}).configure({ ref: 'Integration' })

export type Integration = typeof IntegrationSchema.infer

export const PrimarySchema = type({
  externalId: 'string',
  'integration?': 'string',
  'name?': 'string',
  primary: 'boolean | null',
  readOnly: 'boolean',
  'email?': 'string',
  isSelected: 'boolean',
  credentialId: 'number',
  'delegationCredentialId?': 'string | null',
}).configure({ ref: 'Primary' })

export type Primary = typeof PrimarySchema.infer

export const CalendarSchema = type({
  externalId: 'string',
  'integration?': 'string',
  'name?': 'string',
  'primary?': 'boolean | null',
  readOnly: 'boolean',
  'email?': 'string',
  isSelected: 'boolean',
  credentialId: 'number',
  'delegationCredentialId?': 'string | null',
}).configure({ ref: 'Calendar' })

export type Calendar = typeof CalendarSchema.infer

export const ConnectedCalendarSchema = type({
  integration: IntegrationSchema,
  credentialId: 'number',
  'delegationCredentialId?': 'string | null',
  'primary?': PrimarySchema,
  'calendars?': type(CalendarSchema).array(),
}).configure({ ref: 'ConnectedCalendar' })

export type ConnectedCalendar = typeof ConnectedCalendarSchema.infer

export const DestinationCalendarSchema = type({
  id: type({}),
  integration: 'string',
  externalId: 'string',
  primaryEmail: 'string | null',
  userId: 'number | null',
  eventTypeId: 'number | null',
  credentialId: 'number | null',
  'delegationCredentialId?': 'string | null',
  'name?': 'string | null',
  'primary?': 'boolean',
  'readOnly?': 'boolean',
  'email?': 'string',
  'integrationTitle?': 'string',
}).configure({ ref: 'DestinationCalendar' })

export type DestinationCalendar = typeof DestinationCalendarSchema.infer

export const ConnectedCalendarsDataSchema = type({
  connectedCalendars: type(ConnectedCalendarSchema).array(),
  destinationCalendar: DestinationCalendarSchema,
}).configure({ ref: 'ConnectedCalendarsData' })

export type ConnectedCalendarsData = typeof ConnectedCalendarsDataSchema.infer

export const ConnectedCalendarsOutputSchema = type({
  status: "'success' | 'error'",
  data: ConnectedCalendarsDataSchema,
}).configure({ ref: 'ConnectedCalendarsOutput' })

export type ConnectedCalendarsOutput = typeof ConnectedCalendarsOutputSchema.infer

export const CreateCalendarCredentialsInputSchema = type({
  username: 'string',
  password: 'string',
}).configure({ ref: 'CreateCalendarCredentialsInput' })

export type CreateCalendarCredentialsInput = typeof CreateCalendarCredentialsInputSchema.infer

export const DeleteCalendarCredentialsInputBodyDtoSchema = type({
  id: type('number.integer').describe(
    'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
  ),
}).configure({ ref: 'DeleteCalendarCredentialsInputBodyDto' })

export type DeleteCalendarCredentialsInputBodyDto =
  typeof DeleteCalendarCredentialsInputBodyDtoSchema.infer

export const DeletedCalendarCredentialsOutputDtoSchema = type({
  id: 'number',
  type: 'string',
  userId: 'number | null',
  teamId: 'number | null',
  appId: 'string | null',
  invalid: 'boolean | null',
}).configure({ ref: 'DeletedCalendarCredentialsOutputDto' })

export type DeletedCalendarCredentialsOutputDto =
  typeof DeletedCalendarCredentialsOutputDtoSchema.infer

export const DeletedCalendarCredentialsOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: DeletedCalendarCredentialsOutputDtoSchema,
}).configure({ ref: 'DeletedCalendarCredentialsOutputResponseDto' })

export type DeletedCalendarCredentialsOutputResponseDto =
  typeof DeletedCalendarCredentialsOutputResponseDtoSchema.infer

export const BookingInputAddressLocation20240813Schema = type({
  type: type('string').describe(
    'only allowed value for type is `address` - it refers to address defined by the organizer.',
  ),
}).configure({ ref: 'BookingInputAddressLocation_2024_08_13' })

export type BookingInputAddressLocation20240813 =
  typeof BookingInputAddressLocation20240813Schema.infer

export const BookingInputAttendeeAddressLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `attendeeAddress`'),
  address: 'string',
}).configure({ ref: 'BookingInputAttendeeAddressLocation_2024_08_13' })

export type BookingInputAttendeeAddressLocation20240813 =
  typeof BookingInputAttendeeAddressLocation20240813Schema.infer

export const BookingInputAttendeeDefinedLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `attendeeDefined`'),
  location: 'string',
}).configure({ ref: 'BookingInputAttendeeDefinedLocation_2024_08_13' })

export type BookingInputAttendeeDefinedLocation20240813 =
  typeof BookingInputAttendeeDefinedLocation20240813Schema.infer

export const BookingInputAttendeePhoneLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `attendeePhone`'),
  phone: 'string',
}).configure({ ref: 'BookingInputAttendeePhoneLocation_2024_08_13' })

export type BookingInputAttendeePhoneLocation20240813 =
  typeof BookingInputAttendeePhoneLocation20240813Schema.infer

export const BookingInputIntegrationLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `integration`'),
  integration: type.enumerated(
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
  ),
}).configure({ ref: 'BookingInputIntegrationLocation_2024_08_13' })

export type BookingInputIntegrationLocation20240813 =
  typeof BookingInputIntegrationLocation20240813Schema.infer

export const BookingInputLinkLocation20240813Schema = type({
  type: type('string').describe(
    'only allowed value for type is `link` - it refers to link defined by the organizer.',
  ),
}).configure({ ref: 'BookingInputLinkLocation_2024_08_13' })

export type BookingInputLinkLocation20240813 = typeof BookingInputLinkLocation20240813Schema.infer

export const BookingInputPhoneLocation20240813Schema = type({
  type: type('string').describe(
    'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
  ),
}).configure({ ref: 'BookingInputPhoneLocation_2024_08_13' })

export type BookingInputPhoneLocation20240813 = typeof BookingInputPhoneLocation20240813Schema.infer

export const BookingInputOrganizersDefaultAppLocation20240813Schema = type({
  type: type('string').describe(
    'only available for team event types and the only allowed value for type is `organizersDefaultApp` - it refers to the default app defined by the organizer.',
  ),
}).configure({ ref: 'BookingInputOrganizersDefaultAppLocation_2024_08_13' })

export type BookingInputOrganizersDefaultAppLocation20240813 =
  typeof BookingInputOrganizersDefaultAppLocation20240813Schema.infer

export const ValidateBookingLocation20240813Schema = type({}).configure({
  ref: 'ValidateBookingLocation_2024_08_13',
})

export type ValidateBookingLocation20240813 = typeof ValidateBookingLocation20240813Schema.infer

export const CreateBookingAttendeeSchema = type({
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
  'email?': type('string').describe('The email of the attendee.'),
}).configure({ ref: 'CreateBookingAttendee' })

export type CreateBookingAttendee = typeof CreateBookingAttendeeSchema.infer

export const RoutingSchema = type({
  responseId: type('number').describe(
    'The ID of the routing form response that determined this booking assignment.',
  ),
  teamMemberIds: type('number[]').describe(
    'Array of team member IDs that were routed to handle this booking.',
  ),
  'teamMemberEmail?': type('string').describe(
    'The email of the team member assigned to handle this booking.',
  ),
  'skipContactOwner?': type('boolean').describe(
    'Whether to skip contact owner assignment from CRM integration.',
  ),
  'crmAppSlug?': type('string').describe('The CRM application slug for integration.'),
  'crmOwnerRecordType?': type('string').describe(
    'The CRM owner record type for contact assignment.',
  ),
}).configure({ ref: 'Routing' })

export type Routing = typeof RoutingSchema.infer

export const CreateBookingInput20240813Schema = type({
  start: type('string').describe(
    'The start time of the booking in ISO 8601 format in UTC timezone.',
  ),
  attendee: CreateBookingAttendeeSchema.describe("The attendee's details."),
  'bookingFieldsResponses?': type({}).describe(
    'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
  ),
  'eventTypeId?': type('number').describe(
    'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
  ),
  'eventTypeSlug?': type('string').describe(
    'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
  ),
  'username?': type('string').describe(
    'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
  ),
  'teamSlug?': type('string').describe(
    'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
  ),
  'organizationSlug?': type('string').describe(
    'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
  ),
  'guests?': type('string[]').describe('An optional list of guest emails attending the event.'),
  'meetingUrl?': type('string').describe(
    "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
  ),
  'location?': type(
    type(
      type(
        type(
          type(
            type(
              type(BookingInputAddressLocation20240813Schema).or(
                BookingInputAttendeeAddressLocation20240813Schema,
              ),
            ).or(BookingInputAttendeeDefinedLocation20240813Schema),
          ).or(BookingInputAttendeePhoneLocation20240813Schema),
        ).or(BookingInputIntegrationLocation20240813Schema),
      ).or(BookingInputLinkLocation20240813Schema),
    ).or(BookingInputPhoneLocation20240813Schema),
  )
    .or(BookingInputOrganizersDefaultAppLocation20240813Schema)
    .describe(
      'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    ),
  'metadata?': type({}).describe(
    'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
  ),
  'lengthInMinutes?': type('number').describe(
    'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
  ),
  'routing?': RoutingSchema.describe(
    'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
  ),
  'emailVerificationCode?': type('string').describe(
    'Email verification code required when event type has email verification enabled.',
  ),
}).configure({ ref: 'CreateBookingInput_2024_08_13' })

export type CreateBookingInput20240813 = typeof CreateBookingInput20240813Schema.infer

export const CreateRecurringBookingInput20240813Schema = type({
  start: type('string').describe(
    'The start time of the booking in ISO 8601 format in UTC timezone.',
  ),
  attendee: CreateBookingAttendeeSchema.describe("The attendee's details."),
  'bookingFieldsResponses?': type({}).describe(
    'Booking field responses consisting of an object with booking field slug as keys and user response as values for custom booking fields added by you.',
  ),
  'eventTypeId?': type('number').describe(
    'The ID of the event type that is booked. Required unless eventTypeSlug and username are provided as an alternative to identifying the event type.',
  ),
  'eventTypeSlug?': type('string').describe(
    'The slug of the event type. Required along with username / teamSlug and optionally organizationSlug if eventTypeId is not provided.',
  ),
  'username?': type('string').describe(
    'The username of the event owner. Required along with eventTypeSlug and optionally organizationSlug if eventTypeId is not provided.',
  ),
  'teamSlug?': type('string').describe(
    'Team slug for team that owns event type for which slots are fetched. Required along with eventTypeSlug and optionally organizationSlug if the team is part of organization',
  ),
  'organizationSlug?': type('string').describe(
    'The organization slug. Optional, only used when booking with eventTypeSlug + username or eventTypeSlug + teamSlug.',
  ),
  'guests?': type('string[]').describe('An optional list of guest emails attending the event.'),
  'meetingUrl?': type('string').describe(
    "Deprecated - use 'location' instead. Meeting URL just for this booking. Displayed in email and calendar event. If not provided then cal video link will be generated.",
  ),
  'location?': type(
    type(
      type(
        type(
          type(
            type(
              type(BookingInputAddressLocation20240813Schema).or(
                BookingInputAttendeeAddressLocation20240813Schema,
              ),
            ).or(BookingInputAttendeeDefinedLocation20240813Schema),
          ).or(BookingInputAttendeePhoneLocation20240813Schema),
        ).or(BookingInputIntegrationLocation20240813Schema),
      ).or(BookingInputLinkLocation20240813Schema),
    ).or(BookingInputPhoneLocation20240813Schema),
  )
    .or(BookingInputOrganizersDefaultAppLocation20240813Schema)
    .describe(
      'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
    ),
  'metadata?': type({}).describe(
    'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and string values up to 500 characters.',
  ),
  'lengthInMinutes?': type('number').describe(
    'If it is an event type that has multiple possible lengths that attendee can pick from, you can pass the desired booking length here.\n    If not provided then event type default length will be used for the booking.',
  ),
  'routing?': RoutingSchema.describe(
    'Routing information from routing forms that determined the booking assignment. Both responseId and teamMemberIds are required if provided.',
  ),
  'emailVerificationCode?': type('string').describe(
    'Email verification code required when event type has email verification enabled.',
  ),
  'recurrenceCount?': type('number').describe(
    "The number of recurrences. If not provided then event type recurrence count will be used. Can't be more than\n    event type recurrence count",
  ),
}).configure({ ref: 'CreateRecurringBookingInput_2024_08_13' })

export type CreateRecurringBookingInput20240813 =
  typeof CreateRecurringBookingInput20240813Schema.infer

export const BookingHostSchema = type({
  id: 'number',
  name: 'string',
  email: 'string',
  displayEmail: type('string').describe('Clean email for display purposes'),
  username: 'string',
  timeZone: 'string',
}).configure({ ref: 'BookingHost' })

export type BookingHost = typeof BookingHostSchema.infer

export const EventTypeSchema = type({ id: 'number', slug: 'string' }).configure({
  ref: 'EventType',
})

export type EventType = typeof EventTypeSchema.infer

export const BookingAttendeeSchema = type({
  name: 'string',
  email: 'string',
  displayEmail: type('string').describe('Clean email for display purposes'),
  timeZone: 'string',
  'language?': type.enumerated(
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
  absent: 'boolean',
  'phoneNumber?': 'string',
}).configure({ ref: 'BookingAttendee' })

export type BookingAttendee = typeof BookingAttendeeSchema.infer

export const BookingOutput20240813Schema = type({
  id: 'number',
  uid: 'string',
  title: 'string',
  description: 'string',
  hosts: type(BookingHostSchema).array(),
  status: "'cancelled' | 'accepted' | 'rejected' | 'pending'",
  'cancellationReason?': 'string',
  'cancelledByEmail?': 'string',
  'reschedulingReason?': 'string',
  'rescheduledByEmail?': 'string',
  'rescheduledFromUid?': type('string').describe(
    'UID of the previous booking from which this booking was rescheduled.',
  ),
  'rescheduledToUid?': type('string').describe(
    'UID of the new booking to which this booking was rescheduled.',
  ),
  start: 'string',
  end: 'string',
  duration: 'number',
  eventTypeId: type('number').describe(
    "Deprecated - rely on 'eventType' object containing the id instead.",
  ),
  eventType: EventTypeSchema,
  'meetingUrl?': type('string').describe("Deprecated - rely on 'location' field instead."),
  location: 'string',
  absentHost: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
  'metadata?': type({}),
  'rating?': 'number',
  'icsUid?': type('string').describe('UID of ICS event.'),
  attendees: type(BookingAttendeeSchema).array(),
  'guests?': 'string[]',
  bookingFieldsResponses: type({}).describe(
    'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
  ),
}).configure({ ref: 'BookingOutput_2024_08_13' })

export type BookingOutput20240813 = typeof BookingOutput20240813Schema.infer

export const RecurringBookingOutput20240813Schema = type({
  id: 'number',
  uid: 'string',
  title: 'string',
  description: 'string',
  hosts: type(BookingHostSchema).array(),
  status: "'cancelled' | 'accepted' | 'rejected' | 'pending'",
  'cancellationReason?': 'string',
  'cancelledByEmail?': 'string',
  'reschedulingReason?': 'string',
  'rescheduledByEmail?': 'string',
  'rescheduledFromUid?': type('string').describe(
    'UID of the previous booking from which this booking was rescheduled.',
  ),
  'rescheduledToUid?': type('string').describe(
    'UID of the new booking to which this booking was rescheduled.',
  ),
  start: 'string',
  end: 'string',
  duration: 'number',
  eventTypeId: type('number').describe(
    "Deprecated - rely on 'eventType' object containing the id instead.",
  ),
  eventType: EventTypeSchema,
  'meetingUrl?': type('string').describe("Deprecated - rely on 'location' field instead."),
  location: 'string',
  absentHost: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
  'metadata?': type({}),
  'rating?': 'number',
  'icsUid?': type('string').describe('UID of ICS event.'),
  attendees: type(BookingAttendeeSchema).array(),
  'guests?': 'string[]',
  bookingFieldsResponses: type({}).describe(
    'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
  ),
  recurringBookingUid: 'string',
}).configure({ ref: 'RecurringBookingOutput_2024_08_13' })

export type RecurringBookingOutput20240813 = typeof RecurringBookingOutput20240813Schema.infer

export const SeatedAttendeeSchema = type({
  name: 'string',
  email: 'string',
  displayEmail: type('string').describe('Clean email for display purposes'),
  timeZone: 'string',
  'language?': type.enumerated(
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
  absent: 'boolean',
  'phoneNumber?': 'string',
  seatUid: 'string',
  bookingFieldsResponses: type({}).describe(
    'Booking field responses consisting of an object with booking field slug as keys and user response as values.',
  ),
  'metadata?': type({}),
}).configure({ ref: 'SeatedAttendee' })

export type SeatedAttendee = typeof SeatedAttendeeSchema.infer

export const CreateSeatedBookingOutput20240813Schema = type({
  id: 'number',
  uid: 'string',
  title: 'string',
  description: 'string',
  hosts: type(BookingHostSchema).array(),
  status: "'cancelled' | 'accepted' | 'rejected' | 'pending'",
  'cancellationReason?': 'string',
  'cancelledByEmail?': 'string',
  'reschedulingReason?': 'string',
  'rescheduledByEmail?': 'string',
  'rescheduledFromUid?': type('string').describe(
    'UID of the previous booking from which this booking was rescheduled.',
  ),
  'rescheduledToUid?': type('string').describe(
    'UID of the new booking to which this booking was rescheduled.',
  ),
  start: 'string',
  end: 'string',
  duration: 'number',
  eventTypeId: type('number').describe(
    "Deprecated - rely on 'eventType' object containing the id instead.",
  ),
  eventType: EventTypeSchema,
  'meetingUrl?': type('string').describe("Deprecated - rely on 'location' field instead."),
  location: 'string',
  absentHost: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
  'metadata?': type({}),
  'rating?': 'number',
  'icsUid?': type('string').describe('UID of ICS event.'),
  seatUid: 'string',
  attendees: type(SeatedAttendeeSchema).array(),
}).configure({ ref: 'CreateSeatedBookingOutput_2024_08_13' })

export type CreateSeatedBookingOutput20240813 = typeof CreateSeatedBookingOutput20240813Schema.infer

export const CreateRecurringSeatedBookingOutput20240813Schema = type({
  id: 'number',
  uid: 'string',
  title: 'string',
  description: 'string',
  hosts: type(BookingHostSchema).array(),
  status: "'cancelled' | 'accepted' | 'rejected' | 'pending'",
  'cancellationReason?': 'string',
  'cancelledByEmail?': 'string',
  'reschedulingReason?': 'string',
  'rescheduledByEmail?': 'string',
  'rescheduledFromUid?': type('string').describe(
    'UID of the previous booking from which this booking was rescheduled.',
  ),
  'rescheduledToUid?': type('string').describe(
    'UID of the new booking to which this booking was rescheduled.',
  ),
  start: 'string',
  end: 'string',
  duration: 'number',
  eventTypeId: type('number').describe(
    "Deprecated - rely on 'eventType' object containing the id instead.",
  ),
  eventType: EventTypeSchema,
  'meetingUrl?': type('string').describe("Deprecated - rely on 'location' field instead."),
  location: 'string',
  absentHost: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
  'metadata?': type({}),
  'rating?': 'number',
  'icsUid?': type('string').describe('UID of ICS event.'),
  seatUid: 'string',
  attendees: type(SeatedAttendeeSchema).array(),
  recurringBookingUid: 'string',
}).configure({ ref: 'CreateRecurringSeatedBookingOutput_2024_08_13' })

export type CreateRecurringSeatedBookingOutput20240813 =
  typeof CreateRecurringSeatedBookingOutput20240813Schema.infer

export const CreateBookingOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(
      type(BookingOutput20240813Schema).or(type(RecurringBookingOutput20240813Schema).array()),
    ).or(CreateSeatedBookingOutput20240813Schema),
  )
    .or(type(CreateRecurringSeatedBookingOutput20240813Schema).array())
    .describe(
      'Booking data, which can be either a BookingOutput object or an array of RecurringBookingOutput objects',
    ),
}).configure({ ref: 'CreateBookingOutput_2024_08_13' })

export type CreateBookingOutput20240813 = typeof CreateBookingOutput20240813Schema.infer

export const GetSeatedBookingOutput20240813Schema = type({
  id: 'number',
  uid: 'string',
  title: 'string',
  description: 'string',
  hosts: type(BookingHostSchema).array(),
  status: "'cancelled' | 'accepted' | 'rejected' | 'pending'",
  'cancellationReason?': 'string',
  'cancelledByEmail?': 'string',
  'reschedulingReason?': 'string',
  'rescheduledByEmail?': 'string',
  'rescheduledFromUid?': type('string').describe(
    'UID of the previous booking from which this booking was rescheduled.',
  ),
  'rescheduledToUid?': type('string').describe(
    'UID of the new booking to which this booking was rescheduled.',
  ),
  start: 'string',
  end: 'string',
  duration: 'number',
  eventTypeId: type('number').describe(
    "Deprecated - rely on 'eventType' object containing the id instead.",
  ),
  eventType: EventTypeSchema,
  'meetingUrl?': type('string').describe("Deprecated - rely on 'location' field instead."),
  location: 'string',
  absentHost: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
  'metadata?': type({}),
  'rating?': 'number',
  'icsUid?': type('string').describe('UID of ICS event.'),
  attendees: type(SeatedAttendeeSchema).array(),
}).configure({ ref: 'GetSeatedBookingOutput_2024_08_13' })

export type GetSeatedBookingOutput20240813 = typeof GetSeatedBookingOutput20240813Schema.infer

export const GetRecurringSeatedBookingOutput20240813Schema = type({
  id: 'number',
  uid: 'string',
  title: 'string',
  description: 'string',
  hosts: type(BookingHostSchema).array(),
  status: "'cancelled' | 'accepted' | 'rejected' | 'pending'",
  'cancellationReason?': 'string',
  'cancelledByEmail?': 'string',
  'reschedulingReason?': 'string',
  'rescheduledByEmail?': 'string',
  'rescheduledFromUid?': type('string').describe(
    'UID of the previous booking from which this booking was rescheduled.',
  ),
  'rescheduledToUid?': type('string').describe(
    'UID of the new booking to which this booking was rescheduled.',
  ),
  start: 'string',
  end: 'string',
  duration: 'number',
  eventTypeId: type('number').describe(
    "Deprecated - rely on 'eventType' object containing the id instead.",
  ),
  eventType: EventTypeSchema,
  'meetingUrl?': type('string').describe("Deprecated - rely on 'location' field instead."),
  location: 'string',
  absentHost: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
  'metadata?': type({}),
  'rating?': 'number',
  'icsUid?': type('string').describe('UID of ICS event.'),
  attendees: type(SeatedAttendeeSchema).array(),
  recurringBookingUid: 'string',
}).configure({ ref: 'GetRecurringSeatedBookingOutput_2024_08_13' })

export type GetRecurringSeatedBookingOutput20240813 =
  typeof GetRecurringSeatedBookingOutput20240813Schema.infer

export const GetBookingOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(
      type(
        type(type(BookingOutput20240813Schema).or(RecurringBookingOutput20240813Schema)).or(
          type(RecurringBookingOutput20240813Schema).array(),
        ),
      ).or(GetSeatedBookingOutput20240813Schema),
    ).or(GetRecurringSeatedBookingOutput20240813Schema),
  )
    .or(type(GetRecurringSeatedBookingOutput20240813Schema).array())
    .describe(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
  'error?': type({}),
}).configure({ ref: 'GetBookingOutput_2024_08_13' })

export type GetBookingOutput20240813 = typeof GetBookingOutput20240813Schema.infer

export const RecordingItemSchema = type({
  id: 'string',
  roomName: 'string',
  startTs: 'number',
  status: 'string',
  'maxParticipants?': 'number',
  duration: 'number',
  shareToken: 'string',
  'downloadLink?': 'string | null',
  'error?': 'string | null',
}).configure({ ref: 'RecordingItem' })

export type RecordingItem = typeof RecordingItemSchema.infer

export const GetBookingRecordingsOutputSchema = type({
  status: "'success' | 'error'",
  'error?': type({}),
  data: type(RecordingItemSchema).array(),
}).configure({ ref: 'GetBookingRecordingsOutput' })

export type GetBookingRecordingsOutput = typeof GetBookingRecordingsOutputSchema.infer

export const GetBookingTranscriptsOutputSchema = type({
  status: "'success' | 'error'",
  data: 'string[]',
  'error?': type({}),
}).configure({ ref: 'GetBookingTranscriptsOutput' })

export type GetBookingTranscriptsOutput = typeof GetBookingTranscriptsOutputSchema.infer

export const PaginationMetaDtoSchema = type({
  totalItems: type('number >= 0').describe(
    'The total number of items available across all pages, matching the query criteria.',
  ),
  remainingItems: type('number >= 0').describe(
    'The number of items remaining to be fetched *after* the current page. Calculated as: `totalItems - (skip + itemsPerPage)`.',
  ),
  returnedItems: type('number').describe('The number of items returned in the current page.'),
  itemsPerPage: type('number >= 1').describe('The maximum number of items requested per page.'),
  currentPage: type('number >= 1').describe('The current page number being returned.'),
  totalPages: type('number >= 0').describe('The total number of pages available.'),
  hasNextPage: type('boolean').describe(
    'Indicates if there is a subsequent page available after the current one.',
  ),
  hasPreviousPage: type('boolean').describe(
    'Indicates if there is a preceding page available before the current one.',
  ),
}).configure({ ref: 'PaginationMetaDto' })

export type PaginationMetaDto = typeof PaginationMetaDtoSchema.infer

export const GetBookingsOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(
      type(type(BookingOutput20240813Schema).or(RecurringBookingOutput20240813Schema)).or(
        GetSeatedBookingOutput20240813Schema,
      ),
    ).or(GetRecurringSeatedBookingOutput20240813Schema),
  )
    .array()
    .describe(
      'Array of booking data, which can contain either BookingOutput objects or RecurringBookingOutput objects',
    ),
  pagination: PaginationMetaDtoSchema,
  'error?': type({}),
}).configure({ ref: 'GetBookingsOutput_2024_08_13' })

export type GetBookingsOutput20240813 = typeof GetBookingsOutput20240813Schema.infer

export const RescheduleBookingInput20240813Schema = type({
  start: type('string').describe(
    'The start time of the booking in ISO 8601 format in UTC timezone.',
  ),
  'rescheduledBy?': type('string').describe(
    'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
  ),
  'reschedulingReason?': type('string').describe('Reason for rescheduling the booking'),
  'emailVerificationCode?': type('string').describe(
    'Email verification code required when event type has email verification enabled.',
  ),
}).configure({ ref: 'RescheduleBookingInput_2024_08_13' })

export type RescheduleBookingInput20240813 = typeof RescheduleBookingInput20240813Schema.infer

export const RescheduleSeatedBookingInput20240813Schema = type({
  start: type('string').describe(
    'The start time of the booking in ISO 8601 format in UTC timezone.',
  ),
  'rescheduledBy?': type('string').describe(
    'Email of the person who is rescheduling the booking - only needed when rescheduling a booking that requires a confirmation.\nIf event type owner email is provided then rescheduled booking will be automatically confirmed. If attendee email or no email is passed then the event type\nowner will have to confirm the rescheduled booking.',
  ),
  seatUid: type('string').describe('Uid of the specific seat within booking.'),
  'emailVerificationCode?': type('string').describe(
    'Email verification code required when event type has email verification enabled.',
  ),
}).configure({ ref: 'RescheduleSeatedBookingInput_2024_08_13' })

export type RescheduleSeatedBookingInput20240813 =
  typeof RescheduleSeatedBookingInput20240813Schema.infer

export const RescheduleBookingOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(type(BookingOutput20240813Schema).or(RecurringBookingOutput20240813Schema)).or(
      CreateSeatedBookingOutput20240813Schema,
    ),
  )
    .or(CreateRecurringSeatedBookingOutput20240813Schema)
    .describe(
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    ),
}).configure({ ref: 'RescheduleBookingOutput_2024_08_13' })

export type RescheduleBookingOutput20240813 = typeof RescheduleBookingOutput20240813Schema.infer

export const CancelBookingInput20240813Schema = type({
  'cancellationReason?': 'string',
  'cancelSubsequentBookings?': type('boolean').describe(
    'For recurring non-seated booking only - if true, cancel booking with the bookingUid of the individual recurrence and all recurrences that come after it.',
  ),
}).configure({ ref: 'CancelBookingInput_2024_08_13' })

export type CancelBookingInput20240813 = typeof CancelBookingInput20240813Schema.infer

export const CancelSeatedBookingInput20240813Schema = type({
  seatUid: type('string').describe('Uid of the specific seat within booking.'),
  'cancellationReason?': 'string',
}).configure({ ref: 'CancelSeatedBookingInput_2024_08_13' })

export type CancelSeatedBookingInput20240813 = typeof CancelSeatedBookingInput20240813Schema.infer

export const CancelBookingOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(
      type(
        type(type(BookingOutput20240813Schema).or(RecurringBookingOutput20240813Schema)).or(
          type(RecurringBookingOutput20240813Schema).array(),
        ),
      ).or(GetSeatedBookingOutput20240813Schema),
    ).or(GetRecurringSeatedBookingOutput20240813Schema),
  )
    .or(type(GetRecurringSeatedBookingOutput20240813Schema).array())
    .describe(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
}).configure({ ref: 'CancelBookingOutput_2024_08_13' })

export type CancelBookingOutput20240813 = typeof CancelBookingOutput20240813Schema.infer

export const MarkAbsentAttendeeSchema = type({ email: 'string', absent: 'boolean' }).configure({
  ref: 'MarkAbsentAttendee',
})

export type MarkAbsentAttendee = typeof MarkAbsentAttendeeSchema.infer

export const MarkAbsentBookingInput20240813Schema = type({
  'host?': type('boolean').describe('Whether the host was absent'),
  'attendees?': type(MarkAbsentAttendeeSchema).array(),
}).configure({ ref: 'MarkAbsentBookingInput_2024_08_13' })

export type MarkAbsentBookingInput20240813 = typeof MarkAbsentBookingInput20240813Schema.infer

export const MarkAbsentBookingOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(BookingOutput20240813Schema)
    .or(RecurringBookingOutput20240813Schema)
    .describe(
      'Booking data, which can be either a BookingOutput object or a RecurringBookingOutput object',
    ),
}).configure({ ref: 'MarkAbsentBookingOutput_2024_08_13' })

export type MarkAbsentBookingOutput20240813 = typeof MarkAbsentBookingOutput20240813Schema.infer

export const ReassignedToDtoSchema = type({
  id: 'number',
  name: 'string',
  email: 'string',
  displayEmail: type('string').describe('Clean email for display purposes'),
}).configure({ ref: 'ReassignedToDto' })

export type ReassignedToDto = typeof ReassignedToDtoSchema.infer

export const ReassignBookingOutput20240813Schema = scope({
  ReassignBookingOutput20240813Schema: {
    status: "'success' | 'error'",
    data: [
      'ReassignBookingOutput20240813Schema',
      '@',
      'Booking data, which can be either a ReassignAutoBookingOutput object or a ReassignManualBookingOutput object',
    ],
  },
})
  .export()
  .ReassignBookingOutput20240813Schema.configure({ ref: 'ReassignBookingOutput_2024_08_13' })

export type ReassignBookingOutput20240813 = typeof ReassignBookingOutput20240813Schema.infer

export const ReassignToUserBookingInput20240813Schema = type({
  'reason?': type('string').describe('Reason for reassigning the booking'),
}).configure({ ref: 'ReassignToUserBookingInput_2024_08_13' })

export type ReassignToUserBookingInput20240813 =
  typeof ReassignToUserBookingInput20240813Schema.infer

export const DeclineBookingInput20240813Schema = type({
  'reason?': type('string').describe('Reason for declining a booking that requires a confirmation'),
}).configure({ ref: 'DeclineBookingInput_2024_08_13' })

export type DeclineBookingInput20240813 = typeof DeclineBookingInput20240813Schema.infer

export const CalendarLinkSchema = type({
  label: type('string').describe('The label of the calendar link'),
  link: type('string').describe('The link to the calendar'),
}).configure({ ref: 'CalendarLink' })

export type CalendarLink = typeof CalendarLinkSchema.infer

export const CalendarLinksOutput20240813Schema = type({
  status: type({}).describe("The status of the request, always 'success' for successful responses"),
  data: type(CalendarLinkSchema).array().describe('Calendar links for the booking'),
}).configure({ ref: 'CalendarLinksOutput_2024_08_13' })

export type CalendarLinksOutput20240813 = typeof CalendarLinksOutput20240813Schema.infer

export const BookingReferenceSchema = type({
  type: type('string').describe('The type of the booking reference'),
  eventUid: type('string').describe('The event uid of the booking'),
  destinationCalendarId: type('string | null').describe(
    'The id of the calendar the event is created in',
  ),
  id: type('number').describe('The id of the booking reference'),
}).configure({ ref: 'BookingReference' })

export type BookingReference = typeof BookingReferenceSchema.infer

export const BookingReferencesOutput20240813Schema = type({
  status: type({}).describe("The status of the request, always 'success' for successful responses"),
  data: type(BookingReferenceSchema).array().describe('Booking References'),
}).configure({ ref: 'BookingReferencesOutput_2024_08_13' })

export type BookingReferencesOutput20240813 = typeof BookingReferencesOutput20240813Schema.infer

export const CalMeetingParticipantSchema = type({
  userId: 'string | null',
  userName: 'string | null',
  joinTime: 'number',
  duration: 'number',
}).configure({ ref: 'CalMeetingParticipant' })

export type CalMeetingParticipant = typeof CalMeetingParticipantSchema.infer

export const CalMeetingSessionSchema = type({
  id: 'string',
  room: 'string',
  startTime: 'number',
  duration: 'number',
  ongoing: 'boolean',
  maxParticipants: 'number',
  participants: type(CalMeetingParticipantSchema).array(),
}).configure({ ref: 'CalMeetingSession' })

export type CalMeetingSession = typeof CalMeetingSessionSchema.infer

export const GetBookingVideoSessionsOutputSchema = type({
  status: "'success' | 'error'",
  data: type(CalMeetingSessionSchema).array(),
  'error?': type({}),
}).configure({ ref: 'GetBookingVideoSessionsOutput' })

export type GetBookingVideoSessionsOutput = typeof GetBookingVideoSessionsOutputSchema.infer

export const BookingAttendeeWithId20240813Schema = type({
  name: 'string',
  email: 'string',
  displayEmail: type('string').describe('Clean email for display purposes'),
  timeZone: 'string',
  'language?': type.enumerated(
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
  absent: 'boolean',
  'phoneNumber?': 'string',
  id: 'number',
}).configure({ ref: 'BookingAttendeeWithId_2024_08_13' })

export type BookingAttendeeWithId20240813 = typeof BookingAttendeeWithId20240813Schema.infer

export const GetBookingAttendeesOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(BookingAttendeeWithId20240813Schema).array(),
}).configure({ ref: 'GetBookingAttendeesOutput_2024_08_13' })

export type GetBookingAttendeesOutput20240813 = typeof GetBookingAttendeesOutput20240813Schema.infer

export const GetBookingAttendeeOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: BookingAttendeeWithId20240813Schema,
}).configure({ ref: 'GetBookingAttendeeOutput_2024_08_13' })

export type GetBookingAttendeeOutput20240813 = typeof GetBookingAttendeeOutput20240813Schema.infer

export const AddAttendeeInput20240813Schema = type({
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
}).configure({ ref: 'AddAttendeeInput_2024_08_13' })

export type AddAttendeeInput20240813 = typeof AddAttendeeInput20240813Schema.infer

export const BookingAttendeeOutput20240813Schema = type({
  name: 'string',
  email: 'string',
  displayEmail: type('string').describe('Clean email for display purposes'),
  timeZone: 'string',
  'language?': type.enumerated(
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
  absent: 'boolean',
  'phoneNumber?': 'string',
  id: 'number',
  bookingId: 'number',
}).configure({ ref: 'BookingAttendeeOutput_2024_08_13' })

export type BookingAttendeeOutput20240813 = typeof BookingAttendeeOutput20240813Schema.infer

export const AddAttendeeOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: BookingAttendeeOutput20240813Schema,
}).configure({ ref: 'AddAttendeeOutput_2024_08_13' })

export type AddAttendeeOutput20240813 = typeof AddAttendeeOutput20240813Schema.infer

export const RemovedAttendeeOutput20240813Schema = type({
  id: type('number').describe('The ID of the attendee.'),
  bookingId: type('number').describe('The ID of the booking.'),
  name: type('string').describe('The name of the attendee.'),
  email: type('string').describe('The email of the attendee.'),
  timeZone: type('string').describe('The time zone of the attendee.'),
}).configure({ ref: 'RemovedAttendeeOutput_2024_08_13' })

export type RemovedAttendeeOutput20240813 = typeof RemovedAttendeeOutput20240813Schema.infer

export const RemoveAttendeeOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: RemovedAttendeeOutput20240813Schema,
}).configure({ ref: 'RemoveAttendeeOutput_2024_08_13' })

export type RemoveAttendeeOutput20240813 = typeof RemoveAttendeeOutput20240813Schema.infer

export const GuestSchema = type({
  email: type('string').describe('The email of the guest.'),
  'name?': type('string').describe('The name of the guest.'),
  'timeZone?': type('string').describe('The time zone of the guest.'),
  'phoneNumber?': type('string').describe('The phone number of the guest in international format.'),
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
    .describe('The preferred language of the guest. Used for booking confirmation.'),
}).configure({ ref: 'Guest' })

export type Guest = typeof GuestSchema.infer

export const AddGuestsInput20240813Schema = type({
  guests: type(GuestSchema)
    .array()
    .describe('Array of guests to add to the booking. Maximum 10 guests per request.'),
}).configure({ ref: 'AddGuestsInput_2024_08_13' })

export type AddGuestsInput20240813 = typeof AddGuestsInput20240813Schema.infer

export const AddGuestsOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(
      type(
        type(type(BookingOutput20240813Schema).or(RecurringBookingOutput20240813Schema)).or(
          type(RecurringBookingOutput20240813Schema).array(),
        ),
      ).or(GetSeatedBookingOutput20240813Schema),
    ).or(GetRecurringSeatedBookingOutput20240813Schema),
  )
    .or(type(GetRecurringSeatedBookingOutput20240813Schema).array())
    .describe(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
}).configure({ ref: 'AddGuestsOutput_2024_08_13' })

export type AddGuestsOutput20240813 = typeof AddGuestsOutput20240813Schema.infer

export const UpdateInputAddressLocation20240813Schema = type({
  type: type('string').describe(
    'only allowed value for type is `address` - it refers to address defined by the organizer.',
  ),
  address: 'string',
}).configure({ ref: 'UpdateInputAddressLocation_2024_08_13' })

export type UpdateInputAddressLocation20240813 =
  typeof UpdateInputAddressLocation20240813Schema.infer

export const UpdateBookingInputAttendeeAddressLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `attendeeAddress`'),
  address: 'string',
}).configure({ ref: 'UpdateBookingInputAttendeeAddressLocation_2024_08_13' })

export type UpdateBookingInputAttendeeAddressLocation20240813 =
  typeof UpdateBookingInputAttendeeAddressLocation20240813Schema.infer

export const UpdateBookingInputAttendeeDefinedLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `attendeeDefined`'),
  location: 'string',
}).configure({ ref: 'UpdateBookingInputAttendeeDefinedLocation_2024_08_13' })

export type UpdateBookingInputAttendeeDefinedLocation20240813 =
  typeof UpdateBookingInputAttendeeDefinedLocation20240813Schema.infer

export const UpdateBookingInputAttendeePhoneLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `attendeePhone`'),
  phone: 'string',
}).configure({ ref: 'UpdateBookingInputAttendeePhoneLocation_2024_08_13' })

export type UpdateBookingInputAttendeePhoneLocation20240813 =
  typeof UpdateBookingInputAttendeePhoneLocation20240813Schema.infer

export const UpdateBookingInputLinkLocation20240813Schema = type({
  type: type('string').describe(
    'only allowed value for type is `link` - it refers to link defined by the organizer.',
  ),
  link: 'string',
}).configure({ ref: 'UpdateBookingInputLinkLocation_2024_08_13' })

export type UpdateBookingInputLinkLocation20240813 =
  typeof UpdateBookingInputLinkLocation20240813Schema.infer

export const UpdateBookingInputPhoneLocation20240813Schema = type({
  type: type('string').describe(
    'only allowed value for type is `phone` - it refers to phone defined by the organizer.',
  ),
  phone: 'string',
}).configure({ ref: 'UpdateBookingInputPhoneLocation_2024_08_13' })

export type UpdateBookingInputPhoneLocation20240813 =
  typeof UpdateBookingInputPhoneLocation20240813Schema.infer

export const UpdateBookingInputIntegrationLocation20240813Schema = type({
  type: type('string').describe('only allowed value for type is `integration`'),
  integration: type.enumerated(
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
  ),
}).configure({ ref: 'UpdateBookingInputIntegrationLocation_2024_08_13' })

export type UpdateBookingInputIntegrationLocation20240813 =
  typeof UpdateBookingInputIntegrationLocation20240813Schema.infer

export const UpdateBookingLocationInput20240813Schema = type({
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
}).configure({ ref: 'UpdateBookingLocationInput_2024_08_13' })

export type UpdateBookingLocationInput20240813 =
  typeof UpdateBookingLocationInput20240813Schema.infer

export const UpdateBookingLocationOutput20240813Schema = type({
  status: "'success' | 'error'",
  data: type(
    type(
      type(
        type(type(BookingOutput20240813Schema).or(RecurringBookingOutput20240813Schema)).or(
          type(RecurringBookingOutput20240813Schema).array(),
        ),
      ).or(GetSeatedBookingOutput20240813Schema),
    ).or(GetRecurringSeatedBookingOutput20240813Schema),
  )
    .or(type(GetRecurringSeatedBookingOutput20240813Schema).array())
    .describe(
      'Booking data, which can be either a BookingOutput object, a RecurringBookingOutput object, or an array of RecurringBookingOutput objects',
    ),
}).configure({ ref: 'UpdateBookingLocationOutput_2024_08_13' })

export type UpdateBookingLocationOutput20240813 =
  typeof UpdateBookingLocationOutput20240813Schema.infer

export const ReserveSlotInput20240904Schema = type({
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
}).configure({ ref: 'ReserveSlotInput_2024_09_04' })

export type ReserveSlotInput20240904 = typeof ReserveSlotInput20240904Schema.infer

export const ReserveSlotOutput20240904Schema = type({
  eventTypeId: type('number').describe('The ID of the event type for which slot was reserved.'),
  slotStart: type('string').describe(
    'ISO 8601 datestring in UTC timezone representing available slot.',
  ),
  slotEnd: type('string').describe('ISO 8601 datestring in UTC timezone representing slot end.'),
  slotDuration: type('number').describe(
    "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
  ),
  reservationUid: type('string').describe(
    'The unique identifier of the reservation. Use it to update, get or delete the reservation.',
  ),
  reservationDuration: type('number').describe(
    'For how many minutes the slot is reserved - for this long time noone else can book this event type at `start` time.',
  ),
  reservationUntil: type('string').describe(
    'ISO 8601 datestring in UTC timezone representing time until which the slot is reserved.',
  ),
}).configure({ ref: 'ReserveSlotOutput_2024_09_04' })

export type ReserveSlotOutput20240904 = typeof ReserveSlotOutput20240904Schema.infer

export const ReserveSlotOutputResponse20240904Schema = type({
  status: "'success' | 'error'",
  data: ReserveSlotOutput20240904Schema,
}).configure({ ref: 'ReserveSlotOutputResponse_2024_09_04' })

export type ReserveSlotOutputResponse20240904 = typeof ReserveSlotOutputResponse20240904Schema.infer

export const GetReservedSlotOutput20240904Schema = scope({
  GetReservedSlotOutput20240904Schema: {
    status: "'success' | 'error'",
    data: 'GetReservedSlotOutput20240904Schema | null',
  },
})
  .export()
  .GetReservedSlotOutput20240904Schema.configure({ ref: 'GetReservedSlotOutput_2024_09_04' })

export type GetReservedSlotOutput20240904 = typeof GetReservedSlotOutput20240904Schema.infer

export const CreateWebhookInputDtoSchema = type({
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
}).configure({ ref: 'CreateWebhookInputDto' })

export type CreateWebhookInputDto = typeof CreateWebhookInputDtoSchema.infer

export const UserWebhookOutputDtoSchema = type({
  payloadTemplate: type('string').describe(
    'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
  ),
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
  userId: 'number',
  id: 'number',
  subscriberUrl: 'string',
  active: 'boolean',
  'secret?': 'string',
}).configure({ ref: 'UserWebhookOutputDto' })

export type UserWebhookOutputDto = typeof UserWebhookOutputDtoSchema.infer

export const UserWebhookOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: UserWebhookOutputDtoSchema,
}).configure({ ref: 'UserWebhookOutputResponseDto' })

export type UserWebhookOutputResponseDto = typeof UserWebhookOutputResponseDtoSchema.infer

export const UpdateWebhookInputDtoSchema = type({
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
}).configure({ ref: 'UpdateWebhookInputDto' })

export type UpdateWebhookInputDto = typeof UpdateWebhookInputDtoSchema.infer

export const UserWebhooksOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: type(UserWebhookOutputDtoSchema).array(),
}).configure({ ref: 'UserWebhooksOutputResponseDto' })

export type UserWebhooksOutputResponseDto = typeof UserWebhooksOutputResponseDtoSchema.infer

export const EventTypeWebhookOutputDtoSchema = type({
  payloadTemplate: type('string').describe(
    'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
  ),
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
  eventTypeId: 'number',
  id: 'number',
  subscriberUrl: 'string',
  active: 'boolean',
  'secret?': 'string',
}).configure({ ref: 'EventTypeWebhookOutputDto' })

export type EventTypeWebhookOutputDto = typeof EventTypeWebhookOutputDtoSchema.infer

export const EventTypeWebhookOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: EventTypeWebhookOutputDtoSchema,
}).configure({ ref: 'EventTypeWebhookOutputResponseDto' })

export type EventTypeWebhookOutputResponseDto = typeof EventTypeWebhookOutputResponseDtoSchema.infer

export const EventTypeWebhooksOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: type(EventTypeWebhookOutputDtoSchema).array(),
}).configure({ ref: 'EventTypeWebhooksOutputResponseDto' })

export type EventTypeWebhooksOutputResponseDto =
  typeof EventTypeWebhooksOutputResponseDtoSchema.infer

export const DeleteManyWebhooksOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: 'string',
}).configure({ ref: 'DeleteManyWebhooksOutputResponseDto' })

export type DeleteManyWebhooksOutputResponseDto =
  typeof DeleteManyWebhooksOutputResponseDtoSchema.infer

export const OAuthClientWebhookOutputDtoSchema = type({
  payloadTemplate: type('string').describe(
    'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
  ),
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
  oAuthClientId: 'string',
  id: 'number',
  subscriberUrl: 'string',
  active: 'boolean',
  'secret?': 'string',
}).configure({ ref: 'OAuthClientWebhookOutputDto' })

export type OAuthClientWebhookOutputDto = typeof OAuthClientWebhookOutputDtoSchema.infer

export const OAuthClientWebhookOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: OAuthClientWebhookOutputDtoSchema,
}).configure({ ref: 'OAuthClientWebhookOutputResponseDto' })

export type OAuthClientWebhookOutputResponseDto =
  typeof OAuthClientWebhookOutputResponseDtoSchema.infer

export const OAuthClientWebhooksOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: type(OAuthClientWebhookOutputDtoSchema).array(),
}).configure({ ref: 'OAuthClientWebhooksOutputResponseDto' })

export type OAuthClientWebhooksOutputResponseDto =
  typeof OAuthClientWebhooksOutputResponseDtoSchema.infer

export const DestinationCalendarsInputBodyDtoSchema = type({
  integration: type("'apple_calendar' | 'google_calendar' | 'office365_calendar'").describe(
    'The calendar service you want to integrate, as returned by the /calendars endpoint',
  ),
  externalId: type('string').describe(
    'Unique identifier used to represent the specific calendar, as returned by the /calendars endpoint',
  ),
  'delegationCredentialId?': 'string',
}).configure({ ref: 'DestinationCalendarsInputBodyDto' })

export type DestinationCalendarsInputBodyDto = typeof DestinationCalendarsInputBodyDtoSchema.infer

export const DestinationCalendarsOutputDtoSchema = type({
  userId: 'number',
  integration: 'string',
  externalId: 'string',
  credentialId: 'number | null',
}).configure({ ref: 'DestinationCalendarsOutputDto' })

export type DestinationCalendarsOutputDto = typeof DestinationCalendarsOutputDtoSchema.infer

export const DestinationCalendarsOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: DestinationCalendarsOutputDtoSchema,
}).configure({ ref: 'DestinationCalendarsOutputResponseDto' })

export type DestinationCalendarsOutputResponseDto =
  typeof DestinationCalendarsOutputResponseDtoSchema.infer

export const ConferencingAppsOutputDtoSchema = type({
  id: type('number').describe('Id of the conferencing app credentials'),
  type: type('string').describe('Type of conferencing app'),
  userId: type('number').describe('Id of the user associated to the conferencing app'),
  'invalid?': type('boolean | null').describe('Whether if the connection is working or not.'),
}).configure({ ref: 'ConferencingAppsOutputDto' })

export type ConferencingAppsOutputDto = typeof ConferencingAppsOutputDtoSchema.infer

export const ConferencingAppOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: ConferencingAppsOutputDtoSchema,
}).configure({ ref: 'ConferencingAppOutputResponseDto' })

export type ConferencingAppOutputResponseDto = typeof ConferencingAppOutputResponseDtoSchema.infer

export const GetConferencingAppsOauthUrlResponseDtoSchema = type({
  status: "'success' | 'error'",
}).configure({ ref: 'GetConferencingAppsOauthUrlResponseDto' })

export type GetConferencingAppsOauthUrlResponseDto =
  typeof GetConferencingAppsOauthUrlResponseDtoSchema.infer

export const ConferencingAppsOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  data: type(ConferencingAppsOutputDtoSchema).array(),
}).configure({ ref: 'ConferencingAppsOutputResponseDto' })

export type ConferencingAppsOutputResponseDto = typeof ConferencingAppsOutputResponseDtoSchema.infer

export const SetDefaultConferencingAppOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
}).configure({ ref: 'SetDefaultConferencingAppOutputResponseDto' })

export type SetDefaultConferencingAppOutputResponseDto =
  typeof SetDefaultConferencingAppOutputResponseDtoSchema.infer

export const DefaultConferencingAppsOutputDtoSchema = type({
  'appSlug?': 'string',
  'appLink?': 'string',
}).configure({ ref: 'DefaultConferencingAppsOutputDto' })

export type DefaultConferencingAppsOutputDto = typeof DefaultConferencingAppsOutputDtoSchema.infer

export const GetDefaultConferencingAppOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
  'data?': DefaultConferencingAppsOutputDtoSchema,
}).configure({ ref: 'GetDefaultConferencingAppOutputResponseDto' })

export type GetDefaultConferencingAppOutputResponseDto =
  typeof GetDefaultConferencingAppOutputResponseDtoSchema.infer

export const DisconnectConferencingAppOutputResponseDtoSchema = type({
  status: "'success' | 'error'",
}).configure({ ref: 'DisconnectConferencingAppOutputResponseDto' })

export type DisconnectConferencingAppOutputResponseDto =
  typeof DisconnectConferencingAppOutputResponseDtoSchema.infer

export const CalendarConnectionItemSchema = type({
  connectionId: type('string').describe(
    'Stable ID for this calendar connection (use in connection-scoped endpoints)',
  ),
  type: type("'google' | 'office365' | 'apple'").describe('Calendar provider type'),
  'email?': type('string | null').describe(
    'Primary email for this connection (null if unavailable)',
  ),
}).configure({ ref: 'CalendarConnectionItem' })

export type CalendarConnectionItem = typeof CalendarConnectionItemSchema.infer

export const ListConnectionsDataSchema = type({
  connections: type(CalendarConnectionItemSchema).array(),
}).configure({ ref: 'ListConnectionsData' })

export type ListConnectionsData = typeof ListConnectionsDataSchema.infer

export const ListConnectionsOutputSchema = type({
  status: "'success' | 'error'",
  data: ListConnectionsDataSchema,
}).configure({ ref: 'ListConnectionsOutput' })

export type ListConnectionsOutput = typeof ListConnectionsOutputSchema.infer

export const CalendarEventVideoLocationSchema = type({
  type: type("'video'").describe('Indicates this is a video conference location'),
  url: type('string').describe('URL for joining the video conference'),
  'label?': type('string | null').describe('Display name for the video conference'),
  'password?': type('string | null').describe('Password required to join the video conference'),
  'meetingCode?': type('string | null').describe(
    'Meeting code or ID required to join the conference',
  ),
  'accessCode?': type('string | null').describe('Access code required to join the conference'),
}).configure({ ref: 'CalendarEventVideoLocation' })

export type CalendarEventVideoLocation = typeof CalendarEventVideoLocationSchema.infer

export const CalendarEventPhoneLocationSchema = type({
  type: type("'phone'").describe('Indicates this is a phone conference location'),
  url: type('string').describe('Phone number or URL for dialing into the conference'),
  'label?': type('string | null').describe('Display name for the phone conference'),
  'pin?': type('string | null').describe('PIN number required for the phone conference'),
  'password?': type('string | null').describe('Password required for the phone conference'),
  'accessCode?': type('string | null').describe('Access code required for the phone conference'),
  'regionCode?': type('string | null').describe('Country/region code for the phone number'),
}).configure({ ref: 'CalendarEventPhoneLocation' })

export type CalendarEventPhoneLocation = typeof CalendarEventPhoneLocationSchema.infer

export const CalendarEventSipLocationSchema = type({
  type: type("'sip'").describe(
    'Indicates this is a SIP (Session Initiation Protocol) conference location',
  ),
  url: type('string').describe('SIP URL for joining the conference'),
  'label?': type('string | null').describe('Display name for the SIP conference'),
  'pin?': type('string | null').describe('PIN number required for the SIP conference'),
  'password?': type('string | null').describe('Password required for the SIP conference'),
}).configure({ ref: 'CalendarEventSipLocation' })

export type CalendarEventSipLocation = typeof CalendarEventSipLocationSchema.infer

export const CalendarEventMoreLocationSchema = type({
  type: type("'more'").describe('Indicates this is an additional conference location type'),
  url: type('string').describe('URL for accessing this location'),
  'label?': type('string | null').describe('Display name for this location'),
}).configure({ ref: 'CalendarEventMoreLocation' })

export type CalendarEventMoreLocation = typeof CalendarEventMoreLocationSchema.infer

export const CalendarEventResponseStatusSchema = type(
  "'accepted' | 'pending' | 'declined' | 'needsAction'",
)
  .describe('Response status of the attendee')
  .configure({ ref: 'CalendarEventResponseStatus' })

export type CalendarEventResponseStatus = typeof CalendarEventResponseStatusSchema.infer

export const CalendarEventAttendeeSchema = type({
  email: type('string').describe('Email address of the attendee'),
  'name?': type('string').describe('Display name of the attendee'),
  'responseStatus?': type(CalendarEventResponseStatusSchema).or('null'),
  'self?': type('boolean | null').describe('Indicates if this attendee is the current user'),
  'optional?': type('boolean | null').describe(
    "Indicates if this attendee's attendance is optional",
  ),
  'host?': type('boolean | null').describe('Indicates if this attendee is the host'),
}).configure({ ref: 'CalendarEventAttendee' })

export type CalendarEventAttendee = typeof CalendarEventAttendeeSchema.infer

export const CalendarEventStatusSchema = type("'accepted' | 'pending' | 'declined' | 'cancelled'")
  .describe('Status of the event (accepted, pending, declined, cancelled)')
  .configure({ ref: 'CalendarEventStatus' })

export type CalendarEventStatus = typeof CalendarEventStatusSchema.infer

export const CalendarEventHostSchema = type({
  email: type('string').describe('Email address of the event host'),
  'name?': type('string | null').describe('Display name of the event host'),
  'responseStatus?': type(CalendarEventResponseStatusSchema).or('null'),
}).configure({ ref: 'CalendarEventHost' })

export type CalendarEventHost = typeof CalendarEventHostSchema.infer

export const CalendarEventOwnerSchema = type({
  email: type('string').describe('Email address of the event host'),
  'name?': type('string | null').describe('Display name of the event host'),
}).configure({ ref: 'calendarEventOwner' })

export type CalendarEventOwner = typeof CalendarEventOwnerSchema.infer

export const CalendarSourceSchema = type("'google' | 'office365' | 'apple'")
  .describe(
    'Calendar integration source (e.g., Google Calendar, Office 365, Apple Calendar). Currently only Google Calendar is supported.',
  )
  .configure({ ref: 'CalendarSource' })

export type CalendarSource = typeof CalendarSourceSchema.infer

export const UnifiedCalendarEventOutputSchema = type({
  start: type({
    'time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'timeZone?': 'string',
  }).describe('Start date and time of the calendar event with timezone information'),
  end: type({
    'time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'timeZone?': 'string',
  }).describe('End date and time of the calendar event with timezone information'),
  id: type('string').describe('Unique identifier of the calendar event'),
  title: type('string').describe('Title of the calendar event'),
  'description?': type('string | null').describe('Detailed description of the calendar event'),
  'locations?': type(
    type(
      type(
        type(
          type(
            type(CalendarEventVideoLocationSchema).and({ type: "'CalendarEventVideoLocation'" }),
          ).or(
            type(CalendarEventPhoneLocationSchema).and({ type: "'CalendarEventPhoneLocation'" }),
          ),
        ).or(type(CalendarEventSipLocationSchema).and({ type: "'CalendarEventSipLocation'" })),
      ).or(type(CalendarEventMoreLocationSchema).and({ type: "'CalendarEventMoreLocation'" })),
    ).array(),
  )
    .or('null')
    .describe('Conference locations with entry points (video, phone, sip, more)'),
  'attendees?': type(type(CalendarEventAttendeeSchema).array())
    .or('null')
    .describe('List of attendees with their response status'),
  'status?': type(CalendarEventStatusSchema).or('null'),
  'hosts?': type(type(CalendarEventHostSchema).array())
    .or('null')
    .describe('Information about the event hosts (organizers)'),
  'calendarEventOwner?': type(CalendarEventOwnerSchema)
    .or('null')
    .describe(
      'The calendar account that owns this event. This is the primary calendar where the event is stored and cannot be modified without appropriate permissions. Changing this would require moving the event to a different calendar',
    ),
  source: CalendarSourceSchema,
}).configure({ ref: 'UnifiedCalendarEventOutput' })

export type UnifiedCalendarEventOutput = typeof UnifiedCalendarEventOutputSchema.infer

export const ListUnifiedCalendarEventsOutputSchema = type({
  status: "'success' | 'error'",
  data: type(UnifiedCalendarEventOutputSchema).array(),
}).configure({ ref: 'ListUnifiedCalendarEventsOutput' })

export type ListUnifiedCalendarEventsOutput = typeof ListUnifiedCalendarEventsOutputSchema.infer

export const CreateEventDateTimeWithZoneSchema = type({
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start or end time in ISO 8601 format'),
  timeZone: type('string').describe('IANA time zone (e.g. America/New_York)'),
}).configure({ ref: 'CreateEventDateTimeWithZone' })

export type CreateEventDateTimeWithZone = typeof CreateEventDateTimeWithZoneSchema.infer

export const CreateEventAttendeeSchema = type({
  email: type('string').describe('Email address of the attendee'),
  'name?': type('string').describe('Display name of the attendee'),
}).configure({ ref: 'CreateEventAttendee' })

export type CreateEventAttendee = typeof CreateEventAttendeeSchema.infer

export const CreateUnifiedCalendarEventInputSchema = type({
  title: type('string').describe('Title of the calendar event'),
  start: CreateEventDateTimeWithZoneSchema.describe('Start date and time with time zone'),
  end: CreateEventDateTimeWithZoneSchema.describe('End date and time with time zone'),
  'description?': type('string | null').describe('Description of the event'),
  'attendees?': type(CreateEventAttendeeSchema).array().describe('List of attendees'),
}).configure({ ref: 'CreateUnifiedCalendarEventInput' })

export type CreateUnifiedCalendarEventInput = typeof CreateUnifiedCalendarEventInputSchema.infer

export const GetUnifiedCalendarEventOutputSchema = type({
  status: "'success' | 'error'",
  data: UnifiedCalendarEventOutputSchema,
}).configure({ ref: 'GetUnifiedCalendarEventOutput' })

export type GetUnifiedCalendarEventOutput = typeof GetUnifiedCalendarEventOutputSchema.infer

export const UpdateCalendarEventAttendeeSchema = type({
  'email?': type('string').describe('Email address of the attendee'),
  'name?': type('string').describe('Display name of the attendee'),
  'responseStatus?': type(CalendarEventResponseStatusSchema).or('null'),
  'self?': type('boolean | null').describe('Indicates if this attendee is the current user'),
  'optional?': type('boolean | null').describe(
    "Indicates if this attendee's attendance is optional",
  ),
  'host?': type('boolean | null').describe('Indicates if this attendee is the host'),
}).configure({ ref: 'UpdateCalendarEventAttendee' })

export type UpdateCalendarEventAttendee = typeof UpdateCalendarEventAttendeeSchema.infer

export const UpdateUnifiedCalendarEventInputSchema = type({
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
  'description?': type('string | null').describe('Detailed description of the calendar event'),
  'attendees?': type(type(UpdateCalendarEventAttendeeSchema).array())
    .or('null')
    .describe(
      'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
    ),
  'status?': type(CalendarEventStatusSchema).or('null'),
}).configure({ ref: 'UpdateUnifiedCalendarEventInput' })

export type UpdateUnifiedCalendarEventInput = typeof UpdateUnifiedCalendarEventInputSchema.infer

export const RequestEmailVerificationInputSchema = type({
  email: type('string').describe('Email to verify.'),
}).configure({ ref: 'RequestEmailVerificationInput' })

export type RequestEmailVerificationInput = typeof RequestEmailVerificationInputSchema.infer

export const RequestEmailVerificationOutputSchema = type({
  status: "'success' | 'error'",
}).configure({ ref: 'RequestEmailVerificationOutput' })

export type RequestEmailVerificationOutput = typeof RequestEmailVerificationOutputSchema.infer

export const RequestPhoneVerificationInputSchema = type({
  phone: type('string').describe('Phone number to verify.'),
}).configure({ ref: 'RequestPhoneVerificationInput' })

export type RequestPhoneVerificationInput = typeof RequestPhoneVerificationInputSchema.infer

export const RequestPhoneVerificationOutputSchema = type({
  status: "'success' | 'error'",
}).configure({ ref: 'RequestPhoneVerificationOutput' })

export type RequestPhoneVerificationOutput = typeof RequestPhoneVerificationOutputSchema.infer

export const VerifyEmailInputSchema = type({
  email: type('string').describe('Email to verify.'),
  code: type('string').describe('verification code sent to the email to verify'),
}).configure({ ref: 'VerifyEmailInput' })

export type VerifyEmailInput = typeof VerifyEmailInputSchema.infer

export const UserVerifiedEmailOutputDataSchema = type({
  id: type('number').describe('The unique identifier for the verified email.'),
  email: type('string.email').describe('The verified email address.'),
  userId: type('number').describe('The ID of the associated user, if applicable.'),
}).configure({ ref: 'UserVerifiedEmailOutputData' })

export type UserVerifiedEmailOutputData = typeof UserVerifiedEmailOutputDataSchema.infer

export const UserVerifiedEmailOutputSchema = type({
  status: "'success' | 'error'",
  data: UserVerifiedEmailOutputDataSchema,
}).configure({ ref: 'UserVerifiedEmailOutput' })

export type UserVerifiedEmailOutput = typeof UserVerifiedEmailOutputSchema.infer

export const VerifyPhoneInputSchema = type({
  phone: type('string').describe('phone number to verify.'),
  code: type('string').describe('verification code sent to the phone number to verify'),
}).configure({ ref: 'VerifyPhoneInput' })

export type VerifyPhoneInput = typeof VerifyPhoneInputSchema.infer

export const UserVerifiedPhoneOutputDataSchema = type({
  id: type('number').describe('The unique identifier for the verified email.'),
  phoneNumber: type('string').describe('The verified phone number.'),
  userId: type('number').describe('The ID of the associated user, if applicable.'),
}).configure({ ref: 'UserVerifiedPhoneOutputData' })

export type UserVerifiedPhoneOutputData = typeof UserVerifiedPhoneOutputDataSchema.infer

export const UserVerifiedPhoneOutputSchema = type({
  status: "'success' | 'error'",
  data: UserVerifiedPhoneOutputDataSchema,
}).configure({ ref: 'UserVerifiedPhoneOutput' })

export type UserVerifiedPhoneOutput = typeof UserVerifiedPhoneOutputSchema.infer

export const UserVerifiedEmailsOutputSchema = type({
  status: "'success' | 'error'",
  data: type(UserVerifiedEmailOutputDataSchema).array(),
}).configure({ ref: 'UserVerifiedEmailsOutput' })

export type UserVerifiedEmailsOutput = typeof UserVerifiedEmailsOutputSchema.infer

export const UserVerifiedPhonesOutputSchema = type({
  status: "'success' | 'error'",
  data: type(UserVerifiedPhoneOutputDataSchema).array(),
}).configure({ ref: 'UserVerifiedPhonesOutput' })

export type UserVerifiedPhonesOutput = typeof UserVerifiedPhonesOutputSchema.infer
