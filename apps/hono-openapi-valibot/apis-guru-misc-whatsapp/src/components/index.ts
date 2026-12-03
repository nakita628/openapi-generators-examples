import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.pipe(v.string(), v.description('City name')),
      country: v.pipe(v.string(), v.description('Full country name')),
      country_code: v.pipe(v.string(), v.description('Two-letter country abbreviation')),
      state: v.pipe(v.string(), v.description('State abbreviation')),
      street: v.pipe(v.string(), v.description('Street number and name')),
      type: v.pipe(v.string(), v.description('Standard Values: HOME, WORK')),
      zip: v.pipe(v.string(), v.description('ZIP code')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const MediaSchema = v.pipe(
  v.pipe(
    v.object({
      auto_download: v.pipe(
        v.array(v.picklist(['audio', 'document', 'voice', 'video', 'image.'])),
        v.description('An array specifying which types of media to automatically download.'),
      ),
    }),
    v.metadata({ examples: [{ auto_download: ['image', 'document', 'audio'] }] }),
  ),
  v.metadata({ ref: 'Media' }),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const WebhooksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        max_concurrent_requests: v.pipe(
          v.union([v.literal('6'), v.literal('12'), v.literal('18'), v.literal('24')]),
          v.description(
            'Configures the maximum number of inflight callback requests that are sent out. Can be set to 6 (default), 12, 18, or 24.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Inbound and outbound notifications are routed to this URL. A HTTPS-based endpoint is required; HTTP will not work.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ max_concurrent_requests: 12, url: '<Webhook URL, https>' }] }),
  ),
  v.metadata({ ref: 'Webhooks' }),
)

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const ApplicationSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      callback_backoff_delay_ms: v.pipe(
        v.optional(v.string(), '3000'),
        v.description(
          'Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.',
        ),
      ),
      callback_persist: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.',
        ),
      ),
      heartbeat_interval: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 5),
        v.description(
          'Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds',
        ),
      ),
      max_callback_backoff_delay_ms: v.pipe(
        v.optional(v.string(), '900000'),
        v.description('Maximum delay for a failed callback in milliseconds'),
      ),
      media: v.optional(MediaSchema),
      on_call_pager: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.',
          ),
        ),
      ),
      pass_through: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
        ),
      ),
      sent_status: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.',
        ),
      ),
      unhealthy_interval: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 30),
        v.description(
          'Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.',
        ),
      ),
      webhooks: v.optional(WebhooksSchema),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Application-Settings' }),
)

export type ApplicationSettings = v.InferOutput<typeof ApplicationSettingsSchema>

export const AudioByIdSchema = v.pipe(
  v.pipe(
    v.object({ id: v.string() }),
    v.metadata({ examples: [{ id: '<Media Id, from Media API>' }] }),
  ),
  v.metadata({ ref: 'AudioById' }),
)

export type AudioById = v.InferOutput<typeof AudioByIdSchema>

export const ProviderSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string() }),
    v.metadata({ examples: [{ name: '<Provider Name from Media Provider API, optional' }] }),
  ),
  v.metadata({ ref: 'Provider' }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const AudioByProviderSchema = v.pipe(
  v.pipe(
    v.object({ link: v.string(), provider: ProviderSchema }),
    v.metadata({
      examples: [
        {
          link: '<Link to Audio, https>',
          provider: { name: '<Provider Name from Media Provider API, optional' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'AudioByProvider' }),
)

export type AudioByProvider = v.InferOutput<typeof AudioByProviderSchema>

export const AudioSchema = v.pipe(
  v.pipe(
    v.union([AudioByIdSchema, AudioByProviderSchema]),
    v.description('The media object containing audio'),
  ),
  v.metadata({ ref: 'Audio' }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const BackupSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(
          v.string(),
          v.description('The data that has been backed up, encrypted for security.'),
        ),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ data: 'encrypted-backup-data' }] }),
  ),
  v.metadata({ ref: 'Backup-Settings' }),
)

export type BackupSettings = v.InferOutput<typeof BackupSettingsSchema>

export const BackupSettingsRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      password: v.pipe(v.string(), v.description('Used to encrypt backup data for security')),
    }),
    v.metadata({ examples: [{ password: '<Password for Backup>' }] }),
  ),
  v.metadata({ ref: 'Backup-Settings-Request-Body' }),
)

export type BackupSettingsRequestBody = v.InferOutput<typeof BackupSettingsRequestBodySchema>

export const BackupSettingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ settings: BackupSettingsSchema })),
    v.description(
      'Save the data value as that will be used along with your password to restore the information.',
    ),
    v.metadata({ examples: [{ settings: { data: 'encrypted-backup-data' } }] }),
  ),
  v.metadata({ ref: 'Backup-Settings-Response' }),
)

export type BackupSettingsResponse = v.InferOutput<typeof BackupSettingsResponseSchema>

export const BasicSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ password: v.string(), username: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ password: 'your-password', username: 'your-username' }] }),
  ),
  v.metadata({ ref: 'Basic' }),
)

export type Basic = v.InferOutput<typeof BasicSchema>

export const BusinessProfileSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('Address of the business\nMaximum of 256 characters'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the business\nMaximum of 256 characters'),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address to contact the business\nMaximum of 128 characters'),
      ),
      vertical: v.pipe(
        v.string(),
        v.description('Industry of the business\nMaximum of 128 characters'),
      ),
      websites: v.pipe(
        v.array(v.string()),
        v.description(
          'URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          address: '<Business Profile Address>',
          description: '<Business Profile Description>',
          email: '<Business Profile Email>',
          vertical: '<Business Profile Vertical>',
          websites: ['https://www.whatsapp.com', 'https://www.facebook.com'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Business-Profile' }),
)

export type BusinessProfile = v.InferOutput<typeof BusinessProfileSchema>

export const BusinessSettingsBusinessSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ profile: BusinessProfileSchema })),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Business-Settings-Business' }),
)

export type BusinessSettingsBusiness = v.InferOutput<typeof BusinessSettingsBusinessSchema>

export const BusinessSettingsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ business: BusinessSettingsBusinessSchema })),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Business-Settings' }),
)

export type BusinessSettings = v.InferOutput<typeof BusinessSettingsSchema>

export const CheckContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        input: v.pipe(
          v.string(),
          v.description('The value you sent in the contacts field of the JSON request.'),
        ),
        status: v.pipe(
          v.picklist(['processing', 'valid', 'invalid']),
          v.description('Status of the user.'),
        ),
        wa_id: v.pipe(
          v.string(),
          v.description(
            'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
          ),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [{ input: '+1 (516) 283-7151', status: 'valid', wa_id: '15162837151' }],
    }),
  ),
  v.metadata({ ref: 'Check-Contact' }),
)

export type CheckContact = v.InferOutput<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      blocking: v.pipe(
        v.optional(v.picklist(['no_wait', 'wait']), 'no_wait'),
        v.description(
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
        ),
      ),
      contacts: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
        ),
      ),
    }),
    v.metadata({ examples: [{ blocking: 'wait', contacts: ['{{Recipient-WA-ID}}'] }] }),
  ),
  v.metadata({ ref: 'Check-Contact-Request-Body' }),
)

export type CheckContactRequestBody = v.InferOutput<typeof CheckContactRequestBodySchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'See the https://developers.facebook.com/docs/whatsapp/api/errors for more information.',
          ),
        ),
        details: v.pipe(v.string(), v.description('error detail')),
        href: v.pipe(v.string(), v.description('location for error detail')),
        title: v.pipe(v.string(), v.description('error title')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        api_status: v.picklist(['deprecated', 'experimental', 'stable']),
        version: v.string(),
      }),
    ),
    v.description('Contains generic information such as WhatsApp Business API Client version.'),
    v.metadata({
      examples: [{ api_status: 'stable', version: 'whatsapp-business-api-client-version' }],
    }),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const ResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(ErrorSchema),
          v.description(
            'Only returned with a failed request. Contains an array of error objects that are present when there is an error. ',
          ),
        ),
        meta: MetaSchema,
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          errors: [
            { code: 1234, details: 'optional-detailed-error-message', title: 'error-code-title' },
          ],
          meta: { api_status: 'deprecated', version: 'whatsapp-business-api-client-version' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const CheckContactResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ contacts: v.array(CheckContactSchema) }))]),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Check-Contact-Response' }),
)

export type CheckContactResponse = v.InferOutput<typeof CheckContactResponseSchema>

export const GatewayStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['connected', 'connecting', 'disconnected', 'uninitialized', 'unregistered']),
    v.description(''),
  ),
  v.metadata({ ref: 'Gateway-Status' }),
)

export type GatewayStatus = v.InferOutput<typeof GatewayStatusSchema>

export const GatewayNodeStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gateway_status: v.string(),
        role: v.picklist(['primary_master', 'secondary_master', 'coreapp']),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ gateway_status: 'connected', role: 'coreapp' }] }),
  ),
  v.metadata({ ref: 'Gateway-Node-Status' }),
)

export type GatewayNodeStatus = v.InferOutput<typeof GatewayNodeStatusSchema>

export const CheckHealthResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        health: v.union([GatewayStatusSchema, v.record(v.string(), GatewayNodeStatusSchema)]),
      }),
    ),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Check-Health-Response' }),
)

export type CheckHealthResponse = v.InferOutput<typeof CheckHealthResponseSchema>

export const ConfigBearerSchema = v.pipe(
  v.pipe(
    v.object({ bearer: v.string() }),
    v.metadata({ examples: [{ bearer: '<Bearer Auth Token>' }] }),
  ),
  v.metadata({ ref: 'Config-Bearer' }),
)

export type ConfigBearer = v.InferOutput<typeof ConfigBearerSchema>

export const ConfigBasicSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ basic: BasicSchema })),
    v.metadata({ examples: [{ basic: { password: 'your-password', username: 'your-username' } }] }),
  ),
  v.metadata({ ref: 'Config-Basic' }),
)

export type ConfigBasic = v.InferOutput<typeof ConfigBasicSchema>

export const ConfigSchema = v.pipe(
  v.union([ConfigBearerSchema, ConfigBasicSchema]),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.object({ email: v.string(), type: v.string() }),
    v.metadata({ examples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }] }),
  ),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.object({
      first_name: v.optional(v.pipe(v.string(), v.description('First name'))),
      formatted_name: v.pipe(v.string(), v.description('Full name as it normally appears')),
      last_name: v.optional(v.pipe(v.string(), v.description('Last name'))),
      prefix: v.optional(v.pipe(v.string(), v.description('Name preffix'))),
      suffix: v.optional(v.pipe(v.string(), v.description('Name suffix'))),
    }),
    v.description('Full contact name'),
    v.metadata({
      examples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
    }),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const OrgSchema = v.pipe(
  v.pipe(
    v.object({
      company: v.pipe(v.string(), v.description("Name of the contact's company")),
      department: v.optional(v.pipe(v.string(), v.description("Name of the contact's department"))),
      title: v.optional(v.pipe(v.string(), v.description("Contact's business title"))),
    }),
    v.description('Contact organization information'),
    v.metadata({ examples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }] }),
  ),
  v.metadata({ ref: 'Org' }),
)

export type Org = v.InferOutput<typeof OrgSchema>

export const PhoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phone: v.string(),
        type: v.pipe(v.string(), v.description('Standard Values: CELL, MAIN, IPHONE, HOME, WORK')),
        wa_id: v.pipe(v.string(), v.description('WhatsApp ID')),
      }),
    ),
    v.metadata({ examples: [{ phone: '+1 (650) 555-1234', type: 'WORK', wa_id: '16505551234' }] }),
  ),
  v.metadata({ ref: 'Phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const UrlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(v.string(), v.description('Standard Values: HOME, WORK')),
        url: v.pipe(v.string(), v.description('URL')),
      }),
    ),
    v.description('Standard Values: HOME, WORK'),
    v.metadata({ examples: [{ type: 'WORK', url: 'https://www.facebook.com' }] }),
  ),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addresses: v.pipe(v.array(AddressSchema), v.description('Full contact address(es)')),
        birthday: v.pipe(v.string(), v.description('YYYY-MM-DD formatted string')),
        emails: v.pipe(v.array(EmailSchema), v.description('Contact email address(es)')),
        ims: v.pipe(v.array(v.string()), v.description('')),
        name: NameSchema,
        org: OrgSchema,
        phones: v.pipe(v.array(PhoneSchema), v.description('Contact phone number(s)')),
        urls: v.pipe(v.array(UrlSchema), v.description('Contact URL(s)')),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const CreateGroupRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ subject: v.string() }),
    v.metadata({ examples: [{ subject: '<Group Subject>' }] }),
  ),
  v.metadata({ ref: 'Create-Group-Request-Body' }),
)

export type CreateGroupRequestBody = v.InferOutput<typeof CreateGroupRequestBodySchema>

export const CreateUserRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      password: v.pipe(v.string(), v.description('username')),
      username: v.pipe(v.string(), v.description('password')),
    }),
    v.metadata({ examples: [{ password: 'password', username: 'username' }] }),
  ),
  v.metadata({ ref: 'Create-User-Request-Body' }),
)

export type CreateUserRequestBody = v.InferOutput<typeof CreateUserRequestBodySchema>

export const CurrencySchema = v.pipe(
  v.pipe(
    v.object({
      amount_1000: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      currency_code: v.string(),
    }),
    v.description(''),
    v.metadata({ examples: [{ amount_1000: 100990, currency_code: 'USD' }] }),
  ),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const DateTimeComponentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day_of_month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The day of month'),
        ),
        day_of_week: v.pipe(
          v.union([
            v.literal('1'),
            v.literal('2'),
            v.literal('3'),
            v.literal('4'),
            v.literal('5'),
            v.literal('6'),
            v.literal('7'),
          ]),
          v.description(
            'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
          ),
        ),
        hour: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The hour'),
        ),
        minute: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The minute'),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The month'),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The year'),
        ),
      }),
    ),
    v.description('Date/time by component'),
    v.metadata({
      examples: [{ day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 }],
    }),
  ),
  v.metadata({ ref: 'Date-Time-Component' }),
)

export type DateTimeComponent = v.InferOutput<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        timestamp: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Epoch timestamp in seconds'),
        ),
      }),
    ),
    v.description('Date/time by Unix epoch'),
    v.metadata({ examples: [{ timestamp: 123456789 }] }),
  ),
  v.metadata({ ref: 'Date-Time-Unix-Epoch' }),
)

export type DateTimeUnixEpoch = v.InferOutput<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ component: DateTimeComponentSchema, unix_epoch: DateTimeUnixEpochSchema }),
    ),
    v.description(
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
    ),
    v.metadata({
      examples: [
        {
          component: {
            day_of_month: 25,
            day_of_week: 5,
            hour: 15,
            minute: 33,
            month: 2,
            year: 1977,
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Date-Time-Object' }),
)

export type DateTimeObject = v.InferOutput<typeof DateTimeObjectSchema>

export const UserRoleSchema = v.pipe(
  v.pipe(v.picklist(['ROLE_ADMIN', 'ROLE_USER']), v.description('')),
  v.metadata({ ref: 'User-Role' }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const DetailedUserResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ROLES: UserRoleSchema, username: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ ROLES: 'ROLE_USER', username: 'username' }] }),
  ),
  v.metadata({ ref: 'Detailed-User-Response-Item' }),
)

export type DetailedUserResponseItem = v.InferOutput<typeof DetailedUserResponseItemSchema>

export const DetailedUserResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      ResponseSchema,
      v.partial(v.object({ users: v.array(DetailedUserResponseItemSchema) })),
    ]),
    v.description(''),
    v.metadata({ examples: [{ users: [{ ROLES: 'ROLE_USER', username: 'username' }] }] }),
  ),
  v.metadata({ ref: 'Detailed-User-Response' }),
)

export type DetailedUserResponse = v.InferOutput<typeof DetailedUserResponseSchema>

export const DocumentByIdSchema = v.pipe(
  v.pipe(
    v.object({ caption: v.string(), filename: v.string(), id: v.string() }),
    v.metadata({
      examples: [
        { caption: '<Message Caption>', filename: '<Filename>', id: '<Media Id, from Media API>' },
      ],
    }),
  ),
  v.metadata({ ref: 'DocumentById' }),
)

export type DocumentById = v.InferOutput<typeof DocumentByIdSchema>

export const DocumentByProviderSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.string(),
      filename: v.string(),
      link: v.string(),
      provider: ProviderSchema,
    }),
    v.metadata({
      examples: [
        {
          caption: '<Message Caption>',
          filename: '<Filename>',
          link: '<Link to PDF, https>',
          provider: { name: '<Provider Name from Media Provider API, optional' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DocumentByProvider' }),
)

export type DocumentByProvider = v.InferOutput<typeof DocumentByProviderSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.union([DocumentByIdSchema, DocumentByProviderSchema]),
    v.description('The media object containing a document'),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const EnableTwoStepRequestBodySchema = v.pipe(
  v.pipe(v.object({ pin: v.string() }), v.metadata({ examples: [{ pin: 'your-6-digit-pin' }] })),
  v.metadata({ ref: 'Enable-Two-Step-Request-Body' }),
)

export type EnableTwoStepRequestBody = v.InferOutput<typeof EnableTwoStepRequestBodySchema>

export const GetBusinessProfileResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ settings: BusinessSettingsSchema }))]),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Get-Business-Profile-Response' }),
)

export type GetBusinessProfileResponse = v.InferOutput<typeof GetBusinessProfileResponseSchema>

export const MediaProviderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: ConfigSchema,
        name: v.pipe(v.string(), v.description('The name for the provider')),
        type: v.pipe(v.string(), v.description('The type of provider')),
      }),
    ),
    v.metadata({
      examples: [
        { config: { bearer: '<Bearer Auth Token>' }, name: '<Provider Name>', type: 'www' },
      ],
    }),
  ),
  v.metadata({ ref: 'Media-Provider' }),
)

export type MediaProvider = v.InferOutput<typeof MediaProviderSchema>

export const MediaProviderSettingsApplicationMediaSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ providers: v.array(MediaProviderSchema) })),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Media-Provider-Settings-Application-Media' }),
)

export type MediaProviderSettingsApplicationMedia = v.InferOutput<
  typeof MediaProviderSettingsApplicationMediaSchema
>

export const MediaProviderSettingsApplicationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ media: MediaProviderSettingsApplicationMediaSchema })),
    v.description(''),
    v.metadata({
      examples: [
        {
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
      ],
    }),
  ),
  v.metadata({ ref: 'Media-Provider-Settings-Application' }),
)

export type MediaProviderSettingsApplication = v.InferOutput<
  typeof MediaProviderSettingsApplicationSchema
>

export const MediaProviderSettingsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ application: MediaProviderSettingsApplicationSchema })),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Media-Provider-Settings' }),
)

export type MediaProviderSettings = v.InferOutput<typeof MediaProviderSettingsSchema>

export const GetMediaProvidersResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ settings: MediaProviderSettingsSchema }))]),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Get-Media-Providers-Response' }),
)

export type GetMediaProvidersResponse = v.InferOutput<typeof GetMediaProvidersResponseSchema>

export const ProfileAboutSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.pipe(
        v.string(),
        v.description(
          "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
        ),
      ),
    }),
    v.metadata({ examples: [{ text: '<About Profile>' }] }),
  ),
  v.metadata({ ref: 'Profile-About' }),
)

export type ProfileAbout = v.InferOutput<typeof ProfileAboutSchema>

export const ProfileAboutSettingsProfileSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ about: ProfileAboutSchema })),
    v.description(''),
    v.metadata({ examples: [{ about: { text: 'your-profile-about-text' } }] }),
  ),
  v.metadata({ ref: 'Profile-About-Settings-Profile' }),
)

export type ProfileAboutSettingsProfile = v.InferOutput<typeof ProfileAboutSettingsProfileSchema>

export const ProfileAboutSettingsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ profile: ProfileAboutSettingsProfileSchema })),
    v.description(''),
    v.metadata({ examples: [{ profile: { about: { text: 'your-profile-about-text' } } }] }),
  ),
  v.metadata({ ref: 'Profile-About-Settings' }),
)

export type ProfileAboutSettings = v.InferOutput<typeof ProfileAboutSettingsSchema>

export const GetProfileAboutResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ settings: ProfileAboutSettingsSchema })),
    v.description(''),
    v.metadata({
      examples: [{ settings: { profile: { about: { text: 'your-profile-about-text' } } } }],
    }),
  ),
  v.metadata({ ref: 'Get-Profile-About-Response' }),
)

export type GetProfileAboutResponse = v.InferOutput<typeof GetProfileAboutResponseSchema>

export const ProfilePhotoSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        profile: v.partial(v.object({ photo: v.partial(v.object({ link: v.string() })) })),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ profile: { photo: { link: 'profile-photo-url' } } }] }),
  ),
  v.metadata({ ref: 'Profile-Photo-Settings' }),
)

export type ProfilePhotoSettings = v.InferOutput<typeof ProfilePhotoSettingsSchema>

export const GetProfilePhotoResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ settings: ProfilePhotoSettingsSchema })),
    v.description(''),
    v.metadata({ examples: [{ settings: { profile: { photo: { link: 'profile-photo-url' } } } }] }),
  ),
  v.metadata({ ref: 'Get-Profile-Photo-Response' }),
)

export type GetProfilePhotoResponse = v.InferOutput<typeof GetProfilePhotoResponseSchema>

export const GroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creation_time: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('timestamp'),
        ),
        id: v.string(),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ creation_time: 123456789, id: 'your-group-id' }] }),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupAdminRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      wa_ids: v.pipe(
        v.array(v.string()),
        v.description('The WhatsApp IDs of the people to be added or removed as group admins'),
      ),
    }),
    v.metadata({ examples: [{ wa_ids: ['<Recipient WA-ID, from Contacts API>'] }] }),
  ),
  v.metadata({ ref: 'Group-Admin-Request-Body' }),
)

export type GroupAdminRequestBody = v.InferOutput<typeof GroupAdminRequestBodySchema>

export const GroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        admins: v.pipe(
          v.array(v.string()),
          v.description(
            'Group administrators\nLists IDs of the creator of the group and any administrators added',
          ),
        ),
        creation_time: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Group creation time'),
        ),
        creator: v.pipe(v.string(), v.description('ID of the creator of this group')),
        participants: v.pipe(
          v.array(v.string()),
          v.description(
            'Participants of the group\nThis is an array of all the IDs of the participants in the group. Initially, this will be the creator of the group.',
          ),
        ),
        subject: v.pipe(v.string(), v.description('Subject of the group')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          admins: ['whatsapp-id-1', 'whatsapp-id-2'],
          creation_time: 123456789,
          creator: 'whatsapp-id-1',
          participants: ['whatsapp-id-3', 'whatsapp-id-4', 'whatsapp-id-5'],
          subject: 'your-group-subject',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Group-Info' }),
)

export type GroupInfo = v.InferOutput<typeof GroupInfoSchema>

export const GroupInviteSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ link: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ link: 'group-invite-link' }] }),
  ),
  v.metadata({ ref: 'Group-Invite' }),
)

export type GroupInvite = v.InferOutput<typeof GroupInviteSchema>

export const GroupInviteResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ groups: v.array(GroupInviteSchema) }))]),
    v.description(''),
    v.metadata({ examples: [{ groups: [{ link: 'group-invite-link' }] }] }),
  ),
  v.metadata({ ref: 'Group-Invite-Response' }),
)

export type GroupInviteResponse = v.InferOutput<typeof GroupInviteResponseSchema>

export const GroupResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ groups: v.array(GroupInfoSchema) }))]),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Group-Response' }),
)

export type GroupResponse = v.InferOutput<typeof GroupResponseSchema>

export const GroupsResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ groups: v.array(GroupSchema) }))]),
    v.description(''),
    v.metadata({ examples: [{ groups: [{ creation_time: 123456789, id: 'your-group-id' }] }] }),
  ),
  v.metadata({ ref: 'Groups-Response' }),
)

export type GroupsResponse = v.InferOutput<typeof GroupsResponseSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
        ),
      ),
      policy: v.pipe(
        v.picklist(['fallback', 'deterministic']),
        v.description('The language policy the message should follow'),
      ),
    }),
    v.metadata({ examples: [{ code: 'en', policy: 'deterministic' }] }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LocalizableParamSchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.optional(CurrencySchema),
      date_time: v.optional(DateTimeObjectSchema),
      default: v.pipe(v.string(), v.description('Default text if localization fails')),
    }),
    v.metadata({ examples: [{ default: '<param value>' }] }),
  ),
  v.metadata({ ref: 'LocalizableParam' }),
)

export type LocalizableParam = v.InferOutput<typeof LocalizableParamSchema>

export const HsmSchema = v.pipe(
  v.pipe(
    v.object({
      element_name: v.pipe(
        v.string(),
        v.description('The element name that indicates which template to use within the namespace'),
      ),
      language: LanguageSchema,
      localizable_params: v.pipe(
        v.array(LocalizableParamSchema),
        v.description('This field is an array of values to apply to variables in the template'),
      ),
      namespace: v.pipe(v.string(), v.description('The namespace that will be used')),
    }),
    v.description(
      'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
    ),
    v.metadata({
      examples: [
        {
          element_name: 'hello_world',
          language: { code: 'en', policy: 'deterministic' },
          localizable_params: [{ default: '1234' }],
          namespace: 'business_a_namespace',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Hsm' }),
)

export type Hsm = v.InferOutput<typeof HsmSchema>

export const ImageByIdSchema = v.pipe(
  v.pipe(
    v.object({ caption: v.string(), id: v.string() }),
    v.metadata({ examples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }] }),
  ),
  v.metadata({ ref: 'ImageById' }),
)

export type ImageById = v.InferOutput<typeof ImageByIdSchema>

export const ImageByProviderSchema = v.pipe(
  v.pipe(
    v.object({ caption: v.string(), link: v.string(), provider: ProviderSchema }),
    v.metadata({
      examples: [
        {
          caption: '<Media Caption>',
          link: '<Link to Image, https>',
          provider: { name: '<Provider Name from Media Provider API, optional' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ImageByProvider' }),
)

export type ImageByProvider = v.InferOutput<typeof ImageByProviderSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.union([ImageByIdSchema, ImageByProviderSchema]),
    v.description('The media object containing an image'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('Address of the location. Only displayed if name is present.'),
      ),
      latitude: v.pipe(v.string(), v.description('Latitude of the location')),
      longitude: v.pipe(v.string(), v.description('Longitude of the location')),
      name: v.pipe(v.string(), v.description('Name of the location')),
    }),
    v.metadata({
      examples: [
        {
          address: "<Location's Address>",
          latitude: '<Latitude>',
          longitude: '<Longitude>',
          name: '<Location Name>',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const LoginAdminRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ new_password: v.string() }),
    v.metadata({ examples: [{ new_password: '<New Admin Password>' }] }),
  ),
  v.metadata({ ref: 'Login-Admin-Request-Body' }),
)

export type LoginAdminRequestBody = v.InferOutput<typeof LoginAdminRequestBodySchema>

export const MarkMessageAsReadRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ status: v.optional(v.string(), 'read') }),
    v.metadata({ examples: [{ status: 'read' }] }),
  ),
  v.metadata({ ref: 'Mark-Message-As-Read-Request-Body' }),
)

export type MarkMessageAsReadRequestBody = v.InferOutput<typeof MarkMessageAsReadRequestBodySchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] }),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        from: v.pipe(v.string(), v.description('Sender Whatsapp id of context-message')),
        group_id: v.pipe(v.string(), v.description('GroupId of context message')),
        id: v.pipe(v.string(), v.description('message id')),
        mentions: v.pipe(v.array(v.string()), v.description('Whats app ids')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          from: 'sender-wa-id-of-context-message',
          group_id: 'group-id-of-context-message',
          id: 'message-id-of-context-message',
          mentions: ['wa-id1', 'wa-id2'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Message-Context' }),
)

export type MessageContext = v.InferOutput<typeof MessageContextSchema>

export const MessageResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ messages: v.array(MessageSchema) }))]),
    v.description(''),
    v.metadata({ examples: [{ messages: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU' }] }] }),
  ),
  v.metadata({ ref: 'Message-Response' }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessageTypeSchema = v.pipe(
  v.pipe(
    v.optional(
      v.picklist([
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
      ]),
      'text',
    ),
    v.description('type of the message'),
  ),
  v.metadata({ ref: 'Message-Type' }),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const ProfilePhotoSettingsProfilePhotoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ link: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ link: 'profile-photo-url' }] }),
  ),
  v.metadata({ ref: 'Profile-Photo-Settings-Profile-Photo' }),
)

export type ProfilePhotoSettingsProfilePhoto = v.InferOutput<
  typeof ProfilePhotoSettingsProfilePhotoSchema
>

export const ProfilePhotoSettingsProfileSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ photo: ProfilePhotoSettingsProfilePhotoSchema })),
    v.description(''),
    v.metadata({ examples: [{ photo: { link: 'profile-photo-url' } }] }),
  ),
  v.metadata({ ref: 'Profile-Photo-Settings-Profile' }),
)

export type ProfilePhotoSettingsProfile = v.InferOutput<typeof ProfilePhotoSettingsProfileSchema>

export const RegisterAccountRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ code: v.string() }),
    v.metadata({ examples: [{ code: 'your-registration-code-received-by-sms-or-voice-call' }] }),
  ),
  v.metadata({ ref: 'Register-Account-Request-Body' }),
)

export type RegisterAccountRequestBody = v.InferOutput<typeof RegisterAccountRequestBodySchema>

export const RemoveGroupParticipantRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ wa_ids: v.pipe(v.array(v.string()), v.description('')) }),
    v.metadata({ examples: [{ wa_ids: ['{{Recipient-WA-ID}}'] }] }),
  ),
  v.metadata({ ref: 'Remove-Group-Participant-Request-Body' }),
)

export type RemoveGroupParticipantRequestBody = v.InferOutput<
  typeof RemoveGroupParticipantRequestBodySchema
>

export const RequestCodeAccountSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vname: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ vname: 'decoded-vname-from-cert' }] }),
  ),
  v.metadata({ ref: 'Request-Code-Account' }),
)

export type RequestCodeAccount = v.InferOutput<typeof RequestCodeAccountSchema>

export const RequestCodeRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      cc: v.pipe(
        v.string(),
        v.description('Numerical country code for the phone number you are registering'),
      ),
      cert: v.pipe(v.string(), v.description('Base64-encoded Verified Name certificate')),
      method: v.pipe(
        v.picklist(['sms', 'voice']),
        v.description('Method of receiving your registration code'),
      ),
      phone_number: v.pipe(
        v.string(),
        v.description(
          'Phone number you are registering, without the country code or plus symbol (+)',
        ),
      ),
      pin: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          cc: '<Country Code>',
          cert: '<Valid Cert from Business Manager>',
          method: '< sms | voice >',
          phone_number: '<Phone Number>',
          pin: '<Two-Step Verification PIN',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Request-Code-Request-Body' }),
)

export type RequestCodeRequestBody = v.InferOutput<typeof RequestCodeRequestBodySchema>

export const RequestCodeResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ account: v.array(RequestCodeAccountSchema) })),
    v.description(''),
    v.metadata({ examples: [{ account: [{ vname: 'decoded-vname-from-cert' }] }] }),
  ),
  v.metadata({ ref: 'Request-Code-Response' }),
)

export type RequestCodeResponse = v.InferOutput<typeof RequestCodeResponseSchema>

export const RestoreSettingsRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.string(),
        v.description('The data that was returned by the /v1/settings/backup API call'),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'The password you used in the /v1/settings/backup API call to encrypt the backup data',
        ),
      ),
    }),
    v.metadata({
      examples: [{ data: '<Data to Restore, from Backup API>', password: '<Password for Backup>' }],
    }),
  ),
  v.metadata({ ref: 'Restore-Settings-Request-Body' }),
)

export type RestoreSettingsRequestBody = v.InferOutput<typeof RestoreSettingsRequestBodySchema>

export const TextSchema = v.pipe(
  v.pipe(v.object({ body: v.string() }), v.metadata({ examples: [{ body: '<Message Text>' }] })),
  v.metadata({ ref: 'Text' }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const VideoByIdSchema = v.pipe(
  v.pipe(
    v.object({ caption: v.string(), id: v.string() }),
    v.metadata({ examples: [{ caption: '<Message Caption>', id: '<Media Id, from Media API>' }] }),
  ),
  v.metadata({ ref: 'VideoById' }),
)

export type VideoById = v.InferOutput<typeof VideoByIdSchema>

export const VideoByProviderSchema = v.pipe(
  v.pipe(
    v.object({ caption: v.string(), link: v.string(), provider: ProviderSchema }),
    v.metadata({
      examples: [
        {
          caption: '<Message Caption>',
          link: '<Link to Video, https>',
          provider: { name: '<Provider Name from Media Provider API, optional' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'VideoByProvider' }),
)

export type VideoByProvider = v.InferOutput<typeof VideoByProviderSchema>

export const VideoSchema = v.pipe(
  v.pipe(
    v.union([VideoByIdSchema, VideoByProviderSchema]),
    v.description('The media object containing a video'),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const SendMessageRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      audio: v.optional(AudioSchema),
      contacts: v.optional(v.pipe(v.array(ContactSchema), v.description(''))),
      document: v.optional(DocumentSchema),
      hsm: v.optional(HsmSchema),
      image: v.optional(ImageSchema),
      location: v.optional(LocationSchema),
      preview_url: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://. For more information, see the Sending URLs in Text Messages section.',
          ),
        ),
      ),
      recipient_type: v.pipe(
        v.optional(v.picklist(['individual', 'group']), 'individual'),
        v.description(
          'Determines whether the recipient is an individual or a group\nSpecifying recipient_type in the request is optional when the value is individual.\nHowever, recipient_type is required when using group. If sending a text message to a group, see the Sending Group Messages documentation.',
        ),
      ),
      text: v.optional(TextSchema),
      to: v.pipe(
        v.string(),
        v.description(
          'When recipient_type is individual, this field is the WhatsApp ID (phone number) returned from contacts endpoint. When recipient_type is group, this field is the WhatsApp group ID.',
        ),
      ),
      ttl: v.optional(v.object({})),
      type: v.optional(MessageTypeSchema),
      video: v.optional(VideoSchema),
    }),
    v.metadata({
      examples: [
        {
          preview_url: true,
          recipient_type: 'individual',
          text: { body: 'your-text-message-content' },
          to: '{whatsapp-id}',
          type: 'text',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Send-Message-Request-Body' }),
)

export type SendMessageRequestBody = v.InferOutput<typeof SendMessageRequestBodySchema>

export const SetShardsRequestBodySchema = v.pipe(
  v.pipe(
    v.object({
      cc: v.string(),
      phone_number: v.string(),
      pin: v.string(),
      shards: v.union([
        v.literal('1'),
        v.literal('2'),
        v.literal('4'),
        v.literal('8'),
        v.literal('16'),
        v.literal('32'),
      ]),
    }),
    v.metadata({
      examples: [
        { cc: '<Country Code>', phone_number: '<Phone Number>', pin: '<Two-Step PIN>', shards: 32 },
      ],
    }),
  ),
  v.metadata({ ref: 'Set-Shards-Request-Body' }),
)

export type SetShardsRequestBody = v.InferOutput<typeof SetShardsRequestBodySchema>

export const UpdateGroupInfoRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ subject: v.string() }),
    v.metadata({ examples: [{ subject: '<New Group Subject>' }] }),
  ),
  v.metadata({ ref: 'Update-Group-Info-Request-Body' }),
)

export type UpdateGroupInfoRequestBody = v.InferOutput<typeof UpdateGroupInfoRequestBodySchema>

export const UpdateUserRequestBodySchema = v.pipe(
  v.pipe(
    v.object({ password: v.pipe(v.string(), v.description('password')) }),
    v.metadata({ examples: [{ password: 'New Password' }] }),
  ),
  v.metadata({ ref: 'Update-User-Request-Body' }),
)

export type UpdateUserRequestBody = v.InferOutput<typeof UpdateUserRequestBodySchema>

export const UploadMediaSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] }),
  ),
  v.metadata({ ref: 'Upload-Media' }),
)

export type UploadMedia = v.InferOutput<typeof UploadMediaSchema>

export const UploadMediaResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ media: v.array(UploadMediaSchema) }))]),
    v.description(''),
    v.metadata({ examples: [{ media: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] }] }),
  ),
  v.metadata({ ref: 'Upload-Media-Response' }),
)

export type UploadMediaResponse = v.InferOutput<typeof UploadMediaResponseSchema>

export const UserLoginResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expires_after: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Token expiration timestamp. By default, this is 7 days.'),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'Authentication token to be used for all other WhatsApp Business API calls. The token must be sent in the authorization header in the format:\nAuthorization: Bearer <authentication-token>',
          ),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          expires_after: '2018-03-01 15:29:26+00:00',
          token: 'eyJhbGciOHlXVCJ9.eyJ1c2VyIjoNTIzMDE2Nn0.mEoF0COaO00Z1cANo',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'User-Login-Response-Item' }),
)

export type UserLoginResponseItem = v.InferOutput<typeof UserLoginResponseItemSchema>

export const UserLoginResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      ResponseSchema,
      v.partial(v.object({ users: v.array(UserLoginResponseItemSchema) })),
    ]),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'User-Login-Response' }),
)

export type UserLoginResponse = v.InferOutput<typeof UserLoginResponseSchema>

export const UserResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ username: v.string() })),
    v.description(''),
    v.metadata({ examples: [{ username: 'username' }] }),
  ),
  v.metadata({ ref: 'User-Response-Item' }),
)

export type UserResponseItem = v.InferOutput<typeof UserResponseItemSchema>

export const UserResponseSchema = v.pipe(
  v.pipe(
    v.intersect([ResponseSchema, v.partial(v.object({ users: v.array(UserResponseItemSchema) }))]),
    v.description(''),
    v.metadata({ examples: [{ users: [{ username: 'username' }] }] }),
  ),
  v.metadata({ ref: 'User-Response' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const WebhookAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caption: v.pipe(v.string(), v.description('Optional. Only present if specified.')),
        file: v.pipe(
          v.string(),
          v.description(
            'Absolute filename and location on media volume. This parameter is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
        filename: v.pipe(
          v.string(),
          v.description(
            "Filename on the sender's device. This will only be present in audio and document media messages.",
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'ID of the media. Can be used to delete the media if stored locally on the client.',
          ),
        ),
        link: v.string(),
        mime_type: v.pipe(v.string(), v.description('Mime type of media')),
        sha256: v.pipe(v.string(), v.description('Checksum')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          file: 'absolute-filepath-on-coreapp',
          id: 'media-id',
          link: 'link-to-audio-file',
          mime_type: 'media-mime-type',
          sha256: 'checksum',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Audio' }),
)

export type WebhookAudio = v.InferOutput<typeof WebhookAudioSchema>

export const WebhookContactProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description("Optional. As of v2.21.4, contains the sender's profile name."),
        ),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ name: 'sender-profile-name' }] }),
  ),
  v.metadata({ ref: 'Webhook-Contact-Profile' }),
)

export type WebhookContactProfile = v.InferOutput<typeof WebhookContactProfileSchema>

export const WebhookContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        profile: WebhookContactProfileSchema,
        wa_id: v.pipe(v.string(), v.description('The WhatsApp ID of the contact')),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ profile: { name: 'Kerry Fisher' }, wa_id: '16315551234' }] }),
  ),
  v.metadata({ ref: 'Webhook-Contact' }),
)

export type WebhookContact = v.InferOutput<typeof WebhookContactSchema>

export const WebhookDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caption: v.pipe(v.string(), v.description('Optional. Only present if specified.')),
        file: v.pipe(
          v.string(),
          v.description(
            'Absolute filename and location on media volume. This parameter is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
        filename: v.pipe(
          v.string(),
          v.description(
            "Filename on the sender's device. This will only be present in audio and document media messages.",
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'ID of the media. Can be used to delete the media if stored locally on the client.',
          ),
        ),
        link: v.string(),
        mime_type: v.pipe(v.string(), v.description('Mime type of media')),
        sha256: v.pipe(v.string(), v.description('Checksum')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          caption: '80skaraokesonglistartist',
          file: '/usr/local/wamedia/shared/fc233119-733f-49c-bcbd-b2f68f798e33',
          id: 'fc233119-733f-49c-bcbd-b2f68f798e33',
          mime_type: 'application/pdf',
          sha256: '3b11fa6ef2bde1dd14726e09d3edaf782120919d06f6484f32d5d5caa4b8e',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Document' }),
)

export type WebhookDocument = v.InferOutput<typeof WebhookDocumentSchema>

export const WebhookImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caption: v.pipe(v.string(), v.description('Optional. Only present if specified.')),
        file: v.pipe(
          v.string(),
          v.description(
            'Absolute filename and location on media volume. This parameter is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'ID of the media. Can be used to delete the media if stored locally on the client.',
          ),
        ),
        link: v.string(),
        mime_type: v.pipe(v.string(), v.description('Mime type of media')),
        sha256: v.pipe(v.string(), v.description('Checksum')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          caption: 'Check out my new phone!',
          file: '/usr/local/wamedia/shared/b1cf38-8734-4ad3-b4a1-ef0c10d0d683',
          id: 'b1c68f38-8734-4ad3-b4a1-ef0c10d683',
          mime_type: 'image/jpeg',
          sha256: '29ed500fa64eb55fc19dc4124acb300e5dcc54a0f822a301ae99944db',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Image' }),
)

export type WebhookImage = v.InferOutput<typeof WebhookImageSchema>

export const WebhookLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description('Address of the location')),
        latitude: v.pipe(v.number(), v.description('Latitude of location being sent')),
        longitude: v.pipe(v.number(), v.description('Longitude of location being sent')),
        name: v.pipe(v.string(), v.description('Name of the location')),
        url: v.pipe(
          v.string(),
          v.description('URL for the website where the user downloaded the location information'),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          address: 'Main Street Beach, Santa Cruz, CA',
          latitude: 38.9806263495,
          longitude: -131.9428612257,
          name: 'Main Street Beach',
          url: 'https://foursquare.com/v/4d7031d35b5df7744',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Location' }),
)

export type WebhookLocation = v.InferOutput<typeof WebhookLocationSchema>

export const WebhookSystemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        body: v.string(),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description(''),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          body: '+1 (650) 387-5246 added +1 (650) 644-8470',
          group_id: '16315558032-1530825318',
          operator: '16503875246',
          type: 'group_user_joined',
          users: ['16506448470'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-System' }),
)

export type WebhookSystem = v.InferOutput<typeof WebhookSystemSchema>

export const WebhookTextSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ body: v.pipe(v.string(), v.description('Message text')) })),
    v.description(''),
    v.metadata({ examples: [{ body: 'text-message-content' }] }),
  ),
  v.metadata({ ref: 'Webhook-Text' }),
)

export type WebhookText = v.InferOutput<typeof WebhookTextSchema>

export const WebhookVideoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caption: v.pipe(v.string(), v.description('Optional. Only present if specified.')),
        file: v.pipe(
          v.string(),
          v.description(
            'Absolute filename and location on media volume. This parameter is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'ID of the media. Can be used to delete the media if stored locally on the client.',
          ),
        ),
        link: v.string(),
        mime_type: v.pipe(v.string(), v.description('Mime type of media')),
        sha256: v.pipe(v.string(), v.description('Checksum')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          file: 'absolute-filepath-on-coreapp',
          id: 'media-id',
          link: 'link-to-video-file',
          mime_type: 'media-mime-type',
          sha256: 'checksum',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Video' }),
)

export type WebhookVideo = v.InferOutput<typeof WebhookVideoSchema>

export const WebhookVoiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caption: v.pipe(v.string(), v.description('Optional. Only present if specified.')),
        file: v.pipe(
          v.string(),
          v.description(
            'Absolute filename and location on media volume. This parameter is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'ID of the media. Can be used to delete the media if stored locally on the client.',
          ),
        ),
        link: v.string(),
        mime_type: v.pipe(v.string(), v.description('Mime type of media')),
        sha256: v.pipe(v.string(), v.description('Checksum')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          file: '/usr/local/wamedia/shared/463e/b7ec/ff4e4d9bb1101879cbd411b2',
          id: '463eb7ec-ff4e-4d9b-b110-1879cbd411b2',
          mime_type: 'audio/ogg; codecs=opus',
          sha256: 'fa9e1807d936b7cebe63654ea3a7912b1fa9479220258d823590521ef53b0710',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Voice' }),
)

export type WebhookVoice = v.InferOutput<typeof WebhookVoiceSchema>

export const WebhookMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio: WebhookAudioSchema,
        contacts: v.array(ContactSchema),
        context: MessageContextSchema,
        document: WebhookDocumentSchema,
        errors: v.array(ErrorSchema),
        from: v.pipe(v.string(), v.description('WhatsApp ID of the sender')),
        group_id: v.pipe(v.string(), v.description('Optional. WhatsApp group ID')),
        id: v.pipe(v.string(), v.description('Message ID')),
        image: WebhookImageSchema,
        location: WebhookLocationSchema,
        system: WebhookSystemSchema,
        text: WebhookTextSchema,
        timestamp: v.pipe(v.string(), v.description('Message received timestamp')),
        type: MessageTypeSchema,
        video: WebhookVideoSchema,
        voice: WebhookVoiceSchema,
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
        {
          from: '16315551234',
          id: 'ABGGFlA5FpafAgo6tHcNmNjXmuSf',
          text: { body: 'Hello this is an answer' },
          timestamp: '1518694235',
          type: 'text',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Webhook-Message' }),
)

export type WebhookMessage = v.InferOutput<typeof WebhookMessageSchema>

export const WebhookStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.array(ErrorSchema),
        id: v.pipe(v.string(), v.description('Message ID')),
        recipient_id: v.pipe(v.string(), v.description('WhatsApp ID of recipient')),
        status: v.pipe(
          v.picklist(['sent', 'delivered', 'read', 'failed', 'deleted']),
          v.description('Status of message'),
        ),
        timestamp: v.pipe(v.string(), v.description('Timestamp of the status message')),
      }),
    ),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Webhook-Status' }),
)

export type WebhookStatus = v.InferOutput<typeof WebhookStatusSchema>

export const WebhookEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contacts: v.array(WebhookContactSchema),
        errors: v.array(ErrorSchema),
        messages: v.array(WebhookMessageSchema),
        statuses: v.array(WebhookStatusSchema),
      }),
    ),
    v.description(''),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Webhook-Event' }),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'token', scheme: 'bearer', type: 'http' }
export const HttpBasicSecurityScheme = { scheme: 'basic', type: 'http' }
