import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    city: Type.String({ description: 'City name' }),
    country: Type.String({ description: 'Full country name' }),
    country_code: Type.String({ description: 'Two-letter country abbreviation' }),
    state: Type.String({ description: 'State abbreviation' }),
    street: Type.String({ description: 'Street number and name' }),
    type: Type.String({ description: 'Standard Values: HOME, WORK' }),
    zip: Type.String({ description: 'ZIP code' }),
  },
  {
    ref: 'Address',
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
  },
)

export type Address = Static<typeof AddressSchema>

export const MediaSchema = Type.Object(
  {
    auto_download: Type.Array(
      Type.Union([
        Type.Literal('audio'),
        Type.Literal('document'),
        Type.Literal('voice'),
        Type.Literal('video'),
        Type.Literal('image.'),
      ]),
      { description: 'An array specifying which types of media to automatically download.' },
    ),
  },
  { ref: 'Media', examples: [{ auto_download: ['image', 'document', 'audio'] }] },
)

export type Media = Static<typeof MediaSchema>

export const WebhooksSchema = Type.Object(
  {
    max_concurrent_requests: Type.Optional(
      Type.Union([Type.Literal('6'), Type.Literal('12'), Type.Literal('18'), Type.Literal('24')], {
        description:
          'Configures the maximum number of inflight callback requests that are sent out. Can be set to 6 (default), 12, 18, or 24.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Inbound and outbound notifications are routed to this URL. A HTTPS-based endpoint is required; HTTP will not work.',
      }),
    ),
  },
  { ref: 'Webhooks', examples: [{ max_concurrent_requests: 12, url: '<Webhook URL, https>' }] },
)

export type Webhooks = Static<typeof WebhooksSchema>

export const ApplicationSettingsSchema = Type.Object(
  {
    callback_backoff_delay_ms: Type.Optional(
      Type.String({
        description:
          'Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.',
        default: '3000',
      }),
    ),
    callback_persist: Type.Optional(
      Type.Boolean({
        description:
          'Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.',
        default: true,
      }),
    ),
    heartbeat_interval: Type.Optional(
      Type.Integer({
        description:
          'Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds',
        default: 5,
      }),
    ),
    max_callback_backoff_delay_ms: Type.Optional(
      Type.String({
        description: 'Maximum delay for a failed callback in milliseconds',
        default: '900000',
      }),
    ),
    media: Type.Optional(MediaSchema),
    on_call_pager: Type.Optional(
      Type.String({
        description:
          'Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.',
      }),
    ),
    pass_through: Type.Optional(
      Type.Boolean({
        description:
          "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
        default: true,
      }),
    ),
    sent_status: Type.Optional(
      Type.Boolean({
        description:
          'Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.',
        default: false,
      }),
    ),
    unhealthy_interval: Type.Optional(
      Type.Integer({
        description:
          'Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.',
        default: 30,
      }),
    ),
    webhooks: Type.Optional(WebhooksSchema),
  },
  {
    ref: 'Application-Settings',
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
  },
)

export type ApplicationSettings = Static<typeof ApplicationSettingsSchema>

export const AudioByIdSchema = Type.Object(
  { id: Type.String() },
  { ref: 'AudioById', examples: [{ id: '<Media Id, from Media API>' }] },
)

export type AudioById = Static<typeof AudioByIdSchema>

export const ProviderSchema = Type.Object(
  { name: Type.String() },
  { ref: 'Provider', examples: [{ name: '<Provider Name from Media Provider API, optional' }] },
)

export type Provider = Static<typeof ProviderSchema>

export const AudioByProviderSchema = Type.Object(
  { link: Type.String(), provider: ProviderSchema },
  {
    ref: 'AudioByProvider',
    examples: [
      {
        link: '<Link to Audio, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  },
)

export type AudioByProvider = Static<typeof AudioByProviderSchema>

export const AudioSchema = Type.Union([AudioByIdSchema, AudioByProviderSchema], {
  ref: 'Audio',
  description: 'The media object containing audio',
})

export type Audio = Static<typeof AudioSchema>

export const BackupSettingsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({ description: 'The data that has been backed up, encrypted for security.' }),
    ),
  },
  { ref: 'Backup-Settings', description: '', examples: [{ data: 'encrypted-backup-data' }] },
)

export type BackupSettings = Static<typeof BackupSettingsSchema>

export const BackupSettingsRequestBodySchema = Type.Object(
  { password: Type.String({ description: 'Used to encrypt backup data for security' }) },
  { ref: 'Backup-Settings-Request-Body', examples: [{ password: '<Password for Backup>' }] },
)

export type BackupSettingsRequestBody = Static<typeof BackupSettingsRequestBodySchema>

export const BackupSettingsResponseSchema = Type.Object(
  { settings: Type.Optional(BackupSettingsSchema) },
  {
    ref: 'Backup-Settings-Response',
    description:
      'Save the data value as that will be used along with your password to restore the information.',
    examples: [{ settings: { data: 'encrypted-backup-data' } }],
  },
)

export type BackupSettingsResponse = Static<typeof BackupSettingsResponseSchema>

export const BasicSchema = Type.Object(
  { password: Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
  {
    ref: 'Basic',
    description: '',
    examples: [{ password: 'your-password', username: 'your-username' }],
  },
)

export type Basic = Static<typeof BasicSchema>

export const BusinessProfileSchema = Type.Object(
  {
    address: Type.String({ description: 'Address of the business\nMaximum of 256 characters' }),
    description: Type.String({
      description: 'Description of the business\nMaximum of 256 characters',
    }),
    email: Type.String({
      description: 'Email address to contact the business\nMaximum of 128 characters',
    }),
    vertical: Type.String({ description: 'Industry of the business\nMaximum of 128 characters' }),
    websites: Type.Array(Type.String(), {
      description:
        'URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each',
    }),
  },
  {
    ref: 'Business-Profile',
    examples: [
      {
        address: '<Business Profile Address>',
        description: '<Business Profile Description>',
        email: '<Business Profile Email>',
        vertical: '<Business Profile Vertical>',
        websites: ['https://www.whatsapp.com', 'https://www.facebook.com'],
      },
    ],
  },
)

export type BusinessProfile = Static<typeof BusinessProfileSchema>

export const BusinessSettingsBusinessSchema = Type.Object(
  { profile: Type.Optional(BusinessProfileSchema) },
  {
    ref: 'Business-Settings-Business',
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
  },
)

export type BusinessSettingsBusiness = Static<typeof BusinessSettingsBusinessSchema>

export const BusinessSettingsSchema = Type.Object(
  { business: Type.Optional(BusinessSettingsBusinessSchema) },
  {
    ref: 'Business-Settings',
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
  },
)

export type BusinessSettings = Static<typeof BusinessSettingsSchema>

export const CheckContactSchema = Type.Object(
  {
    input: Type.Optional(
      Type.String({ description: 'The value you sent in the contacts field of the JSON request.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('processing'), Type.Literal('valid'), Type.Literal('invalid')], {
        description: 'Status of the user.',
      }),
    ),
    wa_id: Type.Optional(
      Type.String({
        description:
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
      }),
    ),
  },
  {
    ref: 'Check-Contact',
    description: '',
    examples: [{ input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' }],
  },
)

export type CheckContact = Static<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = Type.Object(
  {
    blocking: Type.Optional(
      Type.Union([Type.Literal('no_wait'), Type.Literal('wait')], {
        description:
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
        default: 'no_wait',
      }),
    ),
    contacts: Type.Array(Type.String(), {
      description:
        'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
    }),
  },
  {
    ref: 'Check-Contact-Request-Body',
    examples: [{ blocking: 'wait', contacts: ['{{Recipient-WA-ID}}'] }],
  },
)

export type CheckContactRequestBody = Static<typeof CheckContactRequestBodySchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'See the https://developers.facebook.com/docs/whatsapp/api/errors for more information.',
      }),
    ),
    details: Type.Optional(Type.String({ description: 'error detail' })),
    href: Type.Optional(Type.String({ description: 'location for error detail' })),
    title: Type.Optional(Type.String({ description: 'error title' })),
  },
  {
    ref: 'Error',
    description: '',
    examples: [
      { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const MetaSchema = Type.Object(
  {
    api_status: Type.Optional(
      Type.Union([
        Type.Literal('deprecated'),
        Type.Literal('experimental'),
        Type.Literal('stable'),
      ]),
    ),
    version: Type.Optional(Type.String()),
  },
  {
    ref: 'Meta',
    description: 'Contains generic information such as WhatsApp Business API Client version.',
    examples: [{ api_status: 'stable', version: 'whatsapp-business-api-client-version' }],
  },
)

export type Meta = Static<typeof MetaSchema>

export const ResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'Only returned with a failed request. Contains an array of error objects that are present when there is an error. ',
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'Response',
    description: '',
    examples: [
      {
        errors: [
          { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
        ],
        meta: { api_status: 'deprecated', version: 'whatsapp-business-api-client-version' },
      },
    ],
  },
)

export type Response = Static<typeof ResponseSchema>

export const CheckContactResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ contacts: Type.Optional(Type.Array(CheckContactSchema)) })],
  {
    ref: 'Check-Contact-Response',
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
  },
)

export type CheckContactResponse = Static<typeof CheckContactResponseSchema>

export const GatewayStatusSchema = Type.Union(
  [
    Type.Literal('connected'),
    Type.Literal('connecting'),
    Type.Literal('disconnected'),
    Type.Literal('uninitialized'),
    Type.Literal('unregistered'),
  ],
  { ref: 'Gateway-Status', description: '' },
)

export type GatewayStatus = Static<typeof GatewayStatusSchema>

export const GatewayNodeStatusSchema = Type.Object(
  {
    gateway_status: Type.Optional(Type.String()),
    role: Type.Optional(
      Type.Union([
        Type.Literal('primary_master'),
        Type.Literal('secondary_master'),
        Type.Literal('coreapp'),
      ]),
    ),
  },
  {
    ref: 'Gateway-Node-Status',
    description: '',
    examples: [{ gateway_status: 'connected', role: 'coreapp' }],
  },
)

export type GatewayNodeStatus = Static<typeof GatewayNodeStatusSchema>

export const CheckHealthResponseSchema = Type.Object(
  {
    health: Type.Optional(
      Type.Union([GatewayStatusSchema, Type.Record(Type.String(), GatewayNodeStatusSchema)]),
    ),
  },
  {
    ref: 'Check-Health-Response',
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
  },
)

export type CheckHealthResponse = Static<typeof CheckHealthResponseSchema>

export const ConfigBearerSchema = Type.Object(
  { bearer: Type.String() },
  { ref: 'Config-Bearer', examples: [{ bearer: '<Bearer Auth Token>' }] },
)

export type ConfigBearer = Static<typeof ConfigBearerSchema>

export const ConfigBasicSchema = Type.Object(
  { basic: Type.Optional(BasicSchema) },
  {
    ref: 'Config-Basic',
    examples: [{ basic: { password: 'your-password', username: 'your-username' } }],
  },
)

export type ConfigBasic = Static<typeof ConfigBasicSchema>

export const ConfigSchema = Type.Union([ConfigBearerSchema, ConfigBasicSchema], { ref: 'Config' })

export type Config = Static<typeof ConfigSchema>

export const EmailSchema = Type.Object(
  { email: Type.String(), type: Type.String() },
  { ref: 'Email', examples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }] },
)

export type Email = Static<typeof EmailSchema>

export const NameSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: 'First name' })),
    formatted_name: Type.String({ description: 'Full name as it normally appears' }),
    last_name: Type.Optional(Type.String({ description: 'Last name' })),
    prefix: Type.Optional(Type.String({ description: 'Name preffix' })),
    suffix: Type.Optional(Type.String({ description: 'Name suffix' })),
  },
  {
    ref: 'Name',
    description: 'Full contact name',
    examples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
  },
)

export type Name = Static<typeof NameSchema>

export const OrgSchema = Type.Object(
  {
    company: Type.String({ description: "Name of the contact's company" }),
    department: Type.Optional(Type.String({ description: "Name of the contact's department" })),
    title: Type.Optional(Type.String({ description: "Contact's business title" })),
  },
  {
    ref: 'Org',
    description: 'Contact organization information',
    examples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }],
  },
)

export type Org = Static<typeof OrgSchema>

export const PhoneSchema = Type.Object(
  {
    phone: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.String({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' }),
    ),
    wa_id: Type.Optional(Type.String({ description: 'WhatsApp ID' })),
  },
  { ref: 'Phone', examples: [{ phone: '+1 (650) 555-1234', type: 'WORK', wa_id: '16505551234' }] },
)

export type Phone = Static<typeof PhoneSchema>

export const UrlSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'Standard Values: HOME, WORK' })),
    url: Type.Optional(Type.String({ description: 'URL' })),
  },
  {
    ref: 'Url',
    description: 'Standard Values: HOME, WORK',
    examples: [{ type: 'WORK', url: 'https://www.facebook.com' }],
  },
)

export type Url = Static<typeof UrlSchema>

export const ContactSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(AddressSchema, { description: 'Full contact address(es)' }),
    ),
    birthday: Type.Optional(Type.String({ description: 'YYYY-MM-DD formatted string' })),
    emails: Type.Optional(Type.Array(EmailSchema, { description: 'Contact email address(es)' })),
    ims: Type.Optional(Type.Array(Type.String(), { description: '' })),
    name: Type.Optional(NameSchema),
    org: Type.Optional(OrgSchema),
    phones: Type.Optional(Type.Array(PhoneSchema, { description: 'Contact phone number(s)' })),
    urls: Type.Optional(Type.Array(UrlSchema, { description: 'Contact URL(s)' })),
  },
  {
    ref: 'Contact',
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
  },
)

export type Contact = Static<typeof ContactSchema>

export const CreateGroupRequestBodySchema = Type.Object(
  { subject: Type.String() },
  { ref: 'Create-Group-Request-Body', examples: [{ subject: '<Group Subject>' }] },
)

export type CreateGroupRequestBody = Static<typeof CreateGroupRequestBodySchema>

export const CreateUserRequestBodySchema = Type.Object(
  {
    password: Type.String({ description: 'username' }),
    username: Type.String({ description: 'password' }),
  },
  { ref: 'Create-User-Request-Body', examples: [{ password: 'password', username: 'username' }] },
)

export type CreateUserRequestBody = Static<typeof CreateUserRequestBodySchema>

export const CurrencySchema = Type.Object(
  { amount_1000: Type.Integer(), currency_code: Type.String() },
  { ref: 'Currency', description: '', examples: [{ amount_1000: 100990, currency_code: 'USD' }] },
)

export type Currency = Static<typeof CurrencySchema>

export const DateTimeComponentSchema = Type.Object(
  {
    day_of_month: Type.Optional(Type.Integer({ description: 'The day of month' })),
    day_of_week: Type.Optional(
      Type.Union(
        [
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
        ],
        {
          description:
            'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
        },
      ),
    ),
    hour: Type.Optional(Type.Integer({ description: 'The hour' })),
    minute: Type.Optional(Type.Integer({ description: 'The minute' })),
    month: Type.Optional(Type.Integer({ description: 'The month' })),
    year: Type.Optional(Type.Integer({ description: 'The year' })),
  },
  {
    ref: 'Date-Time-Component',
    description: 'Date/time by component',
    examples: [{ day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 }],
  },
)

export type DateTimeComponent = Static<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = Type.Object(
  { timestamp: Type.Optional(Type.Integer({ description: 'Epoch timestamp in seconds' })) },
  {
    ref: 'Date-Time-Unix-Epoch',
    description: 'Date/time by Unix epoch',
    examples: [{ timestamp: 123456789 }],
  },
)

export type DateTimeUnixEpoch = Static<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = Type.Object(
  {
    component: Type.Optional(DateTimeComponentSchema),
    unix_epoch: Type.Optional(DateTimeUnixEpochSchema),
  },
  {
    ref: 'Date-Time-Object',
    description:
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
    examples: [
      {
        component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
      },
    ],
  },
)

export type DateTimeObject = Static<typeof DateTimeObjectSchema>

export const UserRoleSchema = Type.Union([Type.Literal('ROLE_ADMIN'), Type.Literal('ROLE_USER')], {
  ref: 'User-Role',
  description: '',
})

export type UserRole = Static<typeof UserRoleSchema>

export const DetailedUserResponseItemSchema = Type.Object(
  { ROLES: Type.Optional(UserRoleSchema), username: Type.Optional(Type.String()) },
  {
    ref: 'Detailed-User-Response-Item',
    description: '',
    examples: [{ ROLES: 'ROLE_USER', username: 'username' }],
  },
)

export type DetailedUserResponseItem = Static<typeof DetailedUserResponseItemSchema>

export const DetailedUserResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({ users: Type.Optional(Type.Array(DetailedUserResponseItemSchema)) }),
  ],
  {
    ref: 'Detailed-User-Response',
    description: '',
    examples: [{ users: [{ ROLES: 'ROLE_USER', username: 'username' }] }],
  },
)

export type DetailedUserResponse = Static<typeof DetailedUserResponseSchema>

export const DocumentByIdSchema = Type.Object(
  { caption: Type.String(), filename: Type.String(), id: Type.String() },
  {
    ref: 'DocumentById',
    examples: [
      { caption: '<Message Caption>', filename: '<Filename>', id: '<Media Id, from Media API>' },
    ],
  },
)

export type DocumentById = Static<typeof DocumentByIdSchema>

export const DocumentByProviderSchema = Type.Object(
  {
    caption: Type.String(),
    filename: Type.String(),
    link: Type.String(),
    provider: ProviderSchema,
  },
  {
    ref: 'DocumentByProvider',
    examples: [
      {
        caption: '<Message Caption>',
        filename: '<Filename>',
        link: '<Link to PDF, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  },
)

export type DocumentByProvider = Static<typeof DocumentByProviderSchema>

export const DocumentSchema = Type.Union([DocumentByIdSchema, DocumentByProviderSchema], {
  ref: 'Document',
  description: 'The media object containing a document',
})

export type Document = Static<typeof DocumentSchema>

export const EnableTwoStepRequestBodySchema = Type.Object(
  { pin: Type.String() },
  { ref: 'Enable-Two-Step-Request-Body', examples: [{ pin: 'your-6-digit-pin' }] },
)

export type EnableTwoStepRequestBody = Static<typeof EnableTwoStepRequestBodySchema>

export const GetBusinessProfileResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ settings: Type.Optional(BusinessSettingsSchema) })],
  {
    ref: 'Get-Business-Profile-Response',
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
  },
)

export type GetBusinessProfileResponse = Static<typeof GetBusinessProfileResponseSchema>

export const MediaProviderSchema = Type.Object(
  {
    config: Type.Optional(ConfigSchema),
    name: Type.Optional(Type.String({ description: 'The name for the provider' })),
    type: Type.Optional(Type.String({ description: 'The type of provider' })),
  },
  {
    ref: 'Media-Provider',
    examples: [{ config: { bearer: '<Bearer Auth Token>' }, name: '<Provider Name>', type: 'www' }],
  },
)

export type MediaProvider = Static<typeof MediaProviderSchema>

export const MediaProviderSettingsApplicationMediaSchema = Type.Object(
  { providers: Type.Optional(Type.Array(MediaProviderSchema)) },
  {
    ref: 'Media-Provider-Settings-Application-Media',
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
  },
)

export type MediaProviderSettingsApplicationMedia = Static<
  typeof MediaProviderSettingsApplicationMediaSchema
>

export const MediaProviderSettingsApplicationSchema = Type.Object(
  { media: Type.Optional(MediaProviderSettingsApplicationMediaSchema) },
  {
    ref: 'Media-Provider-Settings-Application',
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
  },
)

export type MediaProviderSettingsApplication = Static<typeof MediaProviderSettingsApplicationSchema>

export const MediaProviderSettingsSchema = Type.Object(
  { application: Type.Optional(MediaProviderSettingsApplicationSchema) },
  {
    ref: 'Media-Provider-Settings',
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
  },
)

export type MediaProviderSettings = Static<typeof MediaProviderSettingsSchema>

export const GetMediaProvidersResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ settings: Type.Optional(MediaProviderSettingsSchema) })],
  {
    ref: 'Get-Media-Providers-Response',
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
  },
)

export type GetMediaProvidersResponse = Static<typeof GetMediaProvidersResponseSchema>

export const ProfileAboutSchema = Type.Object(
  {
    text: Type.String({
      description:
        "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
    }),
  },
  { ref: 'Profile-About', examples: [{ text: '<About Profile>' }] },
)

export type ProfileAbout = Static<typeof ProfileAboutSchema>

export const ProfileAboutSettingsProfileSchema = Type.Object(
  { about: Type.Optional(ProfileAboutSchema) },
  {
    ref: 'Profile-About-Settings-Profile',
    description: '',
    examples: [{ about: { text: 'your-profile-about-text' } }],
  },
)

export type ProfileAboutSettingsProfile = Static<typeof ProfileAboutSettingsProfileSchema>

export const ProfileAboutSettingsSchema = Type.Object(
  { profile: Type.Optional(ProfileAboutSettingsProfileSchema) },
  {
    ref: 'Profile-About-Settings',
    description: '',
    examples: [{ profile: { about: { text: 'your-profile-about-text' } } }],
  },
)

export type ProfileAboutSettings = Static<typeof ProfileAboutSettingsSchema>

export const GetProfileAboutResponseSchema = Type.Object(
  { settings: Type.Optional(ProfileAboutSettingsSchema) },
  {
    ref: 'Get-Profile-About-Response',
    description: '',
    examples: [{ settings: { profile: { about: { text: 'your-profile-about-text' } } } }],
  },
)

export type GetProfileAboutResponse = Static<typeof GetProfileAboutResponseSchema>

export const ProfilePhotoSettingsSchema = Type.Object(
  {
    profile: Type.Optional(
      Type.Object({ photo: Type.Optional(Type.Object({ link: Type.Optional(Type.String()) })) }),
    ),
  },
  {
    ref: 'Profile-Photo-Settings',
    description: '',
    examples: [{ profile: { photo: { link: 'profile-photo-url' } } }],
  },
)

export type ProfilePhotoSettings = Static<typeof ProfilePhotoSettingsSchema>

export const GetProfilePhotoResponseSchema = Type.Object(
  { settings: Type.Optional(ProfilePhotoSettingsSchema) },
  {
    ref: 'Get-Profile-Photo-Response',
    description: '',
    examples: [{ settings: { profile: { photo: { link: 'profile-photo-url' } } } }],
  },
)

export type GetProfilePhotoResponse = Static<typeof GetProfilePhotoResponseSchema>

export const GroupSchema = Type.Object(
  {
    creation_time: Type.Optional(Type.Integer({ description: 'timestamp' })),
    id: Type.Optional(Type.String()),
  },
  { ref: 'Group', description: '', examples: [{ creation_time: 123456789, id: 'your-group-id' }] },
)

export type Group = Static<typeof GroupSchema>

export const GroupAdminRequestBodySchema = Type.Object(
  {
    wa_ids: Type.Array(Type.String(), {
      description: 'The WhatsApp IDs of the people to be added or removed as group admins',
    }),
  },
  {
    ref: 'Group-Admin-Request-Body',
    examples: [{ wa_ids: ['<Recipient WA-ID, from Contacts API>'] }],
  },
)

export type GroupAdminRequestBody = Static<typeof GroupAdminRequestBodySchema>

export const GroupInfoSchema = Type.Object(
  {
    admins: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Group administrators\nLists IDs of the creator of the group and any administrators added',
      }),
    ),
    creation_time: Type.Optional(Type.Integer({ description: 'Group creation time' })),
    creator: Type.Optional(Type.String({ description: 'ID of the creator of this group' })),
    participants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Participants of the group\nThis is an array of all the IDs of the participants in the group. Initially, this will be the creator of the group.',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Subject of the group' })),
  },
  {
    ref: 'Group-Info',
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
  },
)

export type GroupInfo = Static<typeof GroupInfoSchema>

export const GroupInviteSchema = Type.Object(
  { link: Type.Optional(Type.String()) },
  { ref: 'Group-Invite', description: '', examples: [{ link: 'group-invite-link' }] },
)

export type GroupInvite = Static<typeof GroupInviteSchema>

export const GroupInviteResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ groups: Type.Optional(Type.Array(GroupInviteSchema)) })],
  {
    ref: 'Group-Invite-Response',
    description: '',
    examples: [{ groups: [{ link: 'group-invite-link' }] }],
  },
)

export type GroupInviteResponse = Static<typeof GroupInviteResponseSchema>

export const GroupResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ groups: Type.Optional(Type.Array(GroupInfoSchema)) })],
  {
    ref: 'Group-Response',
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
  },
)

export type GroupResponse = Static<typeof GroupResponseSchema>

export const GroupsResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ groups: Type.Optional(Type.Array(GroupSchema)) })],
  {
    ref: 'Groups-Response',
    description: '',
    examples: [{ groups: [{ creation_time: 123456789, id: 'your-group-id' }] }],
  },
)

export type GroupsResponse = Static<typeof GroupsResponseSchema>

export const LanguageSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
    }),
    policy: Type.Union([Type.Literal('fallback'), Type.Literal('deterministic')], {
      description: 'The language policy the message should follow',
    }),
  },
  { ref: 'Language', examples: [{ code: 'en', policy: 'deterministic' }] },
)

export type Language = Static<typeof LanguageSchema>

export const LocalizableParamSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    date_time: Type.Optional(DateTimeObjectSchema),
    default: Type.String({ description: 'Default text if localization fails' }),
  },
  { ref: 'LocalizableParam', examples: [{ default: '<param value>' }] },
)

export type LocalizableParam = Static<typeof LocalizableParamSchema>

export const HsmSchema = Type.Object(
  {
    element_name: Type.String({
      description: 'The element name that indicates which template to use within the namespace',
    }),
    language: LanguageSchema,
    localizable_params: Type.Array(LocalizableParamSchema, {
      description: 'This field is an array of values to apply to variables in the template',
    }),
    namespace: Type.String({ description: 'The namespace that will be used' }),
  },
  {
    ref: 'Hsm',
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
  },
)

export type Hsm = Static<typeof HsmSchema>

export const ImageByIdSchema = Type.Object(
  { caption: Type.String(), id: Type.String() },
  {
    ref: 'ImageById',
    examples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }],
  },
)

export type ImageById = Static<typeof ImageByIdSchema>

export const ImageByProviderSchema = Type.Object(
  { caption: Type.String(), link: Type.String(), provider: ProviderSchema },
  {
    ref: 'ImageByProvider',
    examples: [
      {
        caption: '<Media Caption>',
        link: '<Link to Image, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  },
)

export type ImageByProvider = Static<typeof ImageByProviderSchema>

export const ImageSchema = Type.Union([ImageByIdSchema, ImageByProviderSchema], {
  ref: 'Image',
  description: 'The media object containing an image',
})

export type Image = Static<typeof ImageSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.String({
      description: 'Address of the location. Only displayed if name is present.',
    }),
    latitude: Type.String({ description: 'Latitude of the location' }),
    longitude: Type.String({ description: 'Longitude of the location' }),
    name: Type.String({ description: 'Name of the location' }),
  },
  {
    ref: 'Location',
    examples: [
      {
        address: "<Location's Address>",
        latitude: '<Latitude>',
        longitude: '<Longitude>',
        name: '<Location Name>',
      },
    ],
  },
)

export type Location = Static<typeof LocationSchema>

export const LoginAdminRequestBodySchema = Type.Object(
  { new_password: Type.String() },
  { ref: 'Login-Admin-Request-Body', examples: [{ new_password: '<New Admin Password>' }] },
)

export type LoginAdminRequestBody = Static<typeof LoginAdminRequestBodySchema>

export const MarkMessageAsReadRequestBodySchema = Type.Object(
  { status: Type.Optional(Type.String({ default: 'read' })) },
  { ref: 'Mark-Message-As-Read-Request-Body', examples: [{ status: 'read' }] },
)

export type MarkMessageAsReadRequestBody = Static<typeof MarkMessageAsReadRequestBodySchema>

export const MessageSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'Message', description: '', examples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] },
)

export type Message = Static<typeof MessageSchema>

export const MessageContextSchema = Type.Object(
  {
    from: Type.Optional(Type.String({ description: 'Sender Whatsapp id of context-message' })),
    group_id: Type.Optional(Type.String({ description: 'GroupId of context message' })),
    id: Type.Optional(Type.String({ description: 'message id' })),
    mentions: Type.Optional(Type.Array(Type.String(), { description: 'Whats app ids' })),
  },
  {
    ref: 'Message-Context',
    description: '',
    examples: [
      {
        from: 'sender-wa-id-of-context-message',
        group_id: 'group-id-of-context-message',
        id: 'message-id-of-context-message',
        mentions: ['wa-id1', 'wa-id2'],
      },
    ],
  },
)

export type MessageContext = Static<typeof MessageContextSchema>

export const MessageResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ messages: Type.Optional(Type.Array(MessageSchema)) })],
  {
    ref: 'Message-Response',
    description: '',
    examples: [{ messages: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] }],
  },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const MessageTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('audio'),
      Type.Literal('contacts'),
      Type.Literal('document'),
      Type.Literal('hsm'),
      Type.Literal('image'),
      Type.Literal('location'),
      Type.Literal('text'),
      Type.Literal('video'),
      Type.Literal('voice'),
      Type.Literal('unknown'),
    ],
    { ref: 'Message-Type', description: 'type of the message', default: 'text' },
  ),
)

export type MessageType = Static<typeof MessageTypeSchema>

export const ProfilePhotoSettingsProfilePhotoSchema = Type.Object(
  { link: Type.Optional(Type.String()) },
  {
    ref: 'Profile-Photo-Settings-Profile-Photo',
    description: '',
    examples: [{ link: 'profile-photo-url' }],
  },
)

export type ProfilePhotoSettingsProfilePhoto = Static<typeof ProfilePhotoSettingsProfilePhotoSchema>

export const ProfilePhotoSettingsProfileSchema = Type.Object(
  { photo: Type.Optional(ProfilePhotoSettingsProfilePhotoSchema) },
  {
    ref: 'Profile-Photo-Settings-Profile',
    description: '',
    examples: [{ photo: { link: 'profile-photo-url' } }],
  },
)

export type ProfilePhotoSettingsProfile = Static<typeof ProfilePhotoSettingsProfileSchema>

export const RegisterAccountRequestBodySchema = Type.Object(
  { code: Type.String() },
  {
    ref: 'Register-Account-Request-Body',
    examples: [{ code: 'your-registration-code-received-by-sms-or-voice-call' }],
  },
)

export type RegisterAccountRequestBody = Static<typeof RegisterAccountRequestBodySchema>

export const RemoveGroupParticipantRequestBodySchema = Type.Object(
  { wa_ids: Type.Array(Type.String(), { description: '' }) },
  { ref: 'Remove-Group-Participant-Request-Body', examples: [{ wa_ids: ['{{Recipient-WA-ID}}'] }] },
)

export type RemoveGroupParticipantRequestBody = Static<
  typeof RemoveGroupParticipantRequestBodySchema
>

export const RequestCodeAccountSchema = Type.Object(
  { vname: Type.Optional(Type.String()) },
  {
    ref: 'Request-Code-Account',
    description: '',
    examples: [{ vname: 'decoded-vname-from-cert' }],
  },
)

export type RequestCodeAccount = Static<typeof RequestCodeAccountSchema>

export const RequestCodeRequestBodySchema = Type.Object(
  {
    cc: Type.String({
      description: 'Numerical country code for the phone number you are registering',
    }),
    cert: Type.String({ description: 'Base64-encoded Verified Name certificate' }),
    method: Type.Union([Type.Literal('sms'), Type.Literal('voice')], {
      description: 'Method of receiving your registration code',
    }),
    phone_number: Type.String({
      description: 'Phone number you are registering, without the country code or plus symbol (+)',
    }),
    pin: Type.Optional(
      Type.String({
        description:
          'Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.',
      }),
    ),
  },
  {
    ref: 'Request-Code-Request-Body',
    examples: [
      {
        cc: '<Country Code>',
        cert: '<Valid Cert from Business Manager>',
        method: '< sms | voice >',
        phone_number: '<Phone Number>',
        pin: '<Two-Step Verification PIN',
      },
    ],
  },
)

export type RequestCodeRequestBody = Static<typeof RequestCodeRequestBodySchema>

export const RequestCodeResponseSchema = Type.Object(
  { account: Type.Optional(Type.Array(RequestCodeAccountSchema)) },
  {
    ref: 'Request-Code-Response',
    description: '',
    examples: [{ account: [{ vname: 'decoded-vname-from-cert' }] }],
  },
)

export type RequestCodeResponse = Static<typeof RequestCodeResponseSchema>

export const RestoreSettingsRequestBodySchema = Type.Object(
  {
    data: Type.String({
      description: 'The data that was returned by the /v1/settings/backup API call',
    }),
    password: Type.String({
      description:
        'The password you used in the /v1/settings/backup API call to encrypt the backup data',
    }),
  },
  {
    ref: 'Restore-Settings-Request-Body',
    examples: [{ data: '<Data to Restore, from Backup API>', password: '<Password for Backup>' }],
  },
)

export type RestoreSettingsRequestBody = Static<typeof RestoreSettingsRequestBodySchema>

export const TextSchema = Type.Object(
  { body: Type.String() },
  { ref: 'Text', examples: [{ body: '<Message Text>' }] },
)

export type Text = Static<typeof TextSchema>

export const VideoByIdSchema = Type.Object(
  { caption: Type.String(), id: Type.String() },
  {
    ref: 'VideoById',
    examples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }],
  },
)

export type VideoById = Static<typeof VideoByIdSchema>

export const VideoByProviderSchema = Type.Object(
  { caption: Type.String(), link: Type.String(), provider: ProviderSchema },
  {
    ref: 'VideoByProvider',
    examples: [
      {
        caption: '<Message Caption>',
        link: '<Link to Video, https>',
        provider: { name: '<Provider Name from Media Provider API, optional' },
      },
    ],
  },
)

export type VideoByProvider = Static<typeof VideoByProviderSchema>

export const VideoSchema = Type.Union([VideoByIdSchema, VideoByProviderSchema], {
  ref: 'Video',
  description: 'The media object containing a video',
})

export type Video = Static<typeof VideoSchema>

export const SendMessageRequestBodySchema = Type.Object(
  {
    audio: Type.Optional(AudioSchema),
    contacts: Type.Optional(Type.Array(ContactSchema, { description: '' })),
    document: Type.Optional(DocumentSchema),
    hsm: Type.Optional(HsmSchema),
    image: Type.Optional(ImageSchema),
    location: Type.Optional(LocationSchema),
    preview_url: Type.Optional(
      Type.Boolean({
        description:
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://. For more information, see the Sending URLs in Text Messages section.',
      }),
    ),
    recipient_type: Type.Optional(
      Type.Union([Type.Literal('individual'), Type.Literal('group')], {
        description:
          'Determines whether the recipient is an individual or a group\nSpecifying recipient_type in the request is optional when the value is individual.\nHowever, recipient_type is required when using group. If sending a text message to a group, see the Sending Group Messages documentation.',
        default: 'individual',
      }),
    ),
    text: Type.Optional(TextSchema),
    to: Type.String({
      description:
        'When recipient_type is individual, this field is the WhatsApp ID (phone number) returned from contacts endpoint. When recipient_type is group, this field is the WhatsApp group ID.',
    }),
    ttl: Type.Optional(Type.Object({})),
    type: Type.Optional(MessageTypeSchema),
    video: Type.Optional(VideoSchema),
  },
  {
    ref: 'Send-Message-Request-Body',
    examples: [
      {
        preview_url: true,
        recipient_type: 'individual',
        text: { body: 'your-text-message-content' },
        to: '{whatsapp-id}',
        type: 'text',
      },
    ],
  },
)

export type SendMessageRequestBody = Static<typeof SendMessageRequestBodySchema>

export const SetShardsRequestBodySchema = Type.Object(
  {
    cc: Type.String(),
    phone_number: Type.String(),
    pin: Type.String(),
    shards: Type.Union([
      Type.Literal('1'),
      Type.Literal('2'),
      Type.Literal('4'),
      Type.Literal('8'),
      Type.Literal('16'),
      Type.Literal('32'),
    ]),
  },
  {
    ref: 'Set-Shards-Request-Body',
    examples: [
      { cc: '<Country Code>', phone_number: '<Phone Number>', pin: '<Two-Step PIN>', shards: 32 },
    ],
  },
)

export type SetShardsRequestBody = Static<typeof SetShardsRequestBodySchema>

export const UpdateGroupInfoRequestBodySchema = Type.Object(
  { subject: Type.String() },
  { ref: 'Update-Group-Info-Request-Body', examples: [{ subject: '<New Group Subject>' }] },
)

export type UpdateGroupInfoRequestBody = Static<typeof UpdateGroupInfoRequestBodySchema>

export const UpdateUserRequestBodySchema = Type.Object(
  { password: Type.String({ description: 'password' }) },
  { ref: 'Update-User-Request-Body', examples: [{ password: 'New Password' }] },
)

export type UpdateUserRequestBody = Static<typeof UpdateUserRequestBodySchema>

export const UploadMediaSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  {
    ref: 'Upload-Media',
    description: '',
    examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  },
)

export type UploadMedia = Static<typeof UploadMediaSchema>

export const UploadMediaResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ media: Type.Optional(Type.Array(UploadMediaSchema)) })],
  {
    ref: 'Upload-Media-Response',
    description: '',
    examples: [{ media: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] }],
  },
)

export type UploadMediaResponse = Static<typeof UploadMediaResponseSchema>

export const UserLoginResponseItemSchema = Type.Object(
  {
    expires_after: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Token expiration timestamp. By default, this is 7 days.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Authentication token to be used for all other WhatsApp Business API calls. The token must be sent in the authorization header in the format:\nAuthorization: Bearer <authentication-token>',
      }),
    ),
  },
  {
    ref: 'User-Login-Response-Item',
    description: '',
    examples: [
      {
        expires_after: '2018-03-01 15:29:26+00:00',
        token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
      },
    ],
  },
)

export type UserLoginResponseItem = Static<typeof UserLoginResponseItemSchema>

export const UserLoginResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ users: Type.Optional(Type.Array(UserLoginResponseItemSchema)) })],
  {
    ref: 'User-Login-Response',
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
  },
)

export type UserLoginResponse = Static<typeof UserLoginResponseSchema>

export const UserResponseItemSchema = Type.Object(
  { username: Type.Optional(Type.String()) },
  { ref: 'User-Response-Item', description: '', examples: [{ username: 'username' }] },
)

export type UserResponseItem = Static<typeof UserResponseItemSchema>

export const UserResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ users: Type.Optional(Type.Array(UserResponseItemSchema)) })],
  { ref: 'User-Response', description: '', examples: [{ users: [{ username: 'username' }] }] },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const WebhookAudioSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'Optional. Only present if specified.' })),
    file: Type.Optional(
      Type.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    filename: Type.Optional(
      Type.String({
        description:
          "Filename on the sender's device. This will only be present in audio and document media messages.",
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: Type.Optional(Type.String()),
    mime_type: Type.Optional(Type.String({ description: 'Mime type of media' })),
    sha256: Type.Optional(Type.String({ description: 'Checksum' })),
  },
  {
    ref: 'Webhook-Audio',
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
  },
)

export type WebhookAudio = Static<typeof WebhookAudioSchema>

export const WebhookContactProfileSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: "Optional. As of v2.21.4, contains the sender's profile name." }),
    ),
  },
  { ref: 'Webhook-Contact-Profile', description: '', examples: [{ name: 'sender-profile-name' }] },
)

export type WebhookContactProfile = Static<typeof WebhookContactProfileSchema>

export const WebhookContactSchema = Type.Object(
  {
    profile: Type.Optional(WebhookContactProfileSchema),
    wa_id: Type.Optional(Type.String({ description: 'The WhatsApp ID of the contact' })),
  },
  {
    ref: 'Webhook-Contact',
    description: '',
    examples: [{ profile: { name: 'Kerry Fisher' }, wa_id: '16315551234' }],
  },
)

export type WebhookContact = Static<typeof WebhookContactSchema>

export const WebhookDocumentSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'Optional. Only present if specified.' })),
    file: Type.Optional(
      Type.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    filename: Type.Optional(
      Type.String({
        description:
          "Filename on the sender's device. This will only be present in audio and document media messages.",
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: Type.Optional(Type.String()),
    mime_type: Type.Optional(Type.String({ description: 'Mime type of media' })),
    sha256: Type.Optional(Type.String({ description: 'Checksum' })),
  },
  {
    ref: 'Webhook-Document',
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
  },
)

export type WebhookDocument = Static<typeof WebhookDocumentSchema>

export const WebhookImageSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'Optional. Only present if specified.' })),
    file: Type.Optional(
      Type.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: Type.Optional(Type.String()),
    mime_type: Type.Optional(Type.String({ description: 'Mime type of media' })),
    sha256: Type.Optional(Type.String({ description: 'Checksum' })),
  },
  {
    ref: 'Webhook-Image',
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
  },
)

export type WebhookImage = Static<typeof WebhookImageSchema>

export const WebhookLocationSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Address of the location' })),
    latitude: Type.Optional(Type.Number({ description: 'Latitude of location being sent' })),
    longitude: Type.Optional(Type.Number({ description: 'Longitude of location being sent' })),
    name: Type.Optional(Type.String({ description: 'Name of the location' })),
    url: Type.Optional(
      Type.String({
        description: 'URL for the website where the user downloaded the location information',
      }),
    ),
  },
  {
    ref: 'Webhook-Location',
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
  },
)

export type WebhookLocation = Static<typeof WebhookLocationSchema>

export const WebhookSystemSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('group_created'),
          Type.Literal('group_user_promoted'),
          Type.Literal('group_user_demoted'),
          Type.Literal('group_user_joined'),
          Type.Literal('group_user_left'),
          Type.Literal('group_subject_changed'),
          Type.Literal('group_description_changed'),
          Type.Literal('group_icon_changed'),
          Type.Literal('group_icon_deleted'),
          Type.Literal('group_invite_link_revoked'),
          Type.Literal('user_identity_changed'),
          Type.Literal('group_user_changed_number'),
          Type.Literal('group_error_fetching_photo'),
          Type.Literal('group_error_adding_users'),
          Type.Literal('group_error_adding_user'),
          Type.Literal('group_error_full_adding_users'),
          Type.Literal('group_error_removing_user'),
          Type.Literal('broadcast_list_created'),
          Type.Literal('group_ended'),
          Type.Literal('group_error_blocked_adding_user'),
        ],
        { description: '' },
      ),
    ),
  },
  {
    ref: 'Webhook-System',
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
  },
)

export type WebhookSystem = Static<typeof WebhookSystemSchema>

export const WebhookTextSchema = Type.Object(
  { body: Type.Optional(Type.String({ description: 'Message text' })) },
  { ref: 'Webhook-Text', description: '', examples: [{ body: 'text-message-content' }] },
)

export type WebhookText = Static<typeof WebhookTextSchema>

export const WebhookVideoSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'Optional. Only present if specified.' })),
    file: Type.Optional(
      Type.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: Type.Optional(Type.String()),
    mime_type: Type.Optional(Type.String({ description: 'Mime type of media' })),
    sha256: Type.Optional(Type.String({ description: 'Checksum' })),
  },
  {
    ref: 'Webhook-Video',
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
  },
)

export type WebhookVideo = Static<typeof WebhookVideoSchema>

export const WebhookVoiceSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'Optional. Only present if specified.' })),
    file: Type.Optional(
      Type.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: Type.Optional(Type.String()),
    mime_type: Type.Optional(Type.String({ description: 'Mime type of media' })),
    sha256: Type.Optional(Type.String({ description: 'Checksum' })),
  },
  {
    ref: 'Webhook-Voice',
    description: '',
    examples: [
      {
        file: '/usr/local/wamedia/shared/463e/b7ec/ff4e4d9bb1101879cbd411b2',
        id: '463eb7ec-ff4e-4d9b-b110-1879cbd411b2',
        mime_type: 'audio/ogg; codecs=opus',
        sha256: 'fa9e1807d936b7cebe63654ea3a7912b1fa9479220258d823590521ef53b0710',
      },
    ],
  },
)

export type WebhookVoice = Static<typeof WebhookVoiceSchema>

export const WebhookMessageSchema = Type.Object(
  {
    audio: Type.Optional(WebhookAudioSchema),
    contacts: Type.Optional(Type.Array(ContactSchema)),
    context: Type.Optional(MessageContextSchema),
    document: Type.Optional(WebhookDocumentSchema),
    errors: Type.Optional(Type.Array(ErrorSchema)),
    from: Type.Optional(Type.String({ description: 'WhatsApp ID of the sender' })),
    group_id: Type.Optional(Type.String({ description: 'Optional. WhatsApp group ID' })),
    id: Type.Optional(Type.String({ description: 'Message ID' })),
    image: Type.Optional(WebhookImageSchema),
    location: Type.Optional(WebhookLocationSchema),
    system: Type.Optional(WebhookSystemSchema),
    text: Type.Optional(WebhookTextSchema),
    timestamp: Type.Optional(Type.String({ description: 'Message received timestamp' })),
    type: Type.Optional(MessageTypeSchema),
    video: Type.Optional(WebhookVideoSchema),
    voice: Type.Optional(WebhookVoiceSchema),
  },
  {
    ref: 'Webhook-Message',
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
  },
)

export type WebhookMessage = Static<typeof WebhookMessageSchema>

export const WebhookStatusSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ErrorSchema)),
    id: Type.Optional(Type.String({ description: 'Message ID' })),
    recipient_id: Type.Optional(Type.String({ description: 'WhatsApp ID of recipient' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('sent'),
          Type.Literal('delivered'),
          Type.Literal('read'),
          Type.Literal('failed'),
          Type.Literal('deleted'),
        ],
        { description: 'Status of message' },
      ),
    ),
    timestamp: Type.Optional(Type.String({ description: 'Timestamp of the status message' })),
  },
  {
    ref: 'Webhook-Status',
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
  },
)

export type WebhookStatus = Static<typeof WebhookStatusSchema>

export const WebhookEventSchema = Type.Object(
  {
    contacts: Type.Optional(Type.Array(WebhookContactSchema)),
    errors: Type.Optional(Type.Array(ErrorSchema)),
    messages: Type.Optional(Type.Array(WebhookMessageSchema)),
    statuses: Type.Optional(Type.Array(WebhookStatusSchema)),
  },
  {
    ref: 'Webhook-Event',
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
  },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'token', scheme: 'bearer', type: 'http' }
export const HttpBasicSecurityScheme = { scheme: 'basic', type: 'http' }
