import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z
  .object({
    city: z.string().meta({ description: 'City name' }),
    country: z.string().meta({ description: 'Full country name' }),
    country_code: z.string().meta({ description: 'Two-letter country abbreviation' }),
    state: z.string().meta({ description: 'State abbreviation' }),
    street: z.string().meta({ description: 'Street number and name' }),
    type: z.string().meta({ description: 'Standard Values: HOME, WORK' }),
    zip: z.string().meta({ description: 'ZIP code' }),
  })
  .meta({
    examples: [
      {
        city: 'Menlo Park',
        country: 'United States',
        country_code: 'us',
        state: 'CA',
        street: '1 Hacker Way',
        type: 'HOME',
        zip: '94025',
      },
    ],
  })

export type Address = z.infer<typeof AddressSchema>

export const MediaSchema = z
  .object({
    auto_download: z
      .array(z.enum(['audio', 'document', 'voice', 'video', 'image.']))
      .meta({ description: 'An array specifying which types of media to automatically download.' }),
  })
  .meta({ examples: [{ auto_download: ['image', 'document', 'audio'] }] })

export type Media = z.infer<typeof MediaSchema>

export const WebhooksSchema = z
  .object({
    max_concurrent_requests: z
      .union([z.literal('6'), z.literal('12'), z.literal('18'), z.literal('24')])
      .meta({
        description:
          'Configures the maximum number of inflight callback requests that are sent out. Can be set to 6 (default), 12, 18, or 24.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Inbound and outbound notifications are routed to this URL. A HTTPS-based endpoint is required; HTTP will not work.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ max_concurrent_requests: 12, url: '<Webhook URL, https>' }] })

export type Webhooks = z.infer<typeof WebhooksSchema>

export const ApplicationSettingsSchema = z
  .object({
    callback_backoff_delay_ms: z
      .string()
      .default('3000')
      .meta({
        description:
          'Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.',
      })
      .exactOptional(),
    callback_persist: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.',
      })
      .exactOptional(),
    heartbeat_interval: z
      .int()
      .default(5)
      .meta({
        description:
          'Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds',
      })
      .exactOptional(),
    max_callback_backoff_delay_ms: z
      .string()
      .default('900000')
      .meta({ description: 'Maximum delay for a failed callback in milliseconds' })
      .exactOptional(),
    media: MediaSchema.exactOptional(),
    on_call_pager: z
      .string()
      .meta({
        description:
          'Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.',
      })
      .exactOptional(),
    pass_through: z
      .boolean()
      .default(true)
      .meta({
        description:
          "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
      })
      .exactOptional(),
    sent_status: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.',
      })
      .exactOptional(),
    unhealthy_interval: z
      .int()
      .default(30)
      .meta({
        description:
          'Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.',
      })
      .exactOptional(),
    webhooks: WebhooksSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        callback_backoff_delay_ms: 3000,
        callback_persist: true,
        max_callback_backoff_delay_ms: 900000,
        media: { auto_download: ['image', 'document', 'audio'] },
        on_call_pager: '<WA_ID of valid WhatsApp contact>',
        pass_through: false,
        sent_status: false,
        webhooks: { max_concurrent_requests: 12, url: '<Webhook URL, https>' },
      },
    ],
  })

export type ApplicationSettings = z.infer<typeof ApplicationSettingsSchema>

export const AudioByIdSchema = z
  .object({ id: z.string() })
  .meta({ examples: [{ id: '<Media Id, from Media API>' }] })

export type AudioById = z.infer<typeof AudioByIdSchema>

export const ProviderSchema = z
  .object({ name: z.string() })
  .meta({ examples: [{ name: '<Provider Name from Media Provider API, optional' }] })

export type Provider = z.infer<typeof ProviderSchema>

export const AudioByProviderSchema = z
  .object({ link: z.string(), provider: ProviderSchema })
  .meta({
    examples: [
      {
        link: '<Link to Audio, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  })

export type AudioByProvider = z.infer<typeof AudioByProviderSchema>

export const AudioSchema = z
  .xor([AudioByIdSchema, AudioByProviderSchema])
  .meta({ description: 'The media object containing audio' })

export type Audio = z.infer<typeof AudioSchema>

export const BackupSettingsSchema = z
  .object({
    data: z
      .string()
      .meta({ description: 'The data that has been backed up, encrypted for security.' })
      .exactOptional(),
  })
  .meta({ description: '', examples: [{ data: 'encrypted-backup-data' }] })

export type BackupSettings = z.infer<typeof BackupSettingsSchema>

export const BackupSettingsRequestBodySchema = z
  .object({
    password: z.string().meta({ description: 'Used to encrypt backup data for security' }),
  })
  .meta({ examples: [{ password: '<Password for Backup>' }] })

export type BackupSettingsRequestBody = z.infer<typeof BackupSettingsRequestBodySchema>

export const BackupSettingsResponseSchema = z
  .object({ settings: BackupSettingsSchema.exactOptional() })
  .meta({
    description:
      'Save the data value as that will be used along with your password to restore the information.',
    examples: [{ settings: { data: 'encrypted-backup-data' } }],
  })

export type BackupSettingsResponse = z.infer<typeof BackupSettingsResponseSchema>

export const BasicSchema = z
  .object({ password: z.string().exactOptional(), username: z.string().exactOptional() })
  .meta({ description: '', examples: [{ password: 'your-password', username: 'your-username' }] })

export type Basic = z.infer<typeof BasicSchema>

export const BusinessProfileSchema = z
  .object({
    address: z.string().meta({ description: 'Address of the business\nMaximum of 256 characters' }),
    description: z
      .string()
      .meta({ description: 'Description of the business\nMaximum of 256 characters' }),
    email: z
      .string()
      .meta({ description: 'Email address to contact the business\nMaximum of 128 characters' }),
    vertical: z
      .string()
      .meta({ description: 'Industry of the business\nMaximum of 128 characters' }),
    websites: z
      .array(z.string())
      .meta({
        description:
          'URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each',
      }),
  })
  .meta({
    examples: [
      {
        address: '<Business Profile Address>',
        description: '<Business Profile Description>',
        email: '<Business Profile Email>',
        vertical: '<Business Profile Vertical>',
        websites: ['https://www.whatsapp.com', 'https://www.facebook.com'],
      },
    ],
  })

export type BusinessProfile = z.infer<typeof BusinessProfileSchema>

export const BusinessSettingsBusinessSchema = z
  .object({ profile: BusinessProfileSchema.exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        profile: {
          address: 'new-business-address',
          description: 'business-description',
          email: 'new-business-email',
          vertical: 'business-industry',
          websites: ['website-1', 'website-2'],
        },
      },
    ],
  })

export type BusinessSettingsBusiness = z.infer<typeof BusinessSettingsBusinessSchema>

export const BusinessSettingsSchema = z
  .object({ business: BusinessSettingsBusinessSchema.exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        business: {
          profile: {
            address: 'new-business-address',
            description: 'business-description',
            email: 'new-business-email',
            vertical: 'business-industry',
            websites: ['website-1', 'website-2'],
          },
        },
      },
    ],
  })

export type BusinessSettings = z.infer<typeof BusinessSettingsSchema>

export const CheckContactSchema = z
  .object({
    input: z
      .string()
      .meta({ description: 'The value you sent in the contacts field of the JSON request.' })
      .exactOptional(),
    status: z
      .enum(['processing', 'valid', 'invalid'])
      .meta({ description: 'Status of the user.' })
      .exactOptional(),
    wa_id: z
      .string()
      .meta({
        description:
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
      })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [{ input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' }],
  })

export type CheckContact = z.infer<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = z
  .object({
    blocking: z
      .enum(['no_wait', 'wait'])
      .default('no_wait')
      .meta({
        description:
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
      })
      .exactOptional(),
    contacts: z
      .array(z.string())
      .meta({
        description:
          'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
      }),
  })
  .meta({ examples: [{ blocking: 'wait', contacts: ['{{Recipient-WA-ID}}'] }] })

export type CheckContactRequestBody = z.infer<typeof CheckContactRequestBodySchema>

export const ErrorSchema = z
  .object({
    code: z
      .int32()
      .meta({
        description:
          'See the https://developers.facebook.com/docs/whatsapp/api/errors for more information.',
      })
      .exactOptional(),
    details: z.string().meta({ description: 'error detail' }).exactOptional(),
    href: z.string().meta({ description: 'location for error detail' }).exactOptional(),
    title: z.string().meta({ description: 'error title' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const MetaSchema = z
  .object({
    api_status: z.enum(['deprecated', 'experimental', 'stable']).exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({
    description: 'Contains generic information such as WhatsApp Business API Client version.',
    examples: [{ api_status: 'stable', version: 'whatsapp-business-api-client-version' }],
  })

export type Meta = z.infer<typeof MetaSchema>

export const ResponseSchema = z
  .object({
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'Only returned with a failed request. Contains an array of error objects that are present when there is an error. ',
      })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        errors: [
          { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
        ],
        meta: { api_status: 'deprecated', version: 'whatsapp-business-api-client-version' },
      },
    ],
  })

export type Response = z.infer<typeof ResponseSchema>

export const CheckContactResponseSchema = z
  .intersection(ResponseSchema, z.object({ contacts: z.array(CheckContactSchema).exactOptional() }))
  .meta({
    description: '',
    examples: [
      {
        contacts: [
          { input: '1-631-555-1002', status: 'processing' },
          { input: '6315551003', status: 'processing' },
          { input: '+54 9 11 5612-1008', status: 'processing' },
          { input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' },
        ],
      },
    ],
  })

export type CheckContactResponse = z.infer<typeof CheckContactResponseSchema>

export const GatewayStatusSchema = z
  .enum(['connected', 'connecting', 'disconnected', 'uninitialized', 'unregistered'])
  .meta({ description: '' })

export type GatewayStatus = z.infer<typeof GatewayStatusSchema>

export const GatewayNodeStatusSchema = z
  .object({
    gateway_status: z.string().exactOptional(),
    role: z.enum(['primary_master', 'secondary_master', 'coreapp']).exactOptional(),
  })
  .meta({ description: '', examples: [{ gateway_status: 'connected', role: 'coreapp' }] })

export type GatewayNodeStatus = z.infer<typeof GatewayNodeStatusSchema>

export const CheckHealthResponseSchema = z
  .object({
    health: z
      .xor([GatewayStatusSchema, z.record(z.string(), GatewayNodeStatusSchema)])
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        health: {
          'your-hostname1:your-container-id1': {
            gateway_status: 'connected',
            role: 'primary_master',
          },
          'your-hostname2:your-container-id2': {
            gateway_status: 'disconnected',
            role: 'secondary_master',
          },
        },
      },
    ],
  })

export type CheckHealthResponse = z.infer<typeof CheckHealthResponseSchema>

export const ConfigBearerSchema = z
  .object({ bearer: z.string() })
  .meta({ examples: [{ bearer: '<Bearer Auth Token>' }] })

export type ConfigBearer = z.infer<typeof ConfigBearerSchema>

export const ConfigBasicSchema = z
  .object({ basic: BasicSchema.exactOptional() })
  .meta({ examples: [{ basic: { password: 'your-password', username: 'your-username' } }] })

export type ConfigBasic = z.infer<typeof ConfigBasicSchema>

export const ConfigSchema = z.xor([ConfigBearerSchema, ConfigBasicSchema])

export type Config = z.infer<typeof ConfigSchema>

export const EmailSchema = z
  .object({ email: z.string(), type: z.string() })
  .meta({ examples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }] })

export type Email = z.infer<typeof EmailSchema>

export const NameSchema = z
  .object({
    first_name: z.string().meta({ description: 'First name' }).exactOptional(),
    formatted_name: z.string().meta({ description: 'Full name as it normally appears' }),
    last_name: z.string().meta({ description: 'Last name' }).exactOptional(),
    prefix: z.string().meta({ description: 'Name preffix' }).exactOptional(),
    suffix: z.string().meta({ description: 'Name suffix' }).exactOptional(),
  })
  .meta({
    description: 'Full contact name',
    examples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
  })

export type Name = z.infer<typeof NameSchema>

export const OrgSchema = z
  .object({
    company: z.string().meta({ description: "Name of the contact's company" }),
    department: z
      .string()
      .meta({ description: "Name of the contact's department" })
      .exactOptional(),
    title: z.string().meta({ description: "Contact's business title" }).exactOptional(),
  })
  .meta({
    description: 'Contact organization information',
    examples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }],
  })

export type Org = z.infer<typeof OrgSchema>

export const PhoneSchema = z
  .object({
    phone: z.string().exactOptional(),
    type: z
      .string()
      .meta({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' })
      .exactOptional(),
    wa_id: z.string().meta({ description: 'WhatsApp ID' }).exactOptional(),
  })
  .meta({ examples: [{ phone: '+1 (650) 555-1234', type: 'WORK', wa_id: '16505551234' }] })

export type Phone = z.infer<typeof PhoneSchema>

export const UrlSchema = z
  .object({
    type: z.string().meta({ description: 'Standard Values: HOME, WORK' }).exactOptional(),
    url: z.string().meta({ description: 'URL' }).exactOptional(),
  })
  .meta({
    description: 'Standard Values: HOME, WORK',
    examples: [{ type: 'WORK', url: 'https://www.facebook.com' }],
  })

export type Url = z.infer<typeof UrlSchema>

export const ContactSchema = z
  .object({
    addresses: z
      .array(AddressSchema)
      .meta({ description: 'Full contact address(es)' })
      .exactOptional(),
    birthday: z.string().meta({ description: 'YYYY-MM-DD formatted string' }).exactOptional(),
    emails: z.array(EmailSchema).meta({ description: 'Contact email address(es)' }).exactOptional(),
    ims: z.array(z.string()).meta({ description: '' }).exactOptional(),
    name: NameSchema.exactOptional(),
    org: OrgSchema.exactOptional(),
    phones: z.array(PhoneSchema).meta({ description: 'Contact phone number(s)' }).exactOptional(),
    urls: z.array(UrlSchema).meta({ description: 'Contact URL(s)' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        addresses: [
          {
            city: 'Menlo Park',
            country: 'United States',
            country_code: 'us',
            state: 'CA',
            street: '1 Hacker Way',
            type: 'HOME',
            zip: '94025',
          },
          {
            city: 'Menlo Park',
            country: 'United States',
            country_code: 'us',
            state: 'CA',
            street: '200 Jefferson Dr',
            type: 'WORK',
            zip: '94025',
          },
        ],
        birthday: '2012-08-18',
        emails: [
          { email: 'test@fb.com', type: 'WORK' },
          { email: 'test@whatsapp.com', type: 'WORK' },
        ],
        name: { first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' },
        org: { company: 'WhatsApp', department: 'Design', title: 'Manager' },
        phones: [
          { phone: '+1 (940) 555-1234', type: 'HOME' },
          { phone: '+1 (650) 555-1234', type: 'WORK', wa_id: '16505551234' },
        ],
        urls: [{ type: 'WORK', url: 'https://www.facebook.com' }],
      },
    ],
  })

export type Contact = z.infer<typeof ContactSchema>

export const CreateGroupRequestBodySchema = z
  .object({ subject: z.string() })
  .meta({ examples: [{ subject: '<Group Subject>' }] })

export type CreateGroupRequestBody = z.infer<typeof CreateGroupRequestBodySchema>

export const CreateUserRequestBodySchema = z
  .object({
    password: z.string().meta({ description: 'username' }),
    username: z.string().meta({ description: 'password' }),
  })
  .meta({ examples: [{ password: 'password', username: 'username' }] })

export type CreateUserRequestBody = z.infer<typeof CreateUserRequestBodySchema>

export const CurrencySchema = z
  .object({ amount_1000: z.int32(), currency_code: z.string() })
  .meta({ description: '', examples: [{ amount_1000: 100990, currency_code: 'USD' }] })

export type Currency = z.infer<typeof CurrencySchema>

export const DateTimeComponentSchema = z
  .object({
    day_of_month: z.int32().meta({ description: 'The day of month' }).exactOptional(),
    day_of_week: z
      .union([
        z.literal('1'),
        z.literal('2'),
        z.literal('3'),
        z.literal('4'),
        z.literal('5'),
        z.literal('6'),
        z.literal('7'),
      ])
      .meta({
        description:
          'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
      })
      .exactOptional(),
    hour: z.int32().meta({ description: 'The hour' }).exactOptional(),
    minute: z.int32().meta({ description: 'The minute' }).exactOptional(),
    month: z.int32().meta({ description: 'The month' }).exactOptional(),
    year: z.int32().meta({ description: 'The year' }).exactOptional(),
  })
  .meta({
    description: 'Date/time by component',
    examples: [{ day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 }],
  })

export type DateTimeComponent = z.infer<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = z
  .object({
    timestamp: z.int32().meta({ description: 'Epoch timestamp in seconds' }).exactOptional(),
  })
  .meta({ description: 'Date/time by Unix epoch', examples: [{ timestamp: 123456789 }] })

export type DateTimeUnixEpoch = z.infer<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = z
  .object({
    component: DateTimeComponentSchema.exactOptional(),
    unix_epoch: DateTimeUnixEpochSchema.exactOptional(),
  })
  .meta({
    description:
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
    examples: [
      {
        component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
      },
    ],
  })

export type DateTimeObject = z.infer<typeof DateTimeObjectSchema>

export const UserRoleSchema = z.enum(['ROLE_ADMIN', 'ROLE_USER']).meta({ description: '' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const DetailedUserResponseItemSchema = z
  .object({ ROLES: UserRoleSchema.exactOptional(), username: z.string().exactOptional() })
  .meta({ description: '', examples: [{ ROLES: 'ROLE_USER', username: 'username' }] })

export type DetailedUserResponseItem = z.infer<typeof DetailedUserResponseItemSchema>

export const DetailedUserResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({ users: z.array(DetailedUserResponseItemSchema).exactOptional() }),
  )
  .meta({ description: '', examples: [{ users: [{ ROLES: 'ROLE_USER', username: 'username' }] }] })

export type DetailedUserResponse = z.infer<typeof DetailedUserResponseSchema>

export const DocumentByIdSchema = z
  .object({ caption: z.string(), filename: z.string(), id: z.string() })
  .meta({
    examples: [
      { caption: '<Message Caption>', filename: '<Filename>', id: '<Media Id, from Media API>' },
    ],
  })

export type DocumentById = z.infer<typeof DocumentByIdSchema>

export const DocumentByProviderSchema = z
  .object({ caption: z.string(), filename: z.string(), link: z.string(), provider: ProviderSchema })
  .meta({
    examples: [
      {
        caption: '<Message Caption>',
        filename: '<Filename>',
        link: '<Link to PDF, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  })

export type DocumentByProvider = z.infer<typeof DocumentByProviderSchema>

export const DocumentSchema = z
  .xor([DocumentByIdSchema, DocumentByProviderSchema])
  .meta({ description: 'The media object containing a document' })

export type Document = z.infer<typeof DocumentSchema>

export const EnableTwoStepRequestBodySchema = z
  .object({ pin: z.string() })
  .meta({ examples: [{ pin: 'your-6-digit-pin' }] })

export type EnableTwoStepRequestBody = z.infer<typeof EnableTwoStepRequestBodySchema>

export const GetBusinessProfileResponseSchema = z
  .intersection(ResponseSchema, z.object({ settings: BusinessSettingsSchema.exactOptional() }))
  .meta({
    description: '',
    examples: [
      {
        settings: {
          business: {
            profile: {
              address: 'new-business-address',
              description: 'business-description',
              email: 'new-business-email',
              vertical: 'business-industry',
              websites: ['website-1', 'website-2'],
            },
          },
        },
      },
    ],
  })

export type GetBusinessProfileResponse = z.infer<typeof GetBusinessProfileResponseSchema>

export const MediaProviderSchema = z
  .object({
    config: ConfigSchema.exactOptional(),
    name: z.string().meta({ description: 'The name for the provider' }).exactOptional(),
    type: z.string().meta({ description: 'The type of provider' }).exactOptional(),
  })
  .meta({
    examples: [{ config: { bearer: '<Bearer Auth Token>' }, name: '<Provider Name>', type: 'www' }],
  })

export type MediaProvider = z.infer<typeof MediaProviderSchema>

export const MediaProviderSettingsApplicationMediaSchema = z
  .object({ providers: z.array(MediaProviderSchema).exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        providers: [
          {
            config: { basic: { password: 'your-password', username: 'your-username' } },
            name: 'your-first-provider',
            type: 'www',
          },
          { config: { bearer: 'your-bearer-token' }, name: 'your-second-provider', type: 'www' },
        ],
      },
    ],
  })

export type MediaProviderSettingsApplicationMedia = z.infer<
  typeof MediaProviderSettingsApplicationMediaSchema
>

export const MediaProviderSettingsApplicationSchema = z
  .object({ media: MediaProviderSettingsApplicationMediaSchema.exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        media: {
          providers: [
            {
              config: { basic: { password: 'your-password', username: 'your-username' } },
              name: 'your-first-provider',
              type: 'www',
            },
            { config: { bearer: 'your-bearer-token' }, name: 'your-second-provider', type: 'www' },
          ],
        },
      },
    ],
  })

export type MediaProviderSettingsApplication = z.infer<
  typeof MediaProviderSettingsApplicationSchema
>

export const MediaProviderSettingsSchema = z
  .object({ application: MediaProviderSettingsApplicationSchema.exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        application: {
          media: {
            providers: [
              {
                config: { basic: { password: 'your-password', username: 'your-username' } },
                name: 'your-first-provider',
                type: 'www',
              },
              {
                config: { bearer: 'your-bearer-token' },
                name: 'your-second-provider',
                type: 'www',
              },
            ],
          },
        },
      },
    ],
  })

export type MediaProviderSettings = z.infer<typeof MediaProviderSettingsSchema>

export const GetMediaProvidersResponseSchema = z
  .intersection(ResponseSchema, z.object({ settings: MediaProviderSettingsSchema.exactOptional() }))
  .meta({
    description: '',
    examples: [
      {
        settings: {
          application: {
            media: {
              providers: [
                {
                  config: { basic: { password: 'your-password', username: 'your-username' } },
                  name: 'your-first-provider',
                  type: 'www',
                },
                {
                  config: { bearer: 'your-bearer-token' },
                  name: 'your-second-provider',
                  type: 'www',
                },
              ],
            },
          },
        },
      },
    ],
  })

export type GetMediaProvidersResponse = z.infer<typeof GetMediaProvidersResponseSchema>

export const ProfileAboutSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
      }),
  })
  .meta({ examples: [{ text: '<About Profile>' }] })

export type ProfileAbout = z.infer<typeof ProfileAboutSchema>

export const ProfileAboutSettingsProfileSchema = z
  .object({ about: ProfileAboutSchema.exactOptional() })
  .meta({ description: '', examples: [{ about: { text: 'your-profile-about-text' } }] })

export type ProfileAboutSettingsProfile = z.infer<typeof ProfileAboutSettingsProfileSchema>

export const ProfileAboutSettingsSchema = z
  .object({ profile: ProfileAboutSettingsProfileSchema.exactOptional() })
  .meta({
    description: '',
    examples: [{ profile: { about: { text: 'your-profile-about-text' } } }],
  })

export type ProfileAboutSettings = z.infer<typeof ProfileAboutSettingsSchema>

export const GetProfileAboutResponseSchema = z
  .object({ settings: ProfileAboutSettingsSchema.exactOptional() })
  .meta({
    description: '',
    examples: [{ settings: { profile: { about: { text: 'your-profile-about-text' } } } }],
  })

export type GetProfileAboutResponse = z.infer<typeof GetProfileAboutResponseSchema>

export const ProfilePhotoSettingsSchema = z
  .object({
    profile: z
      .object({ photo: z.object({ link: z.string().exactOptional() }).exactOptional() })
      .exactOptional(),
  })
  .meta({ description: '', examples: [{ profile: { photo: { link: 'profile-photo-url' } } }] })

export type ProfilePhotoSettings = z.infer<typeof ProfilePhotoSettingsSchema>

export const GetProfilePhotoResponseSchema = z
  .object({ settings: ProfilePhotoSettingsSchema.exactOptional() })
  .meta({
    description: '',
    examples: [{ settings: { profile: { photo: { link: 'profile-photo-url' } } } }],
  })

export type GetProfilePhotoResponse = z.infer<typeof GetProfilePhotoResponseSchema>

export const GroupSchema = z
  .object({
    creation_time: z.int32().meta({ description: 'timestamp' }).exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ description: '', examples: [{ creation_time: 123456789, id: 'your-group-id' }] })

export type Group = z.infer<typeof GroupSchema>

export const GroupAdminRequestBodySchema = z
  .object({
    wa_ids: z
      .array(z.string())
      .meta({
        description: 'The WhatsApp IDs of the people to be added or removed as group admins',
      }),
  })
  .meta({ examples: [{ wa_ids: ['<Recipient WA-ID, from Contacts API>'] }] })

export type GroupAdminRequestBody = z.infer<typeof GroupAdminRequestBodySchema>

export const GroupInfoSchema = z
  .object({
    admins: z
      .array(z.string())
      .meta({
        description:
          'Group administrators\nLists IDs of the creator of the group and any administrators added',
      })
      .exactOptional(),
    creation_time: z.int32().meta({ description: 'Group creation time' }).exactOptional(),
    creator: z.string().meta({ description: 'ID of the creator of this group' }).exactOptional(),
    participants: z
      .array(z.string())
      .meta({
        description:
          'Participants of the group\nThis is an array of all the IDs of the participants in the group. Initially, this will be the creator of the group.',
      })
      .exactOptional(),
    subject: z.string().meta({ description: 'Subject of the group' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        admins: ['whatsapp-id-1', 'whatsapp-id-2'],
        creation_time: 123456789,
        creator: 'whatsapp-id-1',
        participants: ['whatsapp-id-3', 'whatsapp-id-4', 'whatsapp-id-5'],
        subject: 'your-group-subject',
      },
    ],
  })

export type GroupInfo = z.infer<typeof GroupInfoSchema>

export const GroupInviteSchema = z
  .object({ link: z.string().exactOptional() })
  .meta({ description: '', examples: [{ link: 'group-invite-link' }] })

export type GroupInvite = z.infer<typeof GroupInviteSchema>

export const GroupInviteResponseSchema = z
  .intersection(ResponseSchema, z.object({ groups: z.array(GroupInviteSchema).exactOptional() }))
  .meta({ description: '', examples: [{ groups: [{ link: 'group-invite-link' }] }] })

export type GroupInviteResponse = z.infer<typeof GroupInviteResponseSchema>

export const GroupResponseSchema = z
  .intersection(ResponseSchema, z.object({ groups: z.array(GroupInfoSchema).exactOptional() }))
  .meta({
    description: '',
    examples: [
      {
        groups: [
          {
            admins: ['whatsapp-id-1', 'whatsapp-id-2'],
            creation_time: 123456789,
            creator: 'whatsapp-id-1',
            participants: ['whatsapp-id-3', 'whatsapp-id-4', 'whatsapp-id-5'],
            subject: 'your-group-subject',
          },
        ],
      },
    ],
  })

export type GroupResponse = z.infer<typeof GroupResponseSchema>

export const GroupsResponseSchema = z
  .intersection(ResponseSchema, z.object({ groups: z.array(GroupSchema).exactOptional() }))
  .meta({
    description: '',
    examples: [{ groups: [{ creation_time: 123456789, id: 'your-group-id' }] }],
  })

export type GroupsResponse = z.infer<typeof GroupsResponseSchema>

export const LanguageSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
      }),
    policy: z
      .enum(['fallback', 'deterministic'])
      .meta({ description: 'The language policy the message should follow' }),
  })
  .meta({ examples: [{ code: 'en', policy: 'deterministic' }] })

export type Language = z.infer<typeof LanguageSchema>

export const LocalizableParamSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    date_time: DateTimeObjectSchema.exactOptional(),
    default: z.string().meta({ description: 'Default text if localization fails' }),
  })
  .meta({ examples: [{ default: '<param value>' }] })

export type LocalizableParam = z.infer<typeof LocalizableParamSchema>

export const HsmSchema = z
  .object({
    element_name: z
      .string()
      .meta({
        description: 'The element name that indicates which template to use within the namespace',
      }),
    language: LanguageSchema,
    localizable_params: z
      .array(LocalizableParamSchema)
      .meta({
        description: 'This field is an array of values to apply to variables in the template',
      }),
    namespace: z.string().meta({ description: 'The namespace that will be used' }),
  })
  .meta({
    description:
      'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
    examples: [
      {
        element_name: 'hello_world',
        language: { code: 'en', policy: 'deterministic' },
        localizable_params: [{ default: '1234' }],
        namespace: 'business_a_namespace',
      },
    ],
  })

export type Hsm = z.infer<typeof HsmSchema>

export const ImageByIdSchema = z
  .object({ caption: z.string(), id: z.string() })
  .meta({ examples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }] })

export type ImageById = z.infer<typeof ImageByIdSchema>

export const ImageByProviderSchema = z
  .object({ caption: z.string(), link: z.string(), provider: ProviderSchema })
  .meta({
    examples: [
      {
        caption: '<Media Caption>',
        link: '<Link to Image, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  })

export type ImageByProvider = z.infer<typeof ImageByProviderSchema>

export const ImageSchema = z
  .xor([ImageByIdSchema, ImageByProviderSchema])
  .meta({ description: 'The media object containing an image' })

export type Image = z.infer<typeof ImageSchema>

export const LocationSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'Address of the location. Only displayed if name is present.' }),
    latitude: z.string().meta({ description: 'Latitude of the location' }),
    longitude: z.string().meta({ description: 'Longitude of the location' }),
    name: z.string().meta({ description: 'Name of the location' }),
  })
  .meta({
    examples: [
      {
        address: "<Location's Address>",
        latitude: '<Latitude>',
        longitude: '<Longitude>',
        name: '<Location Name>',
      },
    ],
  })

export type Location = z.infer<typeof LocationSchema>

export const LoginAdminRequestBodySchema = z
  .object({ new_password: z.string() })
  .meta({ examples: [{ new_password: '<New Admin Password>' }] })

export type LoginAdminRequestBody = z.infer<typeof LoginAdminRequestBodySchema>

export const MarkMessageAsReadRequestBodySchema = z
  .object({ status: z.string().default('read') })
  .meta({ examples: [{ status: 'read' }] })

export type MarkMessageAsReadRequestBody = z.infer<typeof MarkMessageAsReadRequestBodySchema>

export const MessageSchema = z
  .object({ id: z.string().exactOptional() })
  .meta({ description: '', examples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] })

export type Message = z.infer<typeof MessageSchema>

export const MessageContextSchema = z
  .object({
    from: z.string().meta({ description: 'Sender Whatsapp id of context-message' }).exactOptional(),
    group_id: z.string().meta({ description: 'GroupId of context message' }).exactOptional(),
    id: z.string().meta({ description: 'message id' }).exactOptional(),
    mentions: z.array(z.string()).meta({ description: 'Whats app ids' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        from: 'sender-wa-id-of-context-message',
        group_id: 'group-id-of-context-message',
        id: 'message-id-of-context-message',
        mentions: ['wa-id1', 'wa-id2'],
      },
    ],
  })

export type MessageContext = z.infer<typeof MessageContextSchema>

export const MessageResponseSchema = z
  .intersection(ResponseSchema, z.object({ messages: z.array(MessageSchema).exactOptional() }))
  .meta({ description: '', examples: [{ messages: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] }] })

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessageTypeSchema = z
  .enum([
    'audio',
    'contacts',
    'document',
    'hsm',
    'image',
    'location',
    'text',
    'video',
    'voice',
    'unknown',
  ])
  .default('text')
  .meta({ description: 'type of the message' })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const ProfilePhotoSettingsProfilePhotoSchema = z
  .object({ link: z.string().exactOptional() })
  .meta({ description: '', examples: [{ link: 'profile-photo-url' }] })

export type ProfilePhotoSettingsProfilePhoto = z.infer<
  typeof ProfilePhotoSettingsProfilePhotoSchema
>

export const ProfilePhotoSettingsProfileSchema = z
  .object({ photo: ProfilePhotoSettingsProfilePhotoSchema.exactOptional() })
  .meta({ description: '', examples: [{ photo: { link: 'profile-photo-url' } }] })

export type ProfilePhotoSettingsProfile = z.infer<typeof ProfilePhotoSettingsProfileSchema>

export const RegisterAccountRequestBodySchema = z
  .object({ code: z.string() })
  .meta({ examples: [{ code: 'your-registration-code-received-by-sms-or-voice-call' }] })

export type RegisterAccountRequestBody = z.infer<typeof RegisterAccountRequestBodySchema>

export const RemoveGroupParticipantRequestBodySchema = z
  .object({ wa_ids: z.array(z.string()).meta({ description: '' }) })
  .meta({ examples: [{ wa_ids: ['{{Recipient-WA-ID}}'] }] })

export type RemoveGroupParticipantRequestBody = z.infer<
  typeof RemoveGroupParticipantRequestBodySchema
>

export const RequestCodeAccountSchema = z
  .object({ vname: z.string().exactOptional() })
  .meta({ description: '', examples: [{ vname: 'decoded-vname-from-cert' }] })

export type RequestCodeAccount = z.infer<typeof RequestCodeAccountSchema>

export const RequestCodeRequestBodySchema = z
  .object({
    cc: z
      .string()
      .meta({ description: 'Numerical country code for the phone number you are registering' }),
    cert: z.string().meta({ description: 'Base64-encoded Verified Name certificate' }),
    method: z
      .enum(['sms', 'voice'])
      .meta({ description: 'Method of receiving your registration code' }),
    phone_number: z
      .string()
      .meta({
        description:
          'Phone number you are registering, without the country code or plus symbol (+)',
      }),
    pin: z
      .string()
      .meta({
        description:
          'Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        cc: '<Country Code>',
        cert: '<Valid Cert from Business Manager>',
        method: '< sms | voice >',
        phone_number: '<Phone Number>',
        pin: '<Two-Step Verification PIN',
      },
    ],
  })

export type RequestCodeRequestBody = z.infer<typeof RequestCodeRequestBodySchema>

export const RequestCodeResponseSchema = z
  .object({ account: z.array(RequestCodeAccountSchema).exactOptional() })
  .meta({ description: '', examples: [{ account: [{ vname: 'decoded-vname-from-cert' }] }] })

export type RequestCodeResponse = z.infer<typeof RequestCodeResponseSchema>

export const RestoreSettingsRequestBodySchema = z
  .object({
    data: z
      .string()
      .meta({ description: 'The data that was returned by the /v1/settings/backup API call' }),
    password: z
      .string()
      .meta({
        description:
          'The password you used in the /v1/settings/backup API call to encrypt the backup data',
      }),
  })
  .meta({
    examples: [{ data: '<Data to Restore, from Backup API>', password: '<Password for Backup>' }],
  })

export type RestoreSettingsRequestBody = z.infer<typeof RestoreSettingsRequestBodySchema>

export const TextSchema = z
  .object({ body: z.string() })
  .meta({ examples: [{ body: '<Message Text>' }] })

export type Text = z.infer<typeof TextSchema>

export const VideoByIdSchema = z
  .object({ caption: z.string(), id: z.string() })
  .meta({ examples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }] })

export type VideoById = z.infer<typeof VideoByIdSchema>

export const VideoByProviderSchema = z
  .object({ caption: z.string(), link: z.string(), provider: ProviderSchema })
  .meta({
    examples: [
      {
        caption: '<Message Caption>',
        link: '<Link to Video, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  })

export type VideoByProvider = z.infer<typeof VideoByProviderSchema>

export const VideoSchema = z
  .xor([VideoByIdSchema, VideoByProviderSchema])
  .meta({ description: 'The media object containing a video' })

export type Video = z.infer<typeof VideoSchema>

export const SendMessageRequestBodySchema = z
  .object({
    audio: AudioSchema.exactOptional(),
    contacts: z.array(ContactSchema).meta({ description: '' }).exactOptional(),
    document: DocumentSchema.exactOptional(),
    hsm: HsmSchema.exactOptional(),
    image: ImageSchema.exactOptional(),
    location: LocationSchema.exactOptional(),
    preview_url: z
      .boolean()
      .meta({
        description:
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://. For more information, see the Sending URLs in Text Messages section.',
      })
      .exactOptional(),
    recipient_type: z
      .enum(['individual', 'group'])
      .default('individual')
      .meta({
        description:
          'Determines whether the recipient is an individual or a group\nSpecifying recipient_type in the request is optional when the value is individual.\nHowever, recipient_type is required when using group. If sending a text message to a group, see the Sending Group Messages documentation.',
      })
      .exactOptional(),
    text: TextSchema.exactOptional(),
    to: z
      .string()
      .meta({
        description:
          'When recipient_type is individual, this field is the WhatsApp ID (phone number) returned from contacts endpoint. When recipient_type is group, this field is the WhatsApp group ID.',
      }),
    ttl: z.object({}).exactOptional(),
    type: MessageTypeSchema.exactOptional(),
    video: VideoSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        preview_url: true,
        recipient_type: 'individual',
        text: { body: 'your-text-message-content' },
        to: '{whatsapp-id}',
        type: 'text',
      },
    ],
  })

export type SendMessageRequestBody = z.infer<typeof SendMessageRequestBodySchema>

export const SetShardsRequestBodySchema = z
  .object({
    cc: z.string(),
    phone_number: z.string(),
    pin: z.string(),
    shards: z.union([
      z.literal('1'),
      z.literal('2'),
      z.literal('4'),
      z.literal('8'),
      z.literal('16'),
      z.literal('32'),
    ]),
  })
  .meta({
    examples: [
      { cc: '<Country Code>', phone_number: '<Phone Number>', pin: '<Two-Step PIN>', shards: 32 },
    ],
  })

export type SetShardsRequestBody = z.infer<typeof SetShardsRequestBodySchema>

export const UpdateGroupInfoRequestBodySchema = z
  .object({ subject: z.string() })
  .meta({ examples: [{ subject: '<New Group Subject>' }] })

export type UpdateGroupInfoRequestBody = z.infer<typeof UpdateGroupInfoRequestBodySchema>

export const UpdateUserRequestBodySchema = z
  .object({ password: z.string().meta({ description: 'password' }) })
  .meta({ examples: [{ password: 'New Password' }] })

export type UpdateUserRequestBody = z.infer<typeof UpdateUserRequestBodySchema>

export const UploadMediaSchema = z
  .object({ id: z.string().exactOptional() })
  .meta({ description: '', examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] })

export type UploadMedia = z.infer<typeof UploadMediaSchema>

export const UploadMediaResponseSchema = z
  .intersection(ResponseSchema, z.object({ media: z.array(UploadMediaSchema).exactOptional() }))
  .meta({
    description: '',
    examples: [{ media: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] }],
  })

export type UploadMediaResponse = z.infer<typeof UploadMediaResponseSchema>

export const UserLoginResponseItemSchema = z
  .object({
    expires_after: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Token expiration timestamp. By default, this is 7 days.' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'Authentication token to be used for all other WhatsApp Business API calls. The token must be sent in the authorization header in the format:\nAuthorization: Bearer <authentication-token>',
      })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        expires_after: '2018-03-01 15:29:26+00:00',
        token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
      },
    ],
  })

export type UserLoginResponseItem = z.infer<typeof UserLoginResponseItemSchema>

export const UserLoginResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({ users: z.array(UserLoginResponseItemSchema).exactOptional() }),
  )
  .meta({
    description: '',
    examples: [
      {
        users: [
          {
            expires_after: '2018-03-01 15:29:26+00:00',
            token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
          },
        ],
      },
    ],
  })

export type UserLoginResponse = z.infer<typeof UserLoginResponseSchema>

export const UserResponseItemSchema = z
  .object({ username: z.string().exactOptional() })
  .meta({ description: '', examples: [{ username: 'username' }] })

export type UserResponseItem = z.infer<typeof UserResponseItemSchema>

export const UserResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({ users: z.array(UserResponseItemSchema).exactOptional() }),
  )
  .meta({ description: '', examples: [{ users: [{ username: 'username' }] }] })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const WebhookAudioSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Optional. Only present if specified.' })
      .exactOptional(),
    file: z
      .string()
      .meta({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({
        description:
          "Filename on the sender's device. This will only be present in audio and document media messages.",
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    mime_type: z.string().meta({ description: 'Mime type of media' }).exactOptional(),
    sha256: z.string().meta({ description: 'Checksum' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        file: 'absolute-filepath-on-coreapp',
        id: 'media-id',
        link: 'link-to-audio-file',
        mime_type: 'media-mime-type',
        sha256: 'checksum',
      },
    ],
  })

export type WebhookAudio = z.infer<typeof WebhookAudioSchema>

export const WebhookContactProfileSchema = z
  .object({
    name: z
      .string()
      .meta({ description: "Optional. As of v2.21.4, contains the sender's profile name." })
      .exactOptional(),
  })
  .meta({ description: '', examples: [{ name: 'sender-profile-name' }] })

export type WebhookContactProfile = z.infer<typeof WebhookContactProfileSchema>

export const WebhookContactSchema = z
  .object({
    profile: WebhookContactProfileSchema.exactOptional(),
    wa_id: z.string().meta({ description: 'The WhatsApp ID of the contact' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [{ profile: { name: 'Kerry Fisher' }, wa_id: '16315551234' }],
  })

export type WebhookContact = z.infer<typeof WebhookContactSchema>

export const WebhookDocumentSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Optional. Only present if specified.' })
      .exactOptional(),
    file: z
      .string()
      .meta({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({
        description:
          "Filename on the sender's device. This will only be present in audio and document media messages.",
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    mime_type: z.string().meta({ description: 'Mime type of media' }).exactOptional(),
    sha256: z.string().meta({ description: 'Checksum' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        caption: '80skaraokesonglistartist',
        file: '/usr/local/wamedia/shared/fc233119-733f-49c-bcbd-b2f68f798e33',
        id: 'fc233119-733f-49c-bcbd-b2f68f798e33',
        mime_type: 'application/pdf',
        sha256: '3b11fa6ef2bde1dd14726e09d3edaf782120919d06f6484f32d5d5caa4b8e',
      },
    ],
  })

export type WebhookDocument = z.infer<typeof WebhookDocumentSchema>

export const WebhookImageSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Optional. Only present if specified.' })
      .exactOptional(),
    file: z
      .string()
      .meta({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    mime_type: z.string().meta({ description: 'Mime type of media' }).exactOptional(),
    sha256: z.string().meta({ description: 'Checksum' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        caption: 'Check out my new phone!',
        file: '/usr/local/wamedia/shared/b1cf38-8734-4ad3-b4a1-ef0c10d0d683',
        id: 'b1c68f38-8734-4ad3-b4a1-ef0c10d683',
        mime_type: 'image/jpeg',
        sha256: '29ed500fa64eb55fc19dc4124acb300e5dcc54a0f822a301ae99944db',
      },
    ],
  })

export type WebhookImage = z.infer<typeof WebhookImageSchema>

export const WebhookLocationSchema = z
  .object({
    address: z.string().meta({ description: 'Address of the location' }).exactOptional(),
    latitude: z.number().meta({ description: 'Latitude of location being sent' }).exactOptional(),
    longitude: z.number().meta({ description: 'Longitude of location being sent' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the location' }).exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL for the website where the user downloaded the location information',
      })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        address: 'Main Street Beach, Santa Cruz, CA',
        latitude: 38.9806263495,
        longitude: -131.9428612257,
        name: 'Main Street Beach',
        url: 'https://foursquare.com/v/4d7031d35b5df7744',
      },
    ],
  })

export type WebhookLocation = z.infer<typeof WebhookLocationSchema>

export const WebhookSystemSchema = z
  .object({
    body: z.string().exactOptional(),
    type: z
      .enum([
        'group_created',
        'group_user_promoted',
        'group_user_demoted',
        'group_user_joined',
        'group_user_left',
        'group_subject_changed',
        'group_description_changed',
        'group_icon_changed',
        'group_icon_deleted',
        'group_invite_link_revoked',
        'user_identity_changed',
        'group_user_changed_number',
        'group_error_fetching_photo',
        'group_error_adding_users',
        'group_error_adding_user',
        'group_error_full_adding_users',
        'group_error_removing_user',
        'broadcast_list_created',
        'group_ended',
        'group_error_blocked_adding_user',
      ])
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        body: '+1 (650) 387-5246 added +1 (650) 644-8470',
        group_id: '16315558032-1530825318',
        operator: '16503875246',
        type: 'group_user_joined',
        users: ['16506448470'],
      },
    ],
  })

export type WebhookSystem = z.infer<typeof WebhookSystemSchema>

export const WebhookTextSchema = z
  .object({ body: z.string().meta({ description: 'Message text' }).exactOptional() })
  .meta({ description: '', examples: [{ body: 'text-message-content' }] })

export type WebhookText = z.infer<typeof WebhookTextSchema>

export const WebhookVideoSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Optional. Only present if specified.' })
      .exactOptional(),
    file: z
      .string()
      .meta({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    mime_type: z.string().meta({ description: 'Mime type of media' }).exactOptional(),
    sha256: z.string().meta({ description: 'Checksum' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        file: 'absolute-filepath-on-coreapp',
        id: 'media-id',
        link: 'link-to-video-file',
        mime_type: 'media-mime-type',
        sha256: 'checksum',
      },
    ],
  })

export type WebhookVideo = z.infer<typeof WebhookVideoSchema>

export const WebhookVoiceSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Optional. Only present if specified.' })
      .exactOptional(),
    file: z
      .string()
      .meta({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    mime_type: z.string().meta({ description: 'Mime type of media' }).exactOptional(),
    sha256: z.string().meta({ description: 'Checksum' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        file: '/usr/local/wamedia/shared/463e/b7ec/ff4e4d9bb1101879cbd411b2',
        id: '463eb7ec-ff4e-4d9b-b110-1879cbd411b2',
        mime_type: 'audio/ogg; codecs=opus',
        sha256: 'fa9e1807d936b7cebe63654ea3a7912b1fa9479220258d823590521ef53b0710',
      },
    ],
  })

export type WebhookVoice = z.infer<typeof WebhookVoiceSchema>

export const WebhookMessageSchema = z
  .object({
    audio: WebhookAudioSchema.exactOptional(),
    contacts: z.array(ContactSchema).exactOptional(),
    context: MessageContextSchema.exactOptional(),
    document: WebhookDocumentSchema.exactOptional(),
    errors: z.array(ErrorSchema).exactOptional(),
    from: z.string().meta({ description: 'WhatsApp ID of the sender' }).exactOptional(),
    group_id: z.string().meta({ description: 'Optional. WhatsApp group ID' }).exactOptional(),
    id: z.string().meta({ description: 'Message ID' }).exactOptional(),
    image: WebhookImageSchema.exactOptional(),
    location: WebhookLocationSchema.exactOptional(),
    system: WebhookSystemSchema.exactOptional(),
    text: WebhookTextSchema.exactOptional(),
    timestamp: z.string().meta({ description: 'Message received timestamp' }).exactOptional(),
    type: MessageTypeSchema.exactOptional(),
    video: WebhookVideoSchema.exactOptional(),
    voice: WebhookVoiceSchema.exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        from: '16315551234',
        id: 'ABGGFlA5FpafAgo6tHcNmNjXmuSf',
        text: { body: 'Hello this is an answer' },
        timestamp: '1518694235',
        type: 'text',
      },
    ],
  })

export type WebhookMessage = z.infer<typeof WebhookMessageSchema>

export const WebhookStatusSchema = z
  .object({
    errors: z.array(ErrorSchema).exactOptional(),
    id: z.string().meta({ description: 'Message ID' }).exactOptional(),
    recipient_id: z.string().meta({ description: 'WhatsApp ID of recipient' }).exactOptional(),
    status: z
      .enum(['sent', 'delivered', 'read', 'failed', 'deleted'])
      .meta({ description: 'Status of message' })
      .exactOptional(),
    timestamp: z.string().meta({ description: 'Timestamp of the status message' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        errors: [
          {
            code: 470,
            title:
              'Failed to send message because you are outside the support window for freeform messages to this user. Please use a valid HSM notification or reconsider.',
          },
        ],
        id: 'gBGGEgZHMlEfAgkM1RBkhDRr7t8',
        recipient_id: '12064001000',
        status: 'failed',
        timestamp: '1533332775',
      },
    ],
  })

export type WebhookStatus = z.infer<typeof WebhookStatusSchema>

export const WebhookEventSchema = z
  .object({
    contacts: z.array(WebhookContactSchema).exactOptional(),
    errors: z.array(ErrorSchema).exactOptional(),
    messages: z.array(WebhookMessageSchema).exactOptional(),
    statuses: z.array(WebhookStatusSchema).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        contacts: [{ profile: { name: 'Kerry Fisher' }, wa_id: '16315551234' }],
        messages: [
          {
            from: '16315551234',
            id: 'ABGGFlA5FpafAgo6tHcNmNjXmuSf',
            text: { body: 'Hello this is an answer' },
            timestamp: '1518694235',
            type: 'text',
          },
        ],
      },
    ],
  })

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'token', scheme: 'bearer', type: 'http' }
export const HttpBasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const postAccountHandler = defineHandler({
  json: RequestCodeRequestBodySchema,
  response: RequestCodeResponseSchema,
})

export const postAccountShardsHandler = defineHandler({ json: SetShardsRequestBodySchema })

export const postAccountVerifyHandler = defineHandler({ json: RegisterAccountRequestBodySchema })

export const postCertificatesExternalHandler = defineHandler({})

export const getCertificatesExternalCaHandler = defineHandler({})

export const getCertificatesWebhooksCaHandler = defineHandler({})

export const postCertificatesWebhooksCaHandler = defineHandler({})

export const deleteCertificatesWebhooksCaHandler = defineHandler({})

export const postContactsHandler = defineHandler({
  json: CheckContactRequestBodySchema,
  response: CheckContactResponseSchema,
})

export const getGroupsHandler = defineHandler({ response: GroupsResponseSchema })

export const postGroupsHandler = defineHandler({
  json: CreateGroupRequestBodySchema,
  response: GroupsResponseSchema,
})

export const getGroupsGroupIdHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  response: GroupResponseSchema,
})

export const putGroupsGroupIdHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  json: UpdateGroupInfoRequestBodySchema,
})

export const deleteGroupsGroupIdAdminsHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  json: GroupAdminRequestBodySchema,
})

export const patchGroupsGroupIdAdminsHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  json: GroupAdminRequestBodySchema,
})

export const getGroupsGroupIdIconHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
})

export const postGroupsGroupIdIconHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  form: z.object({ File: z.file() }),
})

export const deleteGroupsGroupIdIconHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  form: z.object({ File: z.file() }),
})

export const getGroupsGroupIdInviteHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  response: GroupInviteResponseSchema,
})

export const deleteGroupsGroupIdInviteHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
})

export const postGroupsGroupIdLeaveHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
})

export const deleteGroupsGroupIdParticipantsHandler = defineHandler({
  param: z.object({ GroupId: z.string() }),
  json: RemoveGroupParticipantRequestBodySchema,
})

export const getHealthHandler = defineHandler({})

export const postMediaHandler = defineHandler({ response: UploadMediaResponseSchema })

export const getMediaMediaIdHandler = defineHandler({ param: z.object({ MediaId: z.string() }) })

export const deleteMediaMediaIdHandler = defineHandler({ param: z.object({ MediaId: z.string() }) })

export const postMessagesHandler = defineHandler({
  json: SendMessageRequestBodySchema,
  response: MessageResponseSchema,
})

export const putMessagesMessageIDHandler = defineHandler({
  param: z.object({ MessageID: z.string() }),
  json: MarkMessageAsReadRequestBodySchema,
})

export const getMetricsHandler = defineHandler({
  query: z.object({ format: z.string().exactOptional() }),
  response: z.object({}),
})

export const postSettingsAccountTwoStepHandler = defineHandler({
  json: EnableTwoStepRequestBodySchema,
})

export const deleteSettingsAccountTwoStepHandler = defineHandler({})

export const getSettingsApplicationHandler = defineHandler({ response: ApplicationSettingsSchema })

export const deleteSettingsApplicationHandler = defineHandler({})

export const patchSettingsApplicationHandler = defineHandler({
  json: ApplicationSettingsSchema,
  response: ResponseSchema,
})

export const getSettingsApplicationMediaProvidersHandler = defineHandler({
  response: GetMediaProvidersResponseSchema,
})

export const postSettingsApplicationMediaProvidersHandler = defineHandler({
  json: z.array(MediaProviderSchema).meta({ description: '' }),
})

export const deleteSettingsApplicationMediaProvidersProviderNameHandler = defineHandler({
  param: z.object({ ProviderName: z.string() }),
})

export const postSettingsBackupHandler = defineHandler({
  json: BackupSettingsRequestBodySchema,
  response: BackupSettingsResponseSchema,
})

export const getSettingsBusinessProfileHandler = defineHandler({
  response: GetBusinessProfileResponseSchema,
})

export const postSettingsBusinessProfileHandler = defineHandler({ json: BusinessProfileSchema })

export const getSettingsProfileAboutHandler = defineHandler({
  response: GetProfileAboutResponseSchema,
})

export const patchSettingsProfileAboutHandler = defineHandler({ json: ProfileAboutSchema })

export const getSettingsProfilePhotoHandler = defineHandler({
  query: z.object({ format: z.string().exactOptional() }),
  response: GetProfilePhotoResponseSchema,
})

export const postSettingsProfilePhotoHandler = defineHandler({ form: z.object({ File: z.file() }) })

export const deleteSettingsProfilePhotoHandler = defineHandler({})

export const postSettingsRestoreHandler = defineHandler({ json: RestoreSettingsRequestBodySchema })

export const getStatsAppHandler = defineHandler({
  query: z.object({ format: z.string().exactOptional() }),
  response: z.object({}),
})

export const getStatsDbHandler = defineHandler({
  query: z.object({ format: z.string().exactOptional() }),
  response: z.object({}),
})

export const getSupportHandler = defineHandler({ response: z.object({}) })

export const postUsersHandler = defineHandler({
  json: CreateUserRequestBodySchema,
  response: UserResponseSchema,
})

export const postUsersLoginHandler = defineHandler({
  json: LoginAdminRequestBodySchema,
  response: UserLoginResponseSchema,
})

export const postUsersLogoutHandler = defineHandler({})

export const getUsersUserUsernameHandler = defineHandler({
  param: z.object({ UserUsername: z.string() }),
  response: DetailedUserResponseSchema,
})

export const putUsersUserUsernameHandler = defineHandler({
  param: z.object({ UserUsername: z.string() }),
  json: UpdateUserRequestBodySchema,
  response: UserResponseSchema,
})

export const deleteUsersUserUsernameHandler = defineHandler({
  param: z.object({ UserUsername: z.string() }),
  response: UserResponseSchema,
})
