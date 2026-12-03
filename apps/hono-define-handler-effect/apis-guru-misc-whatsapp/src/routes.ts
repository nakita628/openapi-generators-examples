import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AddressSchema = Schema.Struct({
  city: Schema.String.annotate({ description: 'City name' }),
  country: Schema.String.annotate({ description: 'Full country name' }),
  country_code: Schema.String.annotate({ description: 'Two-letter country abbreviation' }),
  state: Schema.String.annotate({ description: 'State abbreviation' }),
  street: Schema.String.annotate({ description: 'Street number and name' }),
  type: Schema.String.annotate({ description: 'Standard Values: HOME, WORK' }),
  zip: Schema.String.annotate({ description: 'ZIP code' }),
}).annotate({
  jsonSchemaExamples: [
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

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const MediaSchema = Schema.Struct({
  auto_download: Schema.Array(
    Schema.Literals(['audio', 'document', 'voice', 'video', 'image.']),
  ).annotate({
    description: 'An array specifying which types of media to automatically download.',
  }),
}).annotate({ jsonSchemaExamples: [{ auto_download: ['image', 'document', 'audio'] }] })

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const WebhooksSchema = Schema.Struct({
  max_concurrent_requests: Schema.optionalKey(
    Schema.Literals(['6', '12', '18', '24']).annotate({
      description:
        'Configures the maximum number of inflight callback requests that are sent out. Can be set to 6 (default), 12, 18, or 24.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inbound and outbound notifications are routed to this URL. A HTTPS-based endpoint is required; HTTP will not work.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ max_concurrent_requests: 12, url: '<Webhook URL, https>' }] })

export type Webhooks = Schema.Schema.Type<typeof WebhooksSchema>

export const ApplicationSettingsSchema = Schema.Struct({
  callback_backoff_delay_ms: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('3000')),
  ).annotate({
    description:
      'Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.',
  }),
  callback_persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.',
  }),
  heartbeat_interval: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds',
    }),
  max_callback_backoff_delay_ms: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('900000')),
  ).annotate({ description: 'Maximum delay for a failed callback in milliseconds' }),
  media: Schema.optionalKey(MediaSchema),
  on_call_pager: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.',
    }),
  ),
  pass_through: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
  }),
  sent_status: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.',
  }),
  unhealthy_interval: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({
      description:
        'Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.',
    }),
  webhooks: Schema.optionalKey(WebhooksSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type ApplicationSettings = Schema.Schema.Type<typeof ApplicationSettingsSchema>

export const AudioByIdSchema = Schema.Struct({ id: Schema.String }).annotate({
  jsonSchemaExamples: [{ id: '<Media Id, from Media API>' }],
})

export type AudioById = Schema.Schema.Type<typeof AudioByIdSchema>

export const ProviderSchema = Schema.Struct({ name: Schema.String }).annotate({
  jsonSchemaExamples: [{ name: '<Provider Name from Media Provider API, optional' }],
})

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const AudioByProviderSchema = Schema.Struct({
  link: Schema.String,
  provider: ProviderSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      link: '<Link to Audio, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
  ],
})

export type AudioByProvider = Schema.Schema.Type<typeof AudioByProviderSchema>

export const AudioSchema = Schema.Union([AudioByIdSchema, AudioByProviderSchema]).annotate({
  description: 'The media object containing audio',
})

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const BackupSettingsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The data that has been backed up, encrypted for security.',
    }),
  ),
}).annotate({ description: '', jsonSchemaExamples: [{ data: 'encrypted-backup-data' }] })

export type BackupSettings = Schema.Schema.Type<typeof BackupSettingsSchema>

export const BackupSettingsRequestBodySchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'Used to encrypt backup data for security' }),
}).annotate({ jsonSchemaExamples: [{ password: '<Password for Backup>' }] })

export type BackupSettingsRequestBody = Schema.Schema.Type<typeof BackupSettingsRequestBodySchema>

export const BackupSettingsResponseSchema = Schema.Struct({
  settings: Schema.optionalKey(BackupSettingsSchema),
}).annotate({
  description:
    'Save the data value as that will be used along with your password to restore the information.',
  jsonSchemaExamples: [{ settings: { data: 'encrypted-backup-data' } }],
})

export type BackupSettingsResponse = Schema.Schema.Type<typeof BackupSettingsResponseSchema>

export const BasicSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ password: 'your-password', username: 'your-username' }],
})

export type Basic = Schema.Schema.Type<typeof BasicSchema>

export const BusinessProfileSchema = Schema.Struct({
  address: Schema.String.annotate({
    description: 'Address of the business\nMaximum of 256 characters',
  }),
  description: Schema.String.annotate({
    description: 'Description of the business\nMaximum of 256 characters',
  }),
  email: Schema.String.annotate({
    description: 'Email address to contact the business\nMaximum of 128 characters',
  }),
  vertical: Schema.String.annotate({
    description: 'Industry of the business\nMaximum of 128 characters',
  }),
  websites: Schema.Array(Schema.String).annotate({
    description:
      'URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      address: '<Business Profile Address>',
      description: '<Business Profile Description>',
      email: '<Business Profile Email>',
      vertical: '<Business Profile Vertical>',
      websites: ['https://www.whatsapp.com', 'https://www.facebook.com'],
    },
  ],
})

export type BusinessProfile = Schema.Schema.Type<typeof BusinessProfileSchema>

export const BusinessSettingsBusinessSchema = Schema.Struct({
  profile: Schema.optionalKey(BusinessProfileSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type BusinessSettingsBusiness = Schema.Schema.Type<typeof BusinessSettingsBusinessSchema>

export const BusinessSettingsSchema = Schema.Struct({
  business: Schema.optionalKey(BusinessSettingsBusinessSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type BusinessSettings = Schema.Schema.Type<typeof BusinessSettingsSchema>

export const CheckContactSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value you sent in the contacts field of the JSON request.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['processing', 'valid', 'invalid']).annotate({
      description: 'Status of the user.',
    }),
  ),
  wa_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
    }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' }],
})

export type CheckContact = Schema.Schema.Type<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = Schema.Struct({
  blocking: Schema.Literals(['no_wait', 'wait'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('no_wait')))
    .annotate({
      description:
        'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
    }),
  contacts: Schema.Array(Schema.String).annotate({
    description:
      'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
  }),
}).annotate({ jsonSchemaExamples: [{ blocking: 'wait', contacts: ['{{Recipient-WA-ID}}'] }] })

export type CheckContactRequestBody = Schema.Schema.Type<typeof CheckContactRequestBodySchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'See the https://developers.facebook.com/docs/whatsapp/api/errors for more information.',
    }),
  ),
  details: Schema.optionalKey(Schema.String.annotate({ description: 'error detail' })),
  href: Schema.optionalKey(Schema.String.annotate({ description: 'location for error detail' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'error title' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const MetaSchema = Schema.Struct({
  api_status: Schema.optionalKey(Schema.Literals(['deprecated', 'experimental', 'stable'])),
  version: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Contains generic information such as WhatsApp Business API Client version.',
  jsonSchemaExamples: [{ api_status: 'stable', version: 'whatsapp-business-api-client-version' }],
})

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const ResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description:
        'Only returned with a failed request. Contains an array of error objects that are present when there is an error. ',
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      errors: [
        { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
      ],
      meta: { api_status: 'deprecated', version: 'whatsapp-business-api-client-version' },
    },
  ],
})

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const CheckContactResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ contacts: Schema.optionalKey(Schema.Array(CheckContactSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [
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

export type CheckContactResponse = Schema.Schema.Type<typeof CheckContactResponseSchema>

export const GatewayStatusSchema = Schema.Literals([
  'connected',
  'connecting',
  'disconnected',
  'uninitialized',
  'unregistered',
]).annotate({ description: '' })

export type GatewayStatus = Schema.Schema.Type<typeof GatewayStatusSchema>

export const GatewayNodeStatusSchema = Schema.Struct({
  gateway_status: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.Literals(['primary_master', 'secondary_master', 'coreapp'])),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ gateway_status: 'connected', role: 'coreapp' }],
})

export type GatewayNodeStatus = Schema.Schema.Type<typeof GatewayNodeStatusSchema>

export const CheckHealthResponseSchema = Schema.Struct({
  health: Schema.optionalKey(
    Schema.Union([GatewayStatusSchema, Schema.Record(Schema.String, GatewayNodeStatusSchema)]),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type CheckHealthResponse = Schema.Schema.Type<typeof CheckHealthResponseSchema>

export const ConfigBearerSchema = Schema.Struct({ bearer: Schema.String }).annotate({
  jsonSchemaExamples: [{ bearer: '<Bearer Auth Token>' }],
})

export type ConfigBearer = Schema.Schema.Type<typeof ConfigBearerSchema>

export const ConfigBasicSchema = Schema.Struct({ basic: Schema.optionalKey(BasicSchema) }).annotate(
  { jsonSchemaExamples: [{ basic: { password: 'your-password', username: 'your-username' } }] },
)

export type ConfigBasic = Schema.Schema.Type<typeof ConfigBasicSchema>

export const ConfigSchema = Schema.Union([ConfigBearerSchema, ConfigBasicSchema])

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const EmailSchema = Schema.Struct({ email: Schema.String, type: Schema.String }).annotate({
  jsonSchemaExamples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }],
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const NameSchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'First name' })),
  formatted_name: Schema.String.annotate({ description: 'Full name as it normally appears' }),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Last name' })),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Name preffix' })),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: 'Name suffix' })),
}).annotate({
  description: 'Full contact name',
  jsonSchemaExamples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const OrgSchema = Schema.Struct({
  company: Schema.String.annotate({ description: "Name of the contact's company" }),
  department: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the contact's department" }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "Contact's business title" })),
}).annotate({
  description: 'Contact organization information',
  jsonSchemaExamples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }],
})

export type Org = Schema.Schema.Type<typeof OrgSchema>

export const PhoneSchema = Schema.Struct({
  phone: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' }),
  ),
  wa_id: Schema.optionalKey(Schema.String.annotate({ description: 'WhatsApp ID' })),
}).annotate({
  jsonSchemaExamples: [{ phone: '+1 (650) 555-1234', type: 'WORK', wa_id: '16505551234' }],
})

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const UrlSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Standard Values: HOME, WORK' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL' })),
}).annotate({
  description: 'Standard Values: HOME, WORK',
  jsonSchemaExamples: [{ type: 'WORK', url: 'https://www.facebook.com' }],
})

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const ContactSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(AddressSchema).annotate({ description: 'Full contact address(es)' }),
  ),
  birthday: Schema.optionalKey(
    Schema.String.annotate({ description: 'YYYY-MM-DD formatted string' }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(EmailSchema).annotate({ description: 'Contact email address(es)' }),
  ),
  ims: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  name: Schema.optionalKey(NameSchema),
  org: Schema.optionalKey(OrgSchema),
  phones: Schema.optionalKey(
    Schema.Array(PhoneSchema).annotate({ description: 'Contact phone number(s)' }),
  ),
  urls: Schema.optionalKey(Schema.Array(UrlSchema).annotate({ description: 'Contact URL(s)' })),
}).annotate({
  jsonSchemaExamples: [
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

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CreateGroupRequestBodySchema = Schema.Struct({ subject: Schema.String }).annotate({
  jsonSchemaExamples: [{ subject: '<Group Subject>' }],
})

export type CreateGroupRequestBody = Schema.Schema.Type<typeof CreateGroupRequestBodySchema>

export const CreateUserRequestBodySchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'username' }),
  username: Schema.String.annotate({ description: 'password' }),
}).annotate({ jsonSchemaExamples: [{ password: 'password', username: 'username' }] })

export type CreateUserRequestBody = Schema.Schema.Type<typeof CreateUserRequestBodySchema>

export const CurrencySchema = Schema.Struct({
  amount_1000: Schema.Number.check(Schema.isInt32()),
  currency_code: Schema.String,
}).annotate({
  description: '',
  jsonSchemaExamples: [{ amount_1000: 100990, currency_code: 'USD' }],
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const DateTimeComponentSchema = Schema.Struct({
  day_of_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The day of month' }),
  ),
  day_of_week: Schema.optionalKey(
    Schema.Literals(['1', '2', '3', '4', '5', '6', '7']).annotate({
      description:
        'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
    }),
  ),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The hour' }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The minute' }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The month' }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The year' }),
  ),
}).annotate({
  description: 'Date/time by component',
  jsonSchemaExamples: [
    { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
  ],
})

export type DateTimeComponent = Schema.Schema.Type<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Epoch timestamp in seconds' }),
  ),
}).annotate({
  description: 'Date/time by Unix epoch',
  jsonSchemaExamples: [{ timestamp: 123456789 }],
})

export type DateTimeUnixEpoch = Schema.Schema.Type<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = Schema.Struct({
  component: Schema.optionalKey(DateTimeComponentSchema),
  unix_epoch: Schema.optionalKey(DateTimeUnixEpochSchema),
}).annotate({
  description:
    'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
  jsonSchemaExamples: [
    { component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 } },
  ],
})

export type DateTimeObject = Schema.Schema.Type<typeof DateTimeObjectSchema>

export const UserRoleSchema = Schema.Literals(['ROLE_ADMIN', 'ROLE_USER']).annotate({
  description: '',
})

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const DetailedUserResponseItemSchema = Schema.Struct({
  ROLES: Schema.optionalKey(UserRoleSchema),
  username: Schema.optionalKey(Schema.String),
}).annotate({ description: '', jsonSchemaExamples: [{ ROLES: 'ROLE_USER', username: 'username' }] })

export type DetailedUserResponseItem = Schema.Schema.Type<typeof DetailedUserResponseItemSchema>

export const DetailedUserResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    users: Schema.optionalKey(Schema.Array(DetailedUserResponseItemSchema)),
  })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [{ users: [{ ROLES: 'ROLE_USER', username: 'username' }] }],
})

export type DetailedUserResponse = Schema.Schema.Type<typeof DetailedUserResponseSchema>

export const DocumentByIdSchema = Schema.Struct({
  caption: Schema.String,
  filename: Schema.String,
  id: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { caption: '<Message Caption>', filename: '<Filename>', id: '<Media Id, from Media API>' },
  ],
})

export type DocumentById = Schema.Schema.Type<typeof DocumentByIdSchema>

export const DocumentByProviderSchema = Schema.Struct({
  caption: Schema.String,
  filename: Schema.String,
  link: Schema.String,
  provider: ProviderSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      caption: '<Message Caption>',
      filename: '<Filename>',
      link: '<Link to PDF, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
  ],
})

export type DocumentByProvider = Schema.Schema.Type<typeof DocumentByProviderSchema>

export const DocumentSchema = Schema.Union([DocumentByIdSchema, DocumentByProviderSchema]).annotate(
  { description: 'The media object containing a document' },
)

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const EnableTwoStepRequestBodySchema = Schema.Struct({ pin: Schema.String }).annotate({
  jsonSchemaExamples: [{ pin: 'your-6-digit-pin' }],
})

export type EnableTwoStepRequestBody = Schema.Schema.Type<typeof EnableTwoStepRequestBodySchema>

export const GetBusinessProfileResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ settings: Schema.optionalKey(BusinessSettingsSchema) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [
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

export type GetBusinessProfileResponse = Schema.Schema.Type<typeof GetBusinessProfileResponseSchema>

export const MediaProviderSchema = Schema.Struct({
  config: Schema.optionalKey(ConfigSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name for the provider' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of provider' })),
}).annotate({
  jsonSchemaExamples: [
    { config: { bearer: '<Bearer Auth Token>' }, name: '<Provider Name>', type: 'www' },
  ],
})

export type MediaProvider = Schema.Schema.Type<typeof MediaProviderSchema>

export const MediaProviderSettingsApplicationMediaSchema = Schema.Struct({
  providers: Schema.optionalKey(Schema.Array(MediaProviderSchema)),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type MediaProviderSettingsApplicationMedia = Schema.Schema.Type<
  typeof MediaProviderSettingsApplicationMediaSchema
>

export const MediaProviderSettingsApplicationSchema = Schema.Struct({
  media: Schema.optionalKey(MediaProviderSettingsApplicationMediaSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type MediaProviderSettingsApplication = Schema.Schema.Type<
  typeof MediaProviderSettingsApplicationSchema
>

export const MediaProviderSettingsSchema = Schema.Struct({
  application: Schema.optionalKey(MediaProviderSettingsApplicationSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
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
  ],
})

export type MediaProviderSettings = Schema.Schema.Type<typeof MediaProviderSettingsSchema>

export const GetMediaProvidersResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ settings: Schema.optionalKey(MediaProviderSettingsSchema) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [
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

export type GetMediaProvidersResponse = Schema.Schema.Type<typeof GetMediaProvidersResponseSchema>

export const ProfileAboutSchema = Schema.Struct({
  text: Schema.String.annotate({
    description:
      "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
  }),
}).annotate({ jsonSchemaExamples: [{ text: '<About Profile>' }] })

export type ProfileAbout = Schema.Schema.Type<typeof ProfileAboutSchema>

export const ProfileAboutSettingsProfileSchema = Schema.Struct({
  about: Schema.optionalKey(ProfileAboutSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ about: { text: 'your-profile-about-text' } }],
})

export type ProfileAboutSettingsProfile = Schema.Schema.Type<
  typeof ProfileAboutSettingsProfileSchema
>

export const ProfileAboutSettingsSchema = Schema.Struct({
  profile: Schema.optionalKey(ProfileAboutSettingsProfileSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ profile: { about: { text: 'your-profile-about-text' } } }],
})

export type ProfileAboutSettings = Schema.Schema.Type<typeof ProfileAboutSettingsSchema>

export const GetProfileAboutResponseSchema = Schema.Struct({
  settings: Schema.optionalKey(ProfileAboutSettingsSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ settings: { profile: { about: { text: 'your-profile-about-text' } } } }],
})

export type GetProfileAboutResponse = Schema.Schema.Type<typeof GetProfileAboutResponseSchema>

export const ProfilePhotoSettingsSchema = Schema.Struct({
  profile: Schema.optionalKey(
    Schema.Struct({
      photo: Schema.optionalKey(Schema.Struct({ link: Schema.optionalKey(Schema.String) })),
    }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ profile: { photo: { link: 'profile-photo-url' } } }],
})

export type ProfilePhotoSettings = Schema.Schema.Type<typeof ProfilePhotoSettingsSchema>

export const GetProfilePhotoResponseSchema = Schema.Struct({
  settings: Schema.optionalKey(ProfilePhotoSettingsSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ settings: { profile: { photo: { link: 'profile-photo-url' } } } }],
})

export type GetProfilePhotoResponse = Schema.Schema.Type<typeof GetProfilePhotoResponseSchema>

export const GroupSchema = Schema.Struct({
  creation_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'timestamp' }),
  ),
  id: Schema.optionalKey(Schema.String),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ creation_time: 123456789, id: 'your-group-id' }],
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupAdminRequestBodySchema = Schema.Struct({
  wa_ids: Schema.Array(Schema.String).annotate({
    description: 'The WhatsApp IDs of the people to be added or removed as group admins',
  }),
}).annotate({ jsonSchemaExamples: [{ wa_ids: ['<Recipient WA-ID, from Contacts API>'] }] })

export type GroupAdminRequestBody = Schema.Schema.Type<typeof GroupAdminRequestBodySchema>

export const GroupInfoSchema = Schema.Struct({
  admins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Group administrators\nLists IDs of the creator of the group and any administrators added',
    }),
  ),
  creation_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Group creation time' }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the creator of this group' }),
  ),
  participants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Participants of the group\nThis is an array of all the IDs of the participants in the group. Initially, this will be the creator of the group.',
    }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject of the group' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      admins: ['whatsapp-id-1', 'whatsapp-id-2'],
      creation_time: 123456789,
      creator: 'whatsapp-id-1',
      participants: ['whatsapp-id-3', 'whatsapp-id-4', 'whatsapp-id-5'],
      subject: 'your-group-subject',
    },
  ],
})

export type GroupInfo = Schema.Schema.Type<typeof GroupInfoSchema>

export const GroupInviteSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String),
}).annotate({ description: '', jsonSchemaExamples: [{ link: 'group-invite-link' }] })

export type GroupInvite = Schema.Schema.Type<typeof GroupInviteSchema>

export const GroupInviteResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ groups: Schema.optionalKey(Schema.Array(GroupInviteSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [{ groups: [{ link: 'group-invite-link' }] }],
})

export type GroupInviteResponse = Schema.Schema.Type<typeof GroupInviteResponseSchema>

export const GroupResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ groups: Schema.optionalKey(Schema.Array(GroupInfoSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [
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

export type GroupResponse = Schema.Schema.Type<typeof GroupResponseSchema>

export const GroupsResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ groups: Schema.optionalKey(Schema.Array(GroupSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [{ groups: [{ creation_time: 123456789, id: 'your-group-id' }] }],
})

export type GroupsResponse = Schema.Schema.Type<typeof GroupsResponseSchema>

export const LanguageSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
  }),
  policy: Schema.Literals(['fallback', 'deterministic']).annotate({
    description: 'The language policy the message should follow',
  }),
}).annotate({ jsonSchemaExamples: [{ code: 'en', policy: 'deterministic' }] })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LocalizableParamSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  date_time: Schema.optionalKey(DateTimeObjectSchema),
  default: Schema.String.annotate({ description: 'Default text if localization fails' }),
}).annotate({ jsonSchemaExamples: [{ default: '<param value>' }] })

export type LocalizableParam = Schema.Schema.Type<typeof LocalizableParamSchema>

export const HsmSchema = Schema.Struct({
  element_name: Schema.String.annotate({
    description: 'The element name that indicates which template to use within the namespace',
  }),
  language: LanguageSchema,
  localizable_params: Schema.Array(LocalizableParamSchema).annotate({
    description: 'This field is an array of values to apply to variables in the template',
  }),
  namespace: Schema.String.annotate({ description: 'The namespace that will be used' }),
}).annotate({
  description:
    'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
  jsonSchemaExamples: [
    {
      element_name: 'hello_world',
      language: { code: 'en', policy: 'deterministic' },
      localizable_params: [{ default: '1234' }],
      namespace: 'business_a_namespace',
    },
  ],
})

export type Hsm = Schema.Schema.Type<typeof HsmSchema>

export const ImageByIdSchema = Schema.Struct({
  caption: Schema.String,
  id: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }],
})

export type ImageById = Schema.Schema.Type<typeof ImageByIdSchema>

export const ImageByProviderSchema = Schema.Struct({
  caption: Schema.String,
  link: Schema.String,
  provider: ProviderSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      caption: '<Media Caption>',
      link: '<Link to Image, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
  ],
})

export type ImageByProvider = Schema.Schema.Type<typeof ImageByProviderSchema>

export const ImageSchema = Schema.Union([ImageByIdSchema, ImageByProviderSchema]).annotate({
  description: 'The media object containing an image',
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const LocationSchema = Schema.Struct({
  address: Schema.String.annotate({
    description: 'Address of the location. Only displayed if name is present.',
  }),
  latitude: Schema.String.annotate({ description: 'Latitude of the location' }),
  longitude: Schema.String.annotate({ description: 'Longitude of the location' }),
  name: Schema.String.annotate({ description: 'Name of the location' }),
}).annotate({
  jsonSchemaExamples: [
    {
      address: "<Location's Address>",
      latitude: '<Latitude>',
      longitude: '<Longitude>',
      name: '<Location Name>',
    },
  ],
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const LoginAdminRequestBodySchema = Schema.Struct({ new_password: Schema.String }).annotate({
  jsonSchemaExamples: [{ new_password: '<New Admin Password>' }],
})

export type LoginAdminRequestBody = Schema.Schema.Type<typeof LoginAdminRequestBodySchema>

export const MarkMessageAsReadRequestBodySchema = Schema.Struct({
  status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('read'))),
}).annotate({ jsonSchemaExamples: [{ status: 'read' }] })

export type MarkMessageAsReadRequestBody = Schema.Schema.Type<
  typeof MarkMessageAsReadRequestBodySchema
>

export const MessageSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
  description: '',
  jsonSchemaExamples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }],
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const MessageContextSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sender Whatsapp id of context-message' }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'GroupId of context message' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'message id' })),
  mentions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Whats app ids' }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      from: 'sender-wa-id-of-context-message',
      group_id: 'group-id-of-context-message',
      id: 'message-id-of-context-message',
      mentions: ['wa-id1', 'wa-id2'],
    },
  ],
})

export type MessageContext = Schema.Schema.Type<typeof MessageContextSchema>

export const MessageResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ messages: Schema.optionalKey(Schema.Array(MessageSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [{ messages: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] }],
})

export type MessageResponse = Schema.Schema.Type<typeof MessageResponseSchema>

export const MessageTypeSchema = Schema.Literals([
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
  .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
  .annotate({ description: 'type of the message' })

export type MessageType = Schema.Schema.Type<typeof MessageTypeSchema>

export const ProfilePhotoSettingsProfilePhotoSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String),
}).annotate({ description: '', jsonSchemaExamples: [{ link: 'profile-photo-url' }] })

export type ProfilePhotoSettingsProfilePhoto = Schema.Schema.Type<
  typeof ProfilePhotoSettingsProfilePhotoSchema
>

export const ProfilePhotoSettingsProfileSchema = Schema.Struct({
  photo: Schema.optionalKey(ProfilePhotoSettingsProfilePhotoSchema),
}).annotate({ description: '', jsonSchemaExamples: [{ photo: { link: 'profile-photo-url' } }] })

export type ProfilePhotoSettingsProfile = Schema.Schema.Type<
  typeof ProfilePhotoSettingsProfileSchema
>

export const RegisterAccountRequestBodySchema = Schema.Struct({ code: Schema.String }).annotate({
  jsonSchemaExamples: [{ code: 'your-registration-code-received-by-sms-or-voice-call' }],
})

export type RegisterAccountRequestBody = Schema.Schema.Type<typeof RegisterAccountRequestBodySchema>

export const RemoveGroupParticipantRequestBodySchema = Schema.Struct({
  wa_ids: Schema.Array(Schema.String).annotate({ description: '' }),
}).annotate({ jsonSchemaExamples: [{ wa_ids: ['{{Recipient-WA-ID}}'] }] })

export type RemoveGroupParticipantRequestBody = Schema.Schema.Type<
  typeof RemoveGroupParticipantRequestBodySchema
>

export const RequestCodeAccountSchema = Schema.Struct({
  vname: Schema.optionalKey(Schema.String),
}).annotate({ description: '', jsonSchemaExamples: [{ vname: 'decoded-vname-from-cert' }] })

export type RequestCodeAccount = Schema.Schema.Type<typeof RequestCodeAccountSchema>

export const RequestCodeRequestBodySchema = Schema.Struct({
  cc: Schema.String.annotate({
    description: 'Numerical country code for the phone number you are registering',
  }),
  cert: Schema.String.annotate({ description: 'Base64-encoded Verified Name certificate' }),
  method: Schema.Literals(['sms', 'voice']).annotate({
    description: 'Method of receiving your registration code',
  }),
  phone_number: Schema.String.annotate({
    description: 'Phone number you are registering, without the country code or plus symbol (+)',
  }),
  pin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      cc: '<Country Code>',
      cert: '<Valid Cert from Business Manager>',
      method: '< sms | voice >',
      phone_number: '<Phone Number>',
      pin: '<Two-Step Verification PIN',
    },
  ],
})

export type RequestCodeRequestBody = Schema.Schema.Type<typeof RequestCodeRequestBodySchema>

export const RequestCodeResponseSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Array(RequestCodeAccountSchema)),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ account: [{ vname: 'decoded-vname-from-cert' }] }],
})

export type RequestCodeResponse = Schema.Schema.Type<typeof RequestCodeResponseSchema>

export const RestoreSettingsRequestBodySchema = Schema.Struct({
  data: Schema.String.annotate({
    description: 'The data that was returned by the /v1/settings/backup API call',
  }),
  password: Schema.String.annotate({
    description:
      'The password you used in the /v1/settings/backup API call to encrypt the backup data',
  }),
}).annotate({
  jsonSchemaExamples: [
    { data: '<Data to Restore, from Backup API>', password: '<Password for Backup>' },
  ],
})

export type RestoreSettingsRequestBody = Schema.Schema.Type<typeof RestoreSettingsRequestBodySchema>

export const TextSchema = Schema.Struct({ body: Schema.String }).annotate({
  jsonSchemaExamples: [{ body: '<Message Text>' }],
})

export type Text = Schema.Schema.Type<typeof TextSchema>

export const VideoByIdSchema = Schema.Struct({
  caption: Schema.String,
  id: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }],
})

export type VideoById = Schema.Schema.Type<typeof VideoByIdSchema>

export const VideoByProviderSchema = Schema.Struct({
  caption: Schema.String,
  link: Schema.String,
  provider: ProviderSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      caption: '<Message Caption>',
      link: '<Link to Video, https>',
      provider: { name: '<Provider Name from Media Provider API, optional' },
    },
  ],
})

export type VideoByProvider = Schema.Schema.Type<typeof VideoByProviderSchema>

export const VideoSchema = Schema.Union([VideoByIdSchema, VideoByProviderSchema]).annotate({
  description: 'The media object containing a video',
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const SendMessageRequestBodySchema = Schema.Struct({
  audio: Schema.optionalKey(AudioSchema),
  contacts: Schema.optionalKey(Schema.Array(ContactSchema).annotate({ description: '' })),
  document: Schema.optionalKey(DocumentSchema),
  hsm: Schema.optionalKey(HsmSchema),
  image: Schema.optionalKey(ImageSchema),
  location: Schema.optionalKey(LocationSchema),
  preview_url: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://. For more information, see the Sending URLs in Text Messages section.',
    }),
  ),
  recipient_type: Schema.Literals(['individual', 'group'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('individual')))
    .annotate({
      description:
        'Determines whether the recipient is an individual or a group\nSpecifying recipient_type in the request is optional when the value is individual.\nHowever, recipient_type is required when using group. If sending a text message to a group, see the Sending Group Messages documentation.',
    }),
  text: Schema.optionalKey(TextSchema),
  to: Schema.String.annotate({
    description:
      'When recipient_type is individual, this field is the WhatsApp ID (phone number) returned from contacts endpoint. When recipient_type is group, this field is the WhatsApp group ID.',
  }),
  ttl: Schema.optionalKey(Schema.Struct({})),
  type: Schema.optionalKey(MessageTypeSchema),
  video: Schema.optionalKey(VideoSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      preview_url: true,
      recipient_type: 'individual',
      text: { body: 'your-text-message-content' },
      to: '{whatsapp-id}',
      type: 'text',
    },
  ],
})

export type SendMessageRequestBody = Schema.Schema.Type<typeof SendMessageRequestBodySchema>

export const SetShardsRequestBodySchema = Schema.Struct({
  cc: Schema.String,
  phone_number: Schema.String,
  pin: Schema.String,
  shards: Schema.Literals(['1', '2', '4', '8', '16', '32']),
}).annotate({
  jsonSchemaExamples: [
    { cc: '<Country Code>', phone_number: '<Phone Number>', pin: '<Two-Step PIN>', shards: 32 },
  ],
})

export type SetShardsRequestBody = Schema.Schema.Type<typeof SetShardsRequestBodySchema>

export const UpdateGroupInfoRequestBodySchema = Schema.Struct({ subject: Schema.String }).annotate({
  jsonSchemaExamples: [{ subject: '<New Group Subject>' }],
})

export type UpdateGroupInfoRequestBody = Schema.Schema.Type<typeof UpdateGroupInfoRequestBodySchema>

export const UpdateUserRequestBodySchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'password' }),
}).annotate({ jsonSchemaExamples: [{ password: 'New Password' }] })

export type UpdateUserRequestBody = Schema.Schema.Type<typeof UpdateUserRequestBodySchema>

export const UploadMediaSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
  description: '',
  jsonSchemaExamples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
})

export type UploadMedia = Schema.Schema.Type<typeof UploadMediaSchema>

export const UploadMediaResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ media: Schema.optionalKey(Schema.Array(UploadMediaSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [{ media: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] }],
})

export type UploadMediaResponse = Schema.Schema.Type<typeof UploadMediaResponseSchema>

export const UserLoginResponseItemSchema = Schema.Struct({
  expires_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Token expiration timestamp. By default, this is 7 days.' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication token to be used for all other WhatsApp Business API calls. The token must be sent in the authorization header in the format:\nAuthorization: Bearer <authentication-token>',
    }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      expires_after: '2018-03-01 15:29:26+00:00',
      token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
    },
  ],
})

export type UserLoginResponseItem = Schema.Schema.Type<typeof UserLoginResponseItemSchema>

export const UserLoginResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserLoginResponseItemSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description: '',
  jsonSchemaExamples: [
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

export type UserLoginResponse = Schema.Schema.Type<typeof UserLoginResponseSchema>

export const UserResponseItemSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
}).annotate({ description: '', jsonSchemaExamples: [{ username: 'username' }] })

export type UserResponseItem = Schema.Schema.Type<typeof UserResponseItemSchema>

export const UserResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserResponseItemSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '', jsonSchemaExamples: [{ users: [{ username: 'username' }] }] })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const WebhookAudioSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Only present if specified.' }),
  ),
  file: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute filename and location on media volume. This parameter is deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Filename on the sender's device. This will only be present in audio and document media messages.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the media. Can be used to delete the media if stored locally on the client.',
    }),
  ),
  link: Schema.optionalKey(Schema.String),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'Mime type of media' })),
  sha256: Schema.optionalKey(Schema.String.annotate({ description: 'Checksum' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      file: 'absolute-filepath-on-coreapp',
      id: 'media-id',
      link: 'link-to-audio-file',
      mime_type: 'media-mime-type',
      sha256: 'checksum',
    },
  ],
})

export type WebhookAudio = Schema.Schema.Type<typeof WebhookAudioSchema>

export const WebhookContactProfileSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional. As of v2.21.4, contains the sender's profile name.",
    }),
  ),
}).annotate({ description: '', jsonSchemaExamples: [{ name: 'sender-profile-name' }] })

export type WebhookContactProfile = Schema.Schema.Type<typeof WebhookContactProfileSchema>

export const WebhookContactSchema = Schema.Struct({
  profile: Schema.optionalKey(WebhookContactProfileSchema),
  wa_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The WhatsApp ID of the contact' }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [{ profile: { name: 'Kerry Fisher' }, wa_id: '16315551234' }],
})

export type WebhookContact = Schema.Schema.Type<typeof WebhookContactSchema>

export const WebhookDocumentSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Only present if specified.' }),
  ),
  file: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute filename and location on media volume. This parameter is deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Filename on the sender's device. This will only be present in audio and document media messages.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the media. Can be used to delete the media if stored locally on the client.',
    }),
  ),
  link: Schema.optionalKey(Schema.String),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'Mime type of media' })),
  sha256: Schema.optionalKey(Schema.String.annotate({ description: 'Checksum' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      caption: '80skaraokesonglistartist',
      file: '/usr/local/wamedia/shared/fc233119-733f-49c-bcbd-b2f68f798e33',
      id: 'fc233119-733f-49c-bcbd-b2f68f798e33',
      mime_type: 'application/pdf',
      sha256: '3b11fa6ef2bde1dd14726e09d3edaf782120919d06f6484f32d5d5caa4b8e',
    },
  ],
})

export type WebhookDocument = Schema.Schema.Type<typeof WebhookDocumentSchema>

export const WebhookImageSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Only present if specified.' }),
  ),
  file: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute filename and location on media volume. This parameter is deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the media. Can be used to delete the media if stored locally on the client.',
    }),
  ),
  link: Schema.optionalKey(Schema.String),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'Mime type of media' })),
  sha256: Schema.optionalKey(Schema.String.annotate({ description: 'Checksum' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      caption: 'Check out my new phone!',
      file: '/usr/local/wamedia/shared/b1cf38-8734-4ad3-b4a1-ef0c10d0d683',
      id: 'b1c68f38-8734-4ad3-b4a1-ef0c10d683',
      mime_type: 'image/jpeg',
      sha256: '29ed500fa64eb55fc19dc4124acb300e5dcc54a0f822a301ae99944db',
    },
  ],
})

export type WebhookImage = Schema.Schema.Type<typeof WebhookImageSchema>

export const WebhookLocationSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'Address of the location' })),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude of location being sent' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude of location being sent' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the location' })),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the website where the user downloaded the location information',
    }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      address: 'Main Street Beach, Santa Cruz, CA',
      latitude: 38.9806263495,
      longitude: -131.9428612257,
      name: 'Main Street Beach',
      url: 'https://foursquare.com/v/4d7031d35b5df7744',
    },
  ],
})

export type WebhookLocation = Schema.Schema.Type<typeof WebhookLocationSchema>

export const WebhookSystemSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '' }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      body: '+1 (650) 387-5246 added +1 (650) 644-8470',
      group_id: '16315558032-1530825318',
      operator: '16503875246',
      type: 'group_user_joined',
      users: ['16506448470'],
    },
  ],
})

export type WebhookSystem = Schema.Schema.Type<typeof WebhookSystemSchema>

export const WebhookTextSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'Message text' })),
}).annotate({ description: '', jsonSchemaExamples: [{ body: 'text-message-content' }] })

export type WebhookText = Schema.Schema.Type<typeof WebhookTextSchema>

export const WebhookVideoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Only present if specified.' }),
  ),
  file: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute filename and location on media volume. This parameter is deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the media. Can be used to delete the media if stored locally on the client.',
    }),
  ),
  link: Schema.optionalKey(Schema.String),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'Mime type of media' })),
  sha256: Schema.optionalKey(Schema.String.annotate({ description: 'Checksum' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      file: 'absolute-filepath-on-coreapp',
      id: 'media-id',
      link: 'link-to-video-file',
      mime_type: 'media-mime-type',
      sha256: 'checksum',
    },
  ],
})

export type WebhookVideo = Schema.Schema.Type<typeof WebhookVideoSchema>

export const WebhookVoiceSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Only present if specified.' }),
  ),
  file: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute filename and location on media volume. This parameter is deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the media. Can be used to delete the media if stored locally on the client.',
    }),
  ),
  link: Schema.optionalKey(Schema.String),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'Mime type of media' })),
  sha256: Schema.optionalKey(Schema.String.annotate({ description: 'Checksum' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      file: '/usr/local/wamedia/shared/463e/b7ec/ff4e4d9bb1101879cbd411b2',
      id: '463eb7ec-ff4e-4d9b-b110-1879cbd411b2',
      mime_type: 'audio/ogg; codecs=opus',
      sha256: 'fa9e1807d936b7cebe63654ea3a7912b1fa9479220258d823590521ef53b0710',
    },
  ],
})

export type WebhookVoice = Schema.Schema.Type<typeof WebhookVoiceSchema>

export const WebhookMessageSchema = Schema.Struct({
  audio: Schema.optionalKey(WebhookAudioSchema),
  contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
  context: Schema.optionalKey(MessageContextSchema),
  document: Schema.optionalKey(WebhookDocumentSchema),
  errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
  from: Schema.optionalKey(Schema.String.annotate({ description: 'WhatsApp ID of the sender' })),
  group_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. WhatsApp group ID' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Message ID' })),
  image: Schema.optionalKey(WebhookImageSchema),
  location: Schema.optionalKey(WebhookLocationSchema),
  system: Schema.optionalKey(WebhookSystemSchema),
  text: Schema.optionalKey(WebhookTextSchema),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message received timestamp' }),
  ),
  type: Schema.optionalKey(MessageTypeSchema),
  video: Schema.optionalKey(WebhookVideoSchema),
  voice: Schema.optionalKey(WebhookVoiceSchema),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      from: '16315551234',
      id: 'ABGGFlA5FpafAgo6tHcNmNjXmuSf',
      text: { body: 'Hello this is an answer' },
      timestamp: '1518694235',
      type: 'text',
    },
  ],
})

export type WebhookMessage = Schema.Schema.Type<typeof WebhookMessageSchema>

export const WebhookStatusSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Message ID' })),
  recipient_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'WhatsApp ID of recipient' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['sent', 'delivered', 'read', 'failed', 'deleted']).annotate({
      description: 'Status of message',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of the status message' }),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type WebhookStatus = Schema.Schema.Type<typeof WebhookStatusSchema>

export const WebhookEventSchema = Schema.Struct({
  contacts: Schema.optionalKey(Schema.Array(WebhookContactSchema)),
  errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
  messages: Schema.optionalKey(Schema.Array(WebhookMessageSchema)),
  statuses: Schema.optionalKey(Schema.Array(WebhookStatusSchema)),
}).annotate({
  description: '',
  jsonSchemaExamples: [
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

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'token', scheme: 'bearer', type: 'http' }
export const HttpBasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const postAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestCodeRequestBodySchema),
  response: Schema.toStandardSchemaV1(RequestCodeResponseSchema),
})

export const postAccountShardsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetShardsRequestBodySchema),
})

export const postAccountVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterAccountRequestBodySchema),
})

export const postCertificatesExternalHandler = defineHandler({})

export const getCertificatesExternalCaHandler = defineHandler({})

export const getCertificatesWebhooksCaHandler = defineHandler({})

export const postCertificatesWebhooksCaHandler = defineHandler({})

export const deleteCertificatesWebhooksCaHandler = defineHandler({})

export const postContactsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckContactRequestBodySchema),
  response: Schema.toStandardSchemaV1(CheckContactResponseSchema),
})

export const getGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GroupsResponseSchema),
})

export const postGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateGroupRequestBodySchema),
  response: Schema.toStandardSchemaV1(GroupsResponseSchema),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupResponseSchema),
})

export const putGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateGroupInfoRequestBodySchema),
})

export const deleteGroupsGroupIdAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupAdminRequestBodySchema),
})

export const patchGroupsGroupIdAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupAdminRequestBodySchema),
})

export const getGroupsGroupIdIconHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
})

export const postGroupsGroupIdIconHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  form: Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) })),
})

export const deleteGroupsGroupIdIconHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  form: Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) })),
})

export const getGroupsGroupIdInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupInviteResponseSchema),
})

export const deleteGroupsGroupIdInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
})

export const postGroupsGroupIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
})

export const deleteGroupsGroupIdParticipantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(RemoveGroupParticipantRequestBodySchema),
})

export const getHealthHandler = defineHandler({})

export const postMediaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UploadMediaResponseSchema),
})

export const getMediaMediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String })),
})

export const deleteMediaMediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String })),
})

export const postMessagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendMessageRequestBodySchema),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const putMessagesMessageIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ MessageID: Schema.String })),
  json: Schema.toStandardSchemaV1(MarkMessageAsReadRequestBodySchema),
})

export const getMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postSettingsAccountTwoStepHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnableTwoStepRequestBodySchema),
})

export const deleteSettingsAccountTwoStepHandler = defineHandler({})

export const getSettingsApplicationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApplicationSettingsSchema),
})

export const deleteSettingsApplicationHandler = defineHandler({})

export const patchSettingsApplicationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApplicationSettingsSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getSettingsApplicationMediaProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetMediaProvidersResponseSchema),
})

export const postSettingsApplicationMediaProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(MediaProviderSchema).annotate({ description: '' })),
})

export const deleteSettingsApplicationMediaProvidersProviderNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ProviderName: Schema.String })),
})

export const postSettingsBackupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BackupSettingsRequestBodySchema),
  response: Schema.toStandardSchemaV1(BackupSettingsResponseSchema),
})

export const getSettingsBusinessProfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetBusinessProfileResponseSchema),
})

export const postSettingsBusinessProfileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BusinessProfileSchema),
})

export const getSettingsProfileAboutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetProfileAboutResponseSchema),
})

export const patchSettingsProfileAboutHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProfileAboutSchema),
})

export const getSettingsProfilePhotoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetProfilePhotoResponseSchema),
})

export const postSettingsProfilePhotoHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) })),
})

export const deleteSettingsProfilePhotoHandler = defineHandler({})

export const postSettingsRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RestoreSettingsRequestBodySchema),
})

export const getStatsAppHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getStatsDbHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getSupportHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUserRequestBodySchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const postUsersLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginAdminRequestBodySchema),
  response: Schema.toStandardSchemaV1(UserLoginResponseSchema),
})

export const postUsersLogoutHandler = defineHandler({})

export const getUsersUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String })),
  response: Schema.toStandardSchemaV1(DetailedUserResponseSchema),
})

export const putUsersUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateUserRequestBodySchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const deleteUsersUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String })),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})
