import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.String({ description: 'City name' }),
    country: t.String({ description: 'Full country name' }),
    country_code: t.String({ description: 'Two-letter country abbreviation' }),
    state: t.String({ description: 'State abbreviation' }),
    street: t.String({ description: 'Street number and name' }),
    type: t.String({ description: 'Standard Values: HOME, WORK' }),
    zip: t.String({ description: 'ZIP code' }),
  },
  {
    example: {
      city: 'Menlo Park',
      country: 'United States',
      country_code: 'us',
      state: 'CA',
      street: '1 Hacker Way',
      type: 'HOME',
      zip: '94025',
    },
    title: 'Address',
  },
)

export const MediaSchema = t.Object(
  {
    auto_download: t.Array(
      t.UnionEnum(['audio', 'document', 'voice', 'video', 'image.'], { default: undefined }),
      { description: 'An array specifying which types of media to automatically download.' },
    ),
  },
  { example: { auto_download: ['image', 'document', 'audio'] }, title: 'Media' },
)

export const WebhooksSchema = t.Object(
  {
    max_concurrent_requests: t.Optional(
      t.UnionEnum(['6', '12', '18', '24'], {
        description:
          'Configures the maximum number of inflight callback requests that are sent out. Can be set to 6 (default), 12, 18, or 24.',
        default: 6,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Inbound and outbound notifications are routed to this URL. A HTTPS-based endpoint is required; HTTP will not work.',
      }),
    ),
  },
  { example: { max_concurrent_requests: 12, url: '<Webhook URL, https>' }, title: 'Webhooks' },
)

export const ApplicationSettingsSchema = t.Object(
  {
    callback_backoff_delay_ms: t.Optional(
      t.String({
        description:
          'Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.',
        default: '3000',
      }),
    ),
    callback_persist: t.Optional(
      t.Boolean({
        description:
          'Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.',
        default: true,
      }),
    ),
    heartbeat_interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds',
        default: 5,
      }),
    ),
    max_callback_backoff_delay_ms: t.Optional(
      t.String({
        description: 'Maximum delay for a failed callback in milliseconds',
        default: '900000',
      }),
    ),
    media: t.Optional(MediaSchema),
    on_call_pager: t.Optional(
      t.String({
        description:
          'Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.',
      }),
    ),
    pass_through: t.Optional(
      t.Boolean({
        description:
          "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
        default: true,
      }),
    ),
    sent_status: t.Optional(
      t.Boolean({
        description:
          'Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.',
        default: false,
      }),
    ),
    unhealthy_interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.',
        default: 30,
      }),
    ),
    webhooks: t.Optional(WebhooksSchema),
  },
  {
    example: {
      callback_backoff_delay_ms: 3000,
      callback_persist: true,
      max_callback_backoff_delay_ms: 900000,
      media: { auto_download: ['image', 'document', 'audio'] },
      on_call_pager: '<WA_ID of valid WhatsApp contact>',
      pass_through: false,
      sent_status: false,
      webhooks: { max_concurrent_requests: 12, url: '<Webhook URL, https>' },
    },
    title: 'Update-Application-Settings-Request-Body',
  },
)

export const AudioByIdSchema = t.Object(
  { id: t.String() },
  { example: { id: '<Media Id, from Media API>' }, title: 'AudioById' },
)

export const ProviderSchema = t.Object(
  { name: t.String() },
  { example: { name: '<Provider Name from Media Provider API, optional' }, title: 'Provider' },
)

export const AudioByProviderSchema = t.Object(
  { link: t.String(), provider: ProviderSchema },
  {
    example: {
      link: '<Link to Audio, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
    title: 'AudioByProvider',
  },
)

export const AudioSchema = t.Union([AudioByIdSchema, AudioByProviderSchema], {
  title: 'Audio',
  description: 'The media object containing audio',
})

export const BackupSettingsSchema = t.Object(
  {
    data: t.Optional(
      t.String({ description: 'The data that has been backed up, encrypted for security.' }),
    ),
  },
  {
    example: { data: 'encrypted-backup-data' },
    title: 'Root Type for Backup-Settings',
    description: '',
  },
)

export const BackupSettingsRequestBodySchema = t.Object(
  { password: t.String({ description: 'Used to encrypt backup data for security' }) },
  { example: { password: '<Password for Backup>' }, title: 'Backup-Settings-Request' },
)

export const BackupSettingsResponseSchema = t.Object(
  { settings: t.Optional(BackupSettingsSchema) },
  {
    example: { settings: { data: 'encrypted-backup-data' } },
    title: 'Root Type for Backup-Settings-Response',
    description:
      'Save the data value as that will be used along with your password to restore the information.',
  },
)

export const BasicSchema = t.Object(
  { password: t.Optional(t.String()), username: t.Optional(t.String()) },
  {
    example: { password: 'your-password', username: 'your-username' },
    title: 'Root Type for Basic',
    description: '',
  },
)

export const BusinessProfileSchema = t.Object(
  {
    address: t.String({ description: 'Address of the business\nMaximum of 256 characters' }),
    description: t.String({
      description: 'Description of the business\nMaximum of 256 characters',
    }),
    email: t.String({
      description: 'Email address to contact the business\nMaximum of 128 characters',
    }),
    vertical: t.String({ description: 'Industry of the business\nMaximum of 128 characters' }),
    websites: t.Array(t.String(), {
      description:
        'URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each',
    }),
  },
  {
    example: {
      address: '<Business Profile Address>',
      description: '<Business Profile Description>',
      email: '<Business Profile Email>',
      vertical: '<Business Profile Vertical>',
      websites: ['https://www.whatsapp.com', 'https://www.facebook.com'],
    },
    title: 'Set-Business-Profile-Request',
  },
)

export const BusinessSettingsBusinessSchema = t.Object(
  { profile: t.Optional(BusinessProfileSchema) },
  {
    example: {
      profile: {
        address: 'new-business-address',
        description: 'business-description',
        email: 'new-business-email',
        vertical: 'business-industry',
        websites: ['website-1', 'website-2'],
      },
    },
    title: 'Root Type for Business-Settings-Business',
    description: '',
  },
)

export const BusinessSettingsSchema = t.Object(
  { business: t.Optional(BusinessSettingsBusinessSchema) },
  {
    example: {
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
    title: 'Root Type for Business-Settings',
    description: '',
  },
)

export const CheckContactSchema = t.Object(
  {
    input: t.Optional(
      t.String({ description: 'The value you sent in the contacts field of the JSON request.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['processing', 'valid', 'invalid'], {
        description: 'Status of the user.',
        default: undefined,
      }),
    ),
    wa_id: t.Optional(
      t.String({
        description:
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
      }),
    ),
  },
  {
    example: { input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' },
    title: 'Check-Contact',
    description: '',
  },
)

export const CheckContactRequestBodySchema = t.Object(
  {
    blocking: t.Optional(
      t.UnionEnum(['no_wait', 'wait'], {
        description:
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
        default: 'no_wait',
      }),
    ),
    contacts: t.Array(t.String(), {
      description:
        'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
    }),
  },
  {
    example: { blocking: 'wait', contacts: ['{{Recipient-WA-ID}}'] },
    title: 'Check-Contact-Request',
  },
)

export const ErrorSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'See the https://developers.facebook.com/docs/whatsapp/api/errors for more information.',
      }),
    ),
    details: t.Optional(t.String({ description: 'error detail' })),
    href: t.Optional(t.String({ description: 'location for error detail' })),
    title: t.Optional(t.String({ description: 'error title' })),
  },
  {
    example: { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
    title: 'Error',
    description: '',
  },
)

export const MetaSchema = t.Object(
  {
    api_status: t.Optional(
      t.UnionEnum(['deprecated', 'experimental', 'stable'], { default: undefined }),
    ),
    version: t.Optional(t.String()),
  },
  {
    example: { api_status: 'stable', version: 'whatsapp-business-api-client-version' },
    title: 'Meta',
    description: 'Contains generic information such as WhatsApp Business API Client version.',
  },
)

export const ResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(ErrorSchema, {
        description:
          'Only returned with a failed request. Contains an array of error objects that are present when there is an error. ',
      }),
    ),
    meta: t.Optional(MetaSchema),
  },
  {
    example: {
      errors: [
        { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
      ],
      meta: { api_status: 'deprecated', version: 'whatsapp-business-api-client-version' },
    },
    title: 'Response',
    description: '',
  },
)

export const CheckContactResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ contacts: t.Optional(t.Array(CheckContactSchema)) })],
  {
    example: {
      contacts: [
        { input: '1-631-555-1002', status: 'processing' },
        { input: '6315551003', status: 'processing' },
        { input: '+54 9 11 5612-1008', status: 'processing' },
        { input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' },
      ],
    },
    title: 'Check-Contact-Response',
    description: '',
  },
)

export const GatewayStatusSchema = t.UnionEnum(
  ['connected', 'connecting', 'disconnected', 'uninitialized', 'unregistered'],
  { description: '', default: undefined },
)

export const GatewayNodeStatusSchema = t.Object(
  {
    gateway_status: t.Optional(t.String()),
    role: t.Optional(
      t.UnionEnum(['primary_master', 'secondary_master', 'coreapp'], { default: undefined }),
    ),
  },
  {
    example: { gateway_status: 'connected', role: 'coreapp' },
    title: 'Root Type for Gateway-Node-Status',
    description: '',
  },
)

export const CheckHealthResponseSchema = t.Object(
  {
    health: t.Optional(
      t.Union([GatewayStatusSchema, t.Record(t.String(), GatewayNodeStatusSchema)]),
    ),
  },
  {
    example: {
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
    title: 'Root Type for Check-Health-Response',
    description: '',
  },
)

export const ConfigBearerSchema = t.Object(
  { bearer: t.String() },
  { example: { bearer: '<Bearer Auth Token>' }, title: 'Config' },
)

export const ConfigBasicSchema = t.Object(
  { basic: t.Optional(BasicSchema) },
  { example: { basic: { password: 'your-password', username: 'your-username' } }, title: 'Config' },
)

export const ConfigSchema = t.Union([ConfigBearerSchema, ConfigBasicSchema], { title: 'Config' })

export const EmailSchema = t.Object(
  { email: t.String(), type: t.String() },
  { example: { email: "<Contact's Email>", type: "<Contact's Email Type>" }, title: 'Email' },
)

export const NameSchema = t.Object(
  {
    first_name: t.Optional(t.String({ description: 'First name' })),
    formatted_name: t.String({ description: 'Full name as it normally appears' }),
    last_name: t.Optional(t.String({ description: 'Last name' })),
    prefix: t.Optional(t.String({ description: 'Name preffix' })),
    suffix: t.Optional(t.String({ description: 'Name suffix' })),
  },
  {
    example: { first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' },
    title: 'Name',
    description: 'Full contact name',
  },
)

export const OrgSchema = t.Object(
  {
    company: t.String({ description: "Name of the contact's company" }),
    department: t.Optional(t.String({ description: "Name of the contact's department" })),
    title: t.Optional(t.String({ description: "Contact's business title" })),
  },
  {
    example: { company: 'WhatsApp', department: 'Design', title: 'Manager' },
    title: 'Org',
    description: 'Contact organization information',
  },
)

export const PhoneSchema = t.Object(
  {
    phone: t.Optional(t.String()),
    type: t.Optional(t.String({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' })),
    wa_id: t.Optional(t.String({ description: 'WhatsApp ID' })),
  },
  { example: { phone: '+1 (650) 555-1234', type: 'WORK', wa_id: '16505551234' }, title: 'Phone' },
)

export const UrlSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'Standard Values: HOME, WORK' })),
    url: t.Optional(t.String({ description: 'URL' })),
  },
  {
    example: { type: 'WORK', url: 'https://www.facebook.com' },
    title: 'Root Type for Url',
    description: 'Standard Values: HOME, WORK',
  },
)

export const ContactSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema, { description: 'Full contact address(es)' })),
    birthday: t.Optional(t.String({ description: 'YYYY-MM-DD formatted string' })),
    emails: t.Optional(t.Array(EmailSchema, { description: 'Contact email address(es)' })),
    ims: t.Optional(t.Array(t.String(), { description: '' })),
    name: t.Optional(NameSchema),
    org: t.Optional(OrgSchema),
    phones: t.Optional(t.Array(PhoneSchema, { description: 'Contact phone number(s)' })),
    urls: t.Optional(t.Array(UrlSchema, { description: 'Contact URL(s)' })),
  },
  {
    example: {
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
    title: 'Contact',
  },
)

export const CreateGroupRequestBodySchema = t.Object(
  { subject: t.String() },
  { example: { subject: '<Group Subject>' }, title: 'Create-Group-Request' },
)

export const CreateUserRequestBodySchema = t.Object(
  {
    password: t.String({ description: 'username' }),
    username: t.String({ description: 'password' }),
  },
  { example: { password: 'password', username: 'username' }, title: 'Create-User-Request' },
)

export const CurrencySchema = t.Object(
  {
    amount_1000: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    currency_code: t.String(),
  },
  { example: { amount_1000: 100990, currency_code: 'USD' }, title: 'Currency', description: '' },
)

export const DateTimeComponentSchema = t.Object(
  {
    day_of_month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The day of month',
      }),
    ),
    day_of_week: t.Optional(
      t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
        description:
          'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
        default: undefined,
      }),
    ),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The hour',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minute',
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The month',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The year',
      }),
    ),
  },
  {
    example: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
    title: 'Date-Time-Component',
    description: 'Date/time by component',
  },
)

export const DateTimeUnixEpochSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Epoch timestamp in seconds',
      }),
    ),
  },
  {
    example: { timestamp: 123456789 },
    title: 'Date-Time-Unix-Epoch',
    description: 'Date/time by Unix epoch',
  },
)

export const DateTimeObjectSchema = t.Object(
  {
    component: t.Optional(DateTimeComponentSchema),
    unix_epoch: t.Optional(DateTimeUnixEpochSchema),
  },
  {
    example: {
      component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
    },
    title: 'Date-Time',
    description:
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
  },
)

export const UserRoleSchema = t.UnionEnum(['ROLE_ADMIN', 'ROLE_USER'], {
  description: '',
  default: undefined,
})

export const DetailedUserResponseItemSchema = t.Object(
  { ROLES: t.Optional(UserRoleSchema), username: t.Optional(t.String()) },
  {
    example: { ROLES: 'ROLE_USER', username: 'username' },
    title: 'Root Type for Detailed-Response-Item',
    description: '',
  },
)

export const DetailedUserResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ users: t.Optional(t.Array(DetailedUserResponseItemSchema)) })],
  {
    example: { users: [{ ROLES: 'ROLE_USER', username: 'username' }] },
    title: 'Root Type for Detailed-User-Response',
    description: '',
  },
)

export const DocumentByIdSchema = t.Object(
  { caption: t.String(), filename: t.String(), id: t.String() },
  {
    example: {
      caption: '<Message Caption>',
      filename: '<Filename>',
      id: '<Media Id, from Media API>',
    },
    title: 'Document',
  },
)

export const DocumentByProviderSchema = t.Object(
  { caption: t.String(), filename: t.String(), link: t.String(), provider: ProviderSchema },
  {
    example: {
      caption: '<Message Caption>',
      filename: '<Filename>',
      link: '<Link to PDF, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
    title: 'Document1',
  },
)

export const DocumentSchema = t.Union([DocumentByIdSchema, DocumentByProviderSchema], {
  title: 'Document',
  description: 'The media object containing a document',
})

export const EnableTwoStepRequestBodySchema = t.Object(
  { pin: t.String() },
  { example: { pin: 'your-6-digit-pin' }, title: 'Enable-Two-Step-Request' },
)

export const GetBusinessProfileResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ settings: t.Optional(BusinessSettingsSchema) })],
  {
    example: {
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
    title: 'Root Type for Get-Business-Profile-Response',
    description: '',
  },
)

export const MediaProviderSchema = t.Object(
  {
    config: t.Optional(ConfigSchema),
    name: t.Optional(t.String({ description: 'The name for the provider' })),
    type: t.Optional(t.String({ description: 'The type of provider' })),
  },
  {
    example: { config: { bearer: '<Bearer Auth Token>' }, name: '<Provider Name>', type: 'www' },
    title: 'Update-Media-Providers-Request',
  },
)

export const MediaProviderSettingsApplicationMediaSchema = t.Object(
  { providers: t.Optional(t.Array(MediaProviderSchema)) },
  {
    example: {
      providers: [
        {
          config: { basic: { password: 'your-password', username: 'your-username' } },
          name: 'your-first-provider',
          type: 'www',
        },
        { config: { bearer: 'your-bearer-token' }, name: 'your-second-provider', type: 'www' },
      ],
    },
    title: 'Root Type for Settings-Application-Media',
    description: '',
  },
)

export const MediaProviderSettingsApplicationSchema = t.Object(
  { media: t.Optional(MediaProviderSettingsApplicationMediaSchema) },
  {
    example: {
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
    title: 'Root Type for Settings-Application',
    description: '',
  },
)

export const MediaProviderSettingsSchema = t.Object(
  { application: t.Optional(MediaProviderSettingsApplicationSchema) },
  {
    example: {
      application: {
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
    },
    title: 'Root Type for Settings',
    description: '',
  },
)

export const GetMediaProvidersResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ settings: t.Optional(MediaProviderSettingsSchema) })],
  {
    example: {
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
    title: 'Root Type for Get-Media-Providers-Response',
    description: '',
  },
)

export const ProfileAboutSchema = t.Object(
  {
    text: t.String({
      description:
        "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
    }),
  },
  { example: { text: '<About Profile>' }, title: 'Set-Profile-About-Request' },
)

export const ProfileAboutSettingsProfileSchema = t.Object(
  { about: t.Optional(ProfileAboutSchema) },
  {
    example: { about: { text: 'your-profile-about-text' } },
    title: 'Root Type for About-XXX',
    description: '',
  },
)

export const ProfileAboutSettingsSchema = t.Object(
  { profile: t.Optional(ProfileAboutSettingsProfileSchema) },
  {
    example: { profile: { about: { text: 'your-profile-about-text' } } },
    title: 'Root Type for Profile-About-Settings',
    description: '',
  },
)

export const GetProfileAboutResponseSchema = t.Object(
  { settings: t.Optional(ProfileAboutSettingsSchema) },
  {
    example: { settings: { profile: { about: { text: 'your-profile-about-text' } } } },
    title: 'Root Type for Get-Profile-About-Response',
    description: '',
  },
)

export const ProfilePhotoSettingsSchema = t.Object(
  {
    profile: t.Optional(
      t.Object({ photo: t.Optional(t.Object({ link: t.Optional(t.String()) })) }),
    ),
  },
  {
    example: { profile: { photo: { link: 'profile-photo-url' } } },
    title: 'Root Type for Profile-Photo-Settings',
    description: '',
  },
)

export const GetProfilePhotoResponseSchema = t.Object(
  { settings: t.Optional(ProfilePhotoSettingsSchema) },
  {
    example: { settings: { profile: { photo: { link: 'profile-photo-url' } } } },
    title: 'Root Type for Get-Profile-Photo-Response',
    description: '',
  },
)

export const GroupSchema = t.Object(
  {
    creation_time: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'timestamp',
      }),
    ),
    id: t.Optional(t.String()),
  },
  {
    example: { creation_time: 123456789, id: 'your-group-id' },
    title: 'Groups-Response-Item',
    description: '',
  },
)

export const GroupAdminRequestBodySchema = t.Object(
  {
    wa_ids: t.Array(t.String(), {
      description: 'The WhatsApp IDs of the people to be added or removed as group admins',
    }),
  },
  { example: { wa_ids: ['<Recipient WA-ID, from Contacts API>'] }, title: 'Group-Admin-Request' },
)

export const GroupInfoSchema = t.Object(
  {
    admins: t.Optional(
      t.Array(t.String(), {
        description:
          'Group administrators\nLists IDs of the creator of the group and any administrators added',
      }),
    ),
    creation_time: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Group creation time',
      }),
    ),
    creator: t.Optional(t.String({ description: 'ID of the creator of this group' })),
    participants: t.Optional(
      t.Array(t.String(), {
        description:
          'Participants of the group\nThis is an array of all the IDs of the participants in the group. Initially, this will be the creator of the group.',
      }),
    ),
    subject: t.Optional(t.String({ description: 'Subject of the group' })),
  },
  {
    example: {
      admins: ['whatsapp-id-1', 'whatsapp-id-2'],
      creation_time: 123456789,
      creator: 'whatsapp-id-1',
      participants: ['whatsapp-id-3', 'whatsapp-id-4', 'whatsapp-id-5'],
      subject: 'your-group-subject',
    },
    title: 'Group-Response-Item',
    description: '',
  },
)

export const GroupInviteSchema = t.Object(
  { link: t.Optional(t.String()) },
  { example: { link: 'group-invite-link' }, title: 'Group-Invite', description: '' },
)

export const GroupInviteResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ groups: t.Optional(t.Array(GroupInviteSchema)) })],
  {
    example: { groups: [{ link: 'group-invite-link' }] },
    title: 'Group-Invite-Response',
    description: '',
  },
)

export const GroupResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ groups: t.Optional(t.Array(GroupInfoSchema)) })],
  {
    example: {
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
    title: 'Group-Response',
    description: '',
  },
)

export const GroupsResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ groups: t.Optional(t.Array(GroupSchema)) })],
  {
    example: { groups: [{ creation_time: 123456789, id: 'your-group-id' }] },
    title: 'GroupsResponse',
    description: '',
  },
)

export const LanguageSchema = t.Object(
  {
    code: t.String({
      description:
        'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
    }),
    policy: t.UnionEnum(['fallback', 'deterministic'], {
      description: 'The language policy the message should follow',
      default: undefined,
    }),
  },
  { example: { code: 'en', policy: 'deterministic' }, title: 'Language' },
)

export const LocalizableParamSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    date_time: t.Optional(DateTimeObjectSchema),
    default: t.String({ description: 'Default text if localization fails' }),
  },
  { example: { default: '<param value>' }, title: 'LocalizableParam' },
)

export const HsmSchema = t.Object(
  {
    element_name: t.String({
      description: 'The element name that indicates which template to use within the namespace',
    }),
    language: LanguageSchema,
    localizable_params: t.Array(LocalizableParamSchema, {
      description: 'This field is an array of values to apply to variables in the template',
    }),
    namespace: t.String({ description: 'The namespace that will be used' }),
  },
  {
    example: {
      element_name: 'hello_world',
      language: { code: 'en', policy: 'deterministic' },
      localizable_params: [{ default: '1234' }],
      namespace: 'business_a_namespace',
    },
    title: 'Hsm',
    description:
      'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
  },
)

export const ImageByIdSchema = t.Object(
  { caption: t.String(), id: t.String() },
  {
    example: { caption: '<Message Caption>', id: '<Media Id, from Media API>' },
    title: 'ImageById',
  },
)

export const ImageByProviderSchema = t.Object(
  { caption: t.String(), link: t.String(), provider: ProviderSchema },
  {
    example: {
      caption: '<Media Caption>',
      link: '<Link to Image, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
    title: 'ImageByProvider',
  },
)

export const ImageSchema = t.Union([ImageByIdSchema, ImageByProviderSchema], {
  title: 'Image',
  description: 'The media object containing an image',
})

export const LocationSchema = t.Object(
  {
    address: t.String({
      description: 'Address of the location. Only displayed if name is present.',
    }),
    latitude: t.String({ description: 'Latitude of the location' }),
    longitude: t.String({ description: 'Longitude of the location' }),
    name: t.String({ description: 'Name of the location' }),
  },
  {
    example: {
      address: "<Location's Address>",
      latitude: '<Latitude>',
      longitude: '<Longitude>',
      name: '<Location Name>',
    },
    title: 'Location',
  },
)

export const LoginAdminRequestBodySchema = t.Object(
  { new_password: t.String() },
  { example: { new_password: '<New Admin Password>' }, title: 'Login-Admin-Request' },
)

export const MarkMessageAsReadRequestBodySchema = t.Object(
  { status: t.String({ default: 'read' }) },
  { example: { status: 'read' }, title: 'Mark-Message-As-Read-Request' },
)

export const MessageSchema = t.Object(
  { id: t.Optional(t.String()) },
  { example: { id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }, title: 'Message', description: '' },
)

export const MessageContextSchema = t.Object(
  {
    from: t.Optional(t.String({ description: 'Sender Whatsapp id of context-message' })),
    group_id: t.Optional(t.String({ description: 'GroupId of context message' })),
    id: t.Optional(t.String({ description: 'message id' })),
    mentions: t.Optional(t.Array(t.String(), { description: 'Whats app ids' })),
  },
  {
    example: {
      from: 'sender-wa-id-of-context-message',
      group_id: 'group-id-of-context-message',
      id: 'message-id-of-context-message',
      mentions: ['wa-id1', 'wa-id2'],
    },
    title: 'Root Type for Message-Context',
    description: '',
  },
)

export const MessageResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ messages: t.Optional(t.Array(MessageSchema)) })],
  {
    example: { messages: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] },
    title: 'Message-Response',
    description: '',
  },
)

export const MessageTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'type of the message', default: 'text' },
)

export const ProfilePhotoSettingsProfilePhotoSchema = t.Object(
  { link: t.Optional(t.String()) },
  {
    example: { link: 'profile-photo-url' },
    title: 'Root Type for Profile-Photo-Settings-Profile-Photo',
    description: '',
  },
)

export const ProfilePhotoSettingsProfileSchema = t.Object(
  { photo: t.Optional(ProfilePhotoSettingsProfilePhotoSchema) },
  {
    example: { photo: { link: 'profile-photo-url' } },
    title: 'Root Type for Profile-Photo-Settings-Profile',
    description: '',
  },
)

export const RegisterAccountRequestBodySchema = t.Object(
  { code: t.String() },
  {
    example: { code: 'your-registration-code-received-by-sms-or-voice-call' },
    title: 'Register-Account-Request',
  },
)

export const RemoveGroupParticipantRequestBodySchema = t.Object(
  { wa_ids: t.Array(t.String(), { description: '' }) },
  { example: { wa_ids: ['{{Recipient-WA-ID}}'] }, title: 'Remove-Group-Participant-Request' },
)

export const RequestCodeAccountSchema = t.Object(
  { vname: t.Optional(t.String()) },
  {
    example: { vname: 'decoded-vname-from-cert' },
    title: 'Root Type for Request-Code-Account',
    description: '',
  },
)

export const RequestCodeRequestBodySchema = t.Object(
  {
    cc: t.String({
      description: 'Numerical country code for the phone number you are registering',
    }),
    cert: t.String({ description: 'Base64-encoded Verified Name certificate' }),
    method: t.UnionEnum(['sms', 'voice'], {
      description: 'Method of receiving your registration code',
      default: undefined,
    }),
    phone_number: t.String({
      description: 'Phone number you are registering, without the country code or plus symbol (+)',
    }),
    pin: t.Optional(
      t.String({
        description:
          'Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.',
      }),
    ),
  },
  {
    example: {
      cc: '<Country Code>',
      cert: '<Valid Cert from Business Manager>',
      method: '< sms | voice >',
      phone_number: '<Phone Number>',
      pin: '<Two-Step Verification PIN',
    },
    title: 'Request-Code-Request',
  },
)

export const RequestCodeResponseSchema = t.Object(
  { account: t.Optional(t.Array(RequestCodeAccountSchema)) },
  {
    example: { account: [{ vname: 'decoded-vname-from-cert' }] },
    title: 'Root Type for Request-Code-Response',
    description: '',
  },
)

export const RestoreSettingsRequestBodySchema = t.Object(
  {
    data: t.String({
      description: 'The data that was returned by the /v1/settings/backup API call',
    }),
    password: t.String({
      description:
        'The password you used in the /v1/settings/backup API call to encrypt the backup data',
    }),
  },
  {
    example: { data: '<Data to Restore, from Backup API>', password: '<Password for Backup>' },
    title: 'Restore-Settings-Request',
  },
)

export const TextSchema = t.Object(
  { body: t.String() },
  { example: { body: '<Message Text>' }, title: 'Text' },
)

export const VideoByIdSchema = t.Object(
  { caption: t.String(), id: t.String() },
  {
    example: { caption: '<Message Caption>', id: '<Media Id, from Media API>' },
    title: 'VideoById',
  },
)

export const VideoByProviderSchema = t.Object(
  { caption: t.String(), link: t.String(), provider: ProviderSchema },
  {
    example: {
      caption: '<Message Caption>',
      link: '<Link to Video, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
    title: 'ByProvider',
  },
)

export const VideoSchema = t.Union([VideoByIdSchema, VideoByProviderSchema], {
  title: 'Video',
  description: 'The media object containing a video',
})

export const SendMessageRequestBodySchema = t.Object(
  {
    audio: t.Optional(AudioSchema),
    contacts: t.Optional(t.Array(ContactSchema, { description: '' })),
    document: t.Optional(DocumentSchema),
    hsm: t.Optional(HsmSchema),
    image: t.Optional(ImageSchema),
    location: t.Optional(LocationSchema),
    preview_url: t.Optional(
      t.Boolean({
        description:
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://. For more information, see the Sending URLs in Text Messages section.',
      }),
    ),
    recipient_type: t.Optional(
      t.UnionEnum(['individual', 'group'], {
        description:
          'Determines whether the recipient is an individual or a group\nSpecifying recipient_type in the request is optional when the value is individual.\nHowever, recipient_type is required when using group. If sending a text message to a group, see the Sending Group Messages documentation.',
        default: 'individual',
      }),
    ),
    text: t.Optional(TextSchema),
    to: t.String({
      description:
        'When recipient_type is individual, this field is the WhatsApp ID (phone number) returned from contacts endpoint. When recipient_type is group, this field is the WhatsApp group ID.',
    }),
    ttl: t.Optional(t.Object({})),
    type: t.Optional(MessageTypeSchema),
    video: t.Optional(VideoSchema),
  },
  {
    example: {
      preview_url: true,
      recipient_type: 'individual',
      text: { body: 'your-text-message-content' },
      to: '{whatsapp-id}',
      type: 'text',
    },
    title: 'Send-Text-Message-Request',
  },
)

export const SetShardsRequestBodySchema = t.Object(
  {
    cc: t.String(),
    phone_number: t.String(),
    pin: t.String(),
    shards: t.UnionEnum(['1', '2', '4', '8', '16', '32'], { default: undefined }),
  },
  {
    example: {
      cc: '<Country Code>',
      phone_number: '<Phone Number>',
      pin: '<Two-Step PIN>',
      shards: 32,
    },
    title: 'Set-Shards-Request',
  },
)

export const UpdateGroupInfoRequestBodySchema = t.Object(
  { subject: t.String() },
  { example: { subject: '<New Group Subject>' }, title: 'Update-Group-Info-Request' },
)

export const UpdateUserRequestBodySchema = t.Object(
  { password: t.String({ description: 'password' }) },
  { example: { password: 'New Password' }, title: 'Update-User-Request' },
)

export const UploadMediaSchema = t.Object(
  { id: t.Optional(t.String()) },
  {
    example: { id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' },
    title: 'Root Type for Upload-Media',
    description: '',
  },
)

export const UploadMediaResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ media: t.Optional(t.Array(UploadMediaSchema)) })],
  {
    example: { media: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] },
    title: 'Root Type for Upload-Media-Response',
    description: '',
  },
)

export const UserLoginResponseItemSchema = t.Object(
  {
    expires_after: t.Optional(
      t.Date({ description: 'Token expiration timestamp. By default, this is 7 days.' }),
    ),
    token: t.Optional(
      t.String({
        description:
          'Authentication token to be used for all other WhatsApp Business API calls. The token must be sent in the authorization header in the format:\nAuthorization: Bearer <authentication-token>',
      }),
    ),
  },
  {
    example: {
      expires_after: '2018-03-01 15:29:26+00:00',
      token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
    },
    title: 'UserLoginResponseItem',
    description: '',
  },
)

export const UserLoginResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ users: t.Optional(t.Array(UserLoginResponseItemSchema)) })],
  {
    example: {
      users: [
        {
          expires_after: '2018-03-01 15:29:26+00:00',
          token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
        },
      ],
    },
    title: 'UserLoginResponse',
    description: '',
  },
)

export const UserResponseItemSchema = t.Object(
  { username: t.Optional(t.String()) },
  {
    example: { username: 'username' },
    title: 'Root Type for User-Create-Response-Item',
    description: '',
  },
)

export const UserResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ users: t.Optional(t.Array(UserResponseItemSchema)) })],
  {
    example: { users: [{ username: 'username' }] },
    title: 'Root Type for User-Create-Response',
    description: '',
  },
)

export const WebhookAudioSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'Optional. Only present if specified.' })),
    file: t.Optional(
      t.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    filename: t.Optional(
      t.String({
        description:
          "Filename on the sender's device. This will only be present in audio and document media messages.",
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: t.Optional(t.String()),
    mime_type: t.Optional(t.String({ description: 'Mime type of media' })),
    sha256: t.Optional(t.String({ description: 'Checksum' })),
  },
  {
    example: {
      file: 'absolute-filepath-on-coreapp',
      id: 'media-id',
      link: 'link-to-audio-file',
      mime_type: 'media-mime-type',
      sha256: 'checksum',
    },
    title: 'Root Type for Webhook-Audio',
    description: '',
  },
)

export const WebhookContactProfileSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: "Optional. As of v2.21.4, contains the sender's profile name." }),
    ),
  },
  {
    example: { name: 'sender-profile-name' },
    title: 'Root Type for Webhook-Contact-Profile',
    description: '',
  },
)

export const WebhookContactSchema = t.Object(
  {
    profile: t.Optional(WebhookContactProfileSchema),
    wa_id: t.Optional(t.String({ description: 'The WhatsApp ID of the contact' })),
  },
  {
    example: { profile: { name: 'Kerry Fisher' }, wa_id: '16315551234' },
    title: 'Root Type for Webhook-Contact',
    description: '',
  },
)

export const WebhookDocumentSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'Optional. Only present if specified.' })),
    file: t.Optional(
      t.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    filename: t.Optional(
      t.String({
        description:
          "Filename on the sender's device. This will only be present in audio and document media messages.",
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: t.Optional(t.String()),
    mime_type: t.Optional(t.String({ description: 'Mime type of media' })),
    sha256: t.Optional(t.String({ description: 'Checksum' })),
  },
  {
    example: {
      caption: '80skaraokesonglistartist',
      file: '/usr/local/wamedia/shared/fc233119-733f-49c-bcbd-b2f68f798e33',
      id: 'fc233119-733f-49c-bcbd-b2f68f798e33',
      mime_type: 'application/pdf',
      sha256: '3b11fa6ef2bde1dd14726e09d3edaf782120919d06f6484f32d5d5caa4b8e',
    },
    title: 'Root Type for Webhook-Document',
    description: '',
  },
)

export const WebhookImageSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'Optional. Only present if specified.' })),
    file: t.Optional(
      t.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: t.Optional(t.String()),
    mime_type: t.Optional(t.String({ description: 'Mime type of media' })),
    sha256: t.Optional(t.String({ description: 'Checksum' })),
  },
  {
    example: {
      caption: 'Check out my new phone!',
      file: '/usr/local/wamedia/shared/b1cf38-8734-4ad3-b4a1-ef0c10d0d683',
      id: 'b1c68f38-8734-4ad3-b4a1-ef0c10d683',
      mime_type: 'image/jpeg',
      sha256: '29ed500fa64eb55fc19dc4124acb300e5dcc54a0f822a301ae99944db',
    },
    title: 'Root Type for Webhook-Image',
    description: '',
  },
)

export const WebhookLocationSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'Address of the location' })),
    latitude: t.Optional(
      t.Number({ format: 'double', description: 'Latitude of location being sent' }),
    ),
    longitude: t.Optional(
      t.Number({ format: 'double', description: 'Longitude of location being sent' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the location' })),
    url: t.Optional(
      t.String({
        description: 'URL for the website where the user downloaded the location information',
      }),
    ),
  },
  {
    example: {
      address: 'Main Street Beach, Santa Cruz, CA',
      latitude: 38.9806263495,
      longitude: -131.9428612257,
      name: 'Main Street Beach',
      url: 'https://foursquare.com/v/4d7031d35b5df7744',
    },
    title: 'Root Type for Webhook-Location',
    description: '',
  },
)

export const WebhookSystemSchema = t.Object(
  {
    body: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: '', default: undefined },
      ),
    ),
  },
  {
    example: {
      body: '+1 (650) 387-5246 added +1 (650) 644-8470',
      group_id: '16315558032-1530825318',
      operator: '16503875246',
      type: 'group_user_joined',
      users: ['16506448470'],
    },
    title: 'Root Type for Webhook-System',
    description: '',
  },
)

export const WebhookTextSchema = t.Object(
  { body: t.Optional(t.String({ description: 'Message text' })) },
  {
    example: { body: 'text-message-content' },
    title: 'Root Type for Webhook-Text',
    description: '',
  },
)

export const WebhookVideoSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'Optional. Only present if specified.' })),
    file: t.Optional(
      t.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: t.Optional(t.String()),
    mime_type: t.Optional(t.String({ description: 'Mime type of media' })),
    sha256: t.Optional(t.String({ description: 'Checksum' })),
  },
  {
    example: {
      file: 'absolute-filepath-on-coreapp',
      id: 'media-id',
      link: 'link-to-video-file',
      mime_type: 'media-mime-type',
      sha256: 'checksum',
    },
    title: 'Root Type for Webhook-Video',
    description: '',
  },
)

export const WebhookVoiceSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'Optional. Only present if specified.' })),
    file: t.Optional(
      t.String({
        description:
          'Absolute filename and location on media volume. This parameter is deprecated.',
        deprecated: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID of the media. Can be used to delete the media if stored locally on the client.',
      }),
    ),
    link: t.Optional(t.String()),
    mime_type: t.Optional(t.String({ description: 'Mime type of media' })),
    sha256: t.Optional(t.String({ description: 'Checksum' })),
  },
  {
    example: {
      file: '/usr/local/wamedia/shared/463e/b7ec/ff4e4d9bb1101879cbd411b2',
      id: '463eb7ec-ff4e-4d9b-b110-1879cbd411b2',
      mime_type: 'audio/ogg; codecs=opus',
      sha256: 'fa9e1807d936b7cebe63654ea3a7912b1fa9479220258d823590521ef53b0710',
    },
    title: 'Root Type for Webhook-Voice',
    description: '',
  },
)

export const WebhookMessageSchema = t.Object(
  {
    audio: t.Optional(WebhookAudioSchema),
    contacts: t.Optional(t.Array(ContactSchema)),
    context: t.Optional(MessageContextSchema),
    document: t.Optional(WebhookDocumentSchema),
    errors: t.Optional(t.Array(ErrorSchema)),
    from: t.Optional(t.String({ description: 'WhatsApp ID of the sender' })),
    group_id: t.Optional(t.String({ description: 'Optional. WhatsApp group ID' })),
    id: t.Optional(t.String({ description: 'Message ID' })),
    image: t.Optional(WebhookImageSchema),
    location: t.Optional(WebhookLocationSchema),
    system: t.Optional(WebhookSystemSchema),
    text: t.Optional(WebhookTextSchema),
    timestamp: t.Optional(t.String({ description: 'Message received timestamp' })),
    type: t.Optional(MessageTypeSchema),
    video: t.Optional(WebhookVideoSchema),
    voice: t.Optional(WebhookVoiceSchema),
  },
  {
    example: {
      from: '16315551234',
      id: 'ABGGFlA5FpafAgo6tHcNmNjXmuSf',
      text: { body: 'Hello this is an answer' },
      timestamp: '1518694235',
      type: 'text',
    },
    title: 'Root Type for Webhook-Message',
    description: '',
  },
)

export const WebhookStatusSchema = t.Object(
  {
    errors: t.Optional(t.Array(ErrorSchema)),
    id: t.Optional(t.String({ description: 'Message ID' })),
    recipient_id: t.Optional(t.String({ description: 'WhatsApp ID of recipient' })),
    status: t.Optional(
      t.UnionEnum(['sent', 'delivered', 'read', 'failed', 'deleted'], {
        description: 'Status of message',
        default: undefined,
      }),
    ),
    timestamp: t.Optional(t.String({ description: 'Timestamp of the status message' })),
  },
  {
    example: {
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
    title: 'Root Type for Webhook-Status',
    description: '',
  },
)

export const WebhookEventSchema = t.Object(
  {
    contacts: t.Optional(t.Array(WebhookContactSchema)),
    errors: t.Optional(t.Array(ErrorSchema)),
    messages: t.Optional(t.Array(WebhookMessageSchema)),
    statuses: t.Optional(t.Array(WebhookStatusSchema)),
  },
  {
    example: {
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
    title: 'Root Type for Webhook-Event',
    description: '',
  },
)
