import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorModelSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error code displayed in case of a failure',
      jsonSchemaExamples: ['method_not_allowed'],
    }),
  ),
  message: Schema.String.annotate({
    description: 'Readable message associated to the failure',
    jsonSchemaExamples: ['POST Method is not allowed on this path'],
  }),
}).annotate({ identifier: 'errorModel' })

export type ErrorModel = Schema.Schema.Type<typeof ErrorModelSchema>

export const GetSsoTokenSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'Session token, it will remain valid for 15 days.',
    jsonSchemaExamples: ['ede520dxxxxxxxxxxxx76d631fba2'],
  }),
}).annotate({ identifier: 'getSsoToken' })

export type GetSsoToken = Schema.Schema.Type<typeof GetSsoTokenSchema>

export const CustomRoleRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Name of the role. Must be unique in the organization.',
    jsonSchemaExamples: ['Campaign manager'],
  }),
  all_features_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Grant every feature available to the organization. When `true`, `privileges` is ignored.',
      jsonSchemaExamples: [false],
    }),
  ),
  privileges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        feature: Schema.String.annotate({ jsonSchemaExamples: ['email_campaigns'] }),
        permissions: Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['create_edit_delete'] }),
        ),
      }),
    ).annotate({
      description:
        'Feature permissions of the role. Required when `all_features_access` is `false`. Features and permissions are the same as for inviting a user.',
    }),
  ),
}).annotate({ identifier: 'customRoleRequest' })

export type CustomRoleRequest = Schema.Schema.Type<typeof CustomRoleRequestSchema>

export const InviteuserSchema = Schema.Struct({
  all_features_access: Schema.Literals([true, false]).annotate({
    description: 'All access to the features',
    jsonSchemaExamples: [true],
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'Email address for the organization',
    jsonSchemaExamples: ['inviteuser@example.com'],
  }),
  privileges: Schema.Array(
    Schema.Struct({
      feature: Schema.optionalKey(
        Schema.Literals([
          'email_campaigns',
          'sms_campaigns',
          'contacts',
          'templates',
          'workflows',
          'landing_pages',
          'transactional_emails',
          'smtp_api',
          'user_management',
          'sales_platform',
          'phone',
          'conversations',
          'senders_domains_dedicated_ips',
          'push_notifications',
          'companies',
        ]).annotate({ description: 'Feature name', jsonSchemaExamples: ['email_campaigns'] }),
      ),
      permissions: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'create_edit_delete',
            'send_schedule_suspend',
            'view',
            'import',
            'export',
            'list_and_attributes',
            'forms',
            'activate_deactivate',
            'activate_deactivate_pause',
            'settings',
            'schedule_pause',
            'all',
            'logs',
            'access',
            'assign',
            'configure',
            'create_edit_deals',
            'delete_deals',
            'manage_others_deals_tasks',
            'manage_owned_companies',
            'manage_others_companies',
            'reports',
            'senders_management',
            'domains_management',
            'dedicated_ips_management',
            'send',
            'smtp',
            'api_keys',
            'authorized_ips',
            'none',
          ]).annotate({ jsonSchemaExamples: ["'create_edit_delete', 'send_schedule_suspend'"] }),
        ).annotate({ description: 'Permissions for a given feature' }),
      ),
    }).annotate({
      description: 'Privileges given to the user',
      jsonSchemaExamples: [
        [
          {
            feature: 'email_campaigns',
            permissions: ['create_edit_delete', 'send_schedule_suspend'],
          },
          {
            feature: 'sms_campaigns',
            permissions: ['create_edit_delete', 'send_schedule_suspend'],
          },
        ],
      ],
    }),
  ),
}).annotate({ identifier: 'inviteuser' })

export type Inviteuser = Schema.Schema.Type<typeof InviteuserSchema>

export const GetWebhookSchema = Schema.Struct({
  auth: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Authentication header to be send with the webhook requests',
      jsonSchemaExamples: [{ token: 'test-auth-token1234', type: 'bearer' }],
    }),
  ),
  batched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Batching configuration of the webhook, we send batched webhooks if its\ntrue',
      jsonSchemaExamples: [true],
    }),
  ),
  createdAt: Schema.String.annotate({
    description: 'Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2016-12-01T12:50:00Z'],
  }),
  description: Schema.String.annotate({
    description: 'Description of the webhook',
    jsonSchemaExamples: ['Webhook triggered on campaign openings'],
  }),
  events: Schema.Array(
    Schema.String.annotate({
      description: 'Events which will trigger the webhook when they occure',
      jsonSchemaExamples: ['opens,clicks'],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'Headers send with the requests to the webhook',
        jsonSchemaExamples: [{ key: 'cf-secret', value: 'test-header-value' }],
      }),
    ),
  ),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the webhook', jsonSchemaExamples: [654] }),
  modifiedAt: Schema.String.annotate({
    description: 'Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T13:15:00Z'],
  }),
  type: Schema.Literals(['marketing', 'transactional', 'inbound']).annotate({
    description: 'Type of webhook (marketing, transactional, or inbound)',
    jsonSchemaExamples: ['marketing'],
  }),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Inbound domain of the webhook, only returned for inbound type webhooks',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'URL of the webhook',
    jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
  }),
}).annotate({ identifier: 'getWebhook' })

export type GetWebhook = Schema.Schema.Type<typeof GetWebhookSchema>

export const ConsentGroupItemSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the consent group', jsonSchemaExamples: [42] }),
  status: Schema.Literals(['subscribed', 'unsubscribed']).annotate({
    description: "The contact's subscription status within this consent group",
    jsonSchemaExamples: ['subscribed'],
  }),
})
  .annotate({ description: "A contact's membership status in a single consent group." })
  .annotate({ identifier: 'ConsentGroupItem' })

export type ConsentGroupItem = Schema.Schema.Type<typeof ConsentGroupItemSchema>

export const GetContactDetailsSchema = Schema.Struct({
  attributes: Schema.Struct({}).annotate({
    description: 'Set of attributes of the contact',
    jsonSchemaExamples: [{ email: 'joe@example.com', name: 'Joe' }],
  }),
  createdAt: Schema.String.annotate({
    description: 'Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Email address of the contact for which you requested the details',
      jsonSchemaExamples: ['john.smith@example.com'],
    }),
  ),
  emailBlacklisted: Schema.Boolean.annotate({
    description: 'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
    jsonSchemaExamples: [false],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'ID of the contact for which you requested the details',
      jsonSchemaExamples: [32],
    }),
  listIds: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'List(s) in which the contact is included' }),
  ),
  listUnsubscribed: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'List(s) in which the contact is included (only available if unsubscription per list is activated for the account)',
        }),
    ),
  ),
  modifiedAt: Schema.String.annotate({
    description: 'Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  smsBlacklisted: Schema.Boolean.annotate({
    description: 'Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted)',
    jsonSchemaExamples: [true],
  }),
  whatsappBlacklisted: Schema.Boolean.annotate({
    description:
      'Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted)',
    jsonSchemaExamples: [false],
  }),
  consentGroups: Schema.optionalKey(
    Schema.Array(ConsentGroupItemSchema).annotate({
      description:
        'Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account.',
    }),
  ),
}).annotate({ identifier: 'getContactDetails' })

export type GetContactDetails = Schema.Schema.Type<typeof GetContactDetailsSchema>

export const GetContactsSchema = Schema.Struct({
  contacts: Schema.Array(GetContactDetailsSchema),
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of contacts', jsonSchemaExamples: [17655] }),
}).annotate({ identifier: 'getContacts' })

export type GetContacts = Schema.Schema.Type<typeof GetContactsSchema>

export const ContactErrorModelSchema = Schema.Struct({
  code: Schema.Literals([
    'invalid_parameter',
    'missing_parameter',
    'document_not_found',
    'account_in_process',
    'duplicate_parameter',
    'method_not_allowed',
    'out_of_range',
  ]).annotate({
    description: 'Error code displayed in case of a failure',
    jsonSchemaExamples: ['duplicate_parameter'],
  }),
  message: Schema.String.annotate({
    description: 'Readable message associated to the failure',
    jsonSchemaExamples: ['email is already associated with another Contact'],
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional information about the error',
      jsonSchemaExamples: [{ duplicate_identifiers: ['email'] }],
    }),
  ),
}).annotate({ identifier: 'contactErrorModel' })

export type ContactErrorModel = Schema.Schema.Type<typeof ContactErrorModelSchema>

export const GetFolderSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the folder', jsonSchemaExamples: [2] }),
  name: Schema.String.annotate({
    description: 'Name of the folder',
    jsonSchemaExamples: ['Magento Customers'],
  }),
  totalBlacklisted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of blacklisted contacts in the folder',
      jsonSchemaExamples: [32],
    }),
  totalSubscribers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of contacts in the folder', jsonSchemaExamples: [19777] }),
  uniqueSubscribers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of unique contacts in the folder',
      jsonSchemaExamples: [16222],
    }),
}).annotate({ identifier: 'getFolder' })

export type GetFolder = Schema.Schema.Type<typeof GetFolderSchema>

export const CreateUpdateFolderSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the folder',
      jsonSchemaExamples: ['Wordpress Contacts'],
    }),
  ),
}).annotate({ identifier: 'createUpdateFolder' })

export type CreateUpdateFolder = Schema.Schema.Type<typeof CreateUpdateFolderSchema>

export const GetListSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the list', jsonSchemaExamples: [23] }),
  name: Schema.String.annotate({
    description: 'Name of the list',
    jsonSchemaExamples: ['Magento Customers - EN'],
  }),
  totalBlacklisted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of blacklisted contacts in the list',
      jsonSchemaExamples: [13],
    }),
  totalSubscribers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of contacts in the list', jsonSchemaExamples: [1776] }),
  uniqueSubscribers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of unique contacts in the list', jsonSchemaExamples: [1789] }),
}).annotate({ identifier: 'getList' })

export type GetList = Schema.Schema.Type<typeof GetListSchema>

export const GetCampaignStatsSchema = Schema.Struct({
  appleMppOpens: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Numbers of times your email has been opened automatically through Apple MPP.',
      jsonSchemaExamples: [10],
    }),
  clickers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of total clicks for the campaign',
      jsonSchemaExamples: [2665],
    }),
  complaints: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of complaints (Spam reports) for the campaign',
      jsonSchemaExamples: [1],
    }),
  deferred: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of deferred emails for the campaign',
        jsonSchemaExamples: [30],
      }),
  ),
  delivered: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of delivered emails for the campaign',
      jsonSchemaExamples: [19765],
    }),
  estimatedViews: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails',
        jsonSchemaExamples: [560],
      }),
  ),
  hardBounces: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of hard bounces for the campaign', jsonSchemaExamples: [87] }),
  listId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'List Id of email campaign (only in case of get email campaign(s)(not for global stats))',
        jsonSchemaExamples: [2],
      }),
  ),
  opensRate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens.',
    jsonSchemaExamples: [29.54],
  }),
  returnBounce: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total number of non-delivered campaigns for a particular campaign id.',
        jsonSchemaExamples: [5],
      }),
  ),
  sent: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of sent emails for the campaign',
      jsonSchemaExamples: [19887],
    }),
  softBounces: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of softbounce for the campaign', jsonSchemaExamples: [100] }),
  trackableViews: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Recipients without any privacy protection option enabled in their email email client',
      jsonSchemaExamples: [5661],
    }),
  trackableViewsRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Rate of recipients without any privacy protection option enabled in their email client',
      jsonSchemaExamples: [23.45],
    }),
  ),
  uniqueClicks: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of unique clicks for the campaign',
      jsonSchemaExamples: [2300],
    }),
  uniqueViews: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of unique openings for the campaign',
      jsonSchemaExamples: [7779],
    }),
  unsubscriptions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of unsubscription for the campaign',
      jsonSchemaExamples: [2],
    }),
  viewed: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of openings for the campaign', jsonSchemaExamples: [8999] }),
}).annotate({ identifier: 'getCampaignStats' })

export type GetCampaignStats = Schema.Schema.Type<typeof GetCampaignStatsSchema>

export const PostContactInfoSchema = Schema.Struct({
  contacts: Schema.Struct({
    failure: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description:
              "Email addresses which can not be imported/removed, could be already in/out list and/or doesn't exist",
            jsonSchemaExamples: ['jeff32@example.com, jim56@example.com'],
          }),
        ),
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                "IDs which can not be imported/removed, could be already in/out list and/or doesn't exist",
              jsonSchemaExamples: ['5, 6'],
            }),
        ),
      ]),
    ),
    processId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Id of the process created to remove contacts from list when user opts for "all" option.',
          jsonSchemaExamples: [78],
        }),
    ),
    success: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'Email addresses which are successfully imported/removed' }),
        ).annotate({ jsonSchemaExamples: ['jeff32@example.com, jim56@example.com'] }),
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'IDs which are successfully imported/removed' }),
        ).annotate({ jsonSchemaExamples: ['1, 2'] }),
      ]),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Displays the count of total number of contacts removed from list when user opts for "all" option.',
          jsonSchemaExamples: [27],
        }),
    ),
  }),
}).annotate({ identifier: 'postContactInfo' })

export type PostContactInfo = Schema.Schema.Type<typeof PostContactInfoSchema>

export const ConsentGroupSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unique identifier for the consent group', jsonSchemaExamples: [1] }),
  name: Schema.String.annotate({
    description: 'Display name of the consent group',
    jsonSchemaExamples: ['Newsletter EU'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the consent group',
      jsonSchemaExamples: ['Consent group for EU newsletter subscribers'],
    }),
  ),
  signupMode: Schema.Literals(['manual', 'automatic']).annotate({
    description:
      'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
    jsonSchemaExamples: ['manual'],
  }),
  contactsCount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of contacts currently in this consent group',
      jsonSchemaExamples: [1234],
    }),
  isDefault: Schema.Boolean.annotate({
    description: 'Whether this is a system-created default consent group',
    jsonSchemaExamples: [false],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2024-01-15T10:00:00Z'],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2024-06-01T08:30:00Z'],
  }),
})
  .annotate({
    description: 'A consent group representing a category of contact opt-in/opt-out preferences.',
  })
  .annotate({ identifier: 'ConsentGroup' })

export type ConsentGroup = Schema.Schema.Type<typeof ConsentGroupSchema>

export const ConsentGroupsListResponseSchema = Schema.Struct({
  consentGroups: Schema.Array(ConsentGroupSchema).annotate({
    description: 'List of consent groups matching the filter',
  }),
  total: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Total number of consent groups matching the filter',
      jsonSchemaExamples: [5],
    }),
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum number of results returned', jsonSchemaExamples: [10] }),
  offset: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of results skipped', jsonSchemaExamples: [0] }),
})
  .annotate({ description: 'Paginated list of consent groups.' })
  .annotate({ identifier: 'ConsentGroupsListResponse' })

export type ConsentGroupsListResponse = Schema.Schema.Type<typeof ConsentGroupsListResponseSchema>

export const CreateConsentGroupRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Unique name for the consent group (max 255 characters)',
    jsonSchemaExamples: ['Newsletter EU'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description (max 500 characters)',
      jsonSchemaExamples: ['Consent group for EU newsletter subscribers'],
    }),
  ),
  signupMode: Schema.Literals(['manual', 'automatic']).annotate({
    description:
      'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
    jsonSchemaExamples: ['manual'],
  }),
  listIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time.',
    }),
  ),
})
  .annotate({ description: 'Request body for creating a consent group.' })
  .annotate({ identifier: 'CreateConsentGroupRequest' })

export type CreateConsentGroupRequest = Schema.Schema.Type<typeof CreateConsentGroupRequestSchema>

export const UpdateConsentGroupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'New name for the consent group (max 255 characters)',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'New description (max 500 characters)' }),
    ),
    signupMode: Schema.optionalKey(
      Schema.Literals(['manual', 'automatic']).annotate({ description: 'New signup mode' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description: 'Request body for updating a consent group. At least one field must be provided.',
  })
  .annotate({ identifier: 'UpdateConsentGroupRequest' })

export type UpdateConsentGroupRequest = Schema.Schema.Type<typeof UpdateConsentGroupRequestSchema>

export const ConversationsMessageSchema = Schema.Struct({
  agentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the agent on whose behalf the message was sent (only in messages sent by an agent).',
      jsonSchemaExamples: ['d9nKoegKSjmCtyK78'],
    }),
  ),
  agentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Agent’s name as displayed to the visitor. Only in the messages sent by an agent.',
      jsonSchemaExamples: ['Liz'],
    }),
  ),
  agentUserpic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only set if the agent has uploaded a profile picture.',
      jsonSchemaExamples: ['https://www.brevo.com/'],
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the file.' })),
        link: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the file.' })),
        mimeType: Schema.optionalKey(
          Schema.String.annotate({ description: 'The MIME type of the file.' }),
        ),
        isImage: Schema.optionalKey(Schema.Boolean.annotate({ description: '`true` for images.' })),
        isSticker: Schema.optionalKey(
          Schema.Boolean.annotate({ description: '`true` for sticker files.' }),
        ),
        isInline: Schema.optionalKey(
          Schema.Boolean.annotate({ description: '`true` for inline files.' }),
        ),
        inlineId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the inline file.' }),
        ),
        size: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The size of the file in bytes.' }),
        ),
        imageInfo: Schema.optionalKey(
          Schema.Struct({
            width: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'Width of the image in pixels.' }),
            ),
            height: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'Height of the image in pixels.' }),
            ),
            previewLink: Schema.optionalKey(
              Schema.String.annotate({ description: 'URL of the image preview.' }),
            ),
          }).annotate({ description: 'Image information (only present for image files).' }),
        ),
        isAllowedFileType: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the file extension is allowed for download.',
          }),
        ),
      }),
    ).annotate({ description: 'An array of file attachments.' }),
  ),
  bcc: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array containing details of the blind carbon copy (BCC) recipients (applicable only to messages in email threads).',
    }),
  ),
  cc: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array containing details of the carbon copy (CC) recipients (applicable only to messages in email threads).',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'Timestamp in milliseconds.', jsonSchemaExamples: [1470222622433] }),
  ),
  file: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the file.',
          jsonSchemaExamples: ['conversations.png'],
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL of the file.',
          jsonSchemaExamples: ['https://ucarecdn.com/cee5c10c-8302-45c1-b1fb-43860ca941a9/'],
        }),
      ),
      mimeType: Schema.optionalKey(
        Schema.String.annotate({ description: 'MIME type of the file.' }),
      ),
      isImage: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the file is an image.',
          jsonSchemaExamples: [true],
        }),
      ),
      isSticker: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the file is a sticker.' }),
      ),
      isInline: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the file is inline.' }),
      ),
      inlineId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the inline file.' }),
      ),
      size: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'Size in bytes.', jsonSchemaExamples: [15538] }),
      ),
      imageInfo: Schema.optionalKey(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'Width of the image in pixels.',
                jsonSchemaExamples: [1129],
              }),
          ),
          height: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'Height of the image in pixels.',
                jsonSchemaExamples: [525],
              }),
          ),
          previewLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of the image preview.',
              jsonSchemaExamples: [
                'https://ucarecdn.com/03cd56cd-1de9-4f65-996d-08afdf27fa1b/-/preview/800x800/-/quality/better/',
              ],
            }),
          ),
        }).annotate({ description: 'Image info, present when the file is an image.' }),
      ),
      isAllowedFileType: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the file extension is allowed for download.',
        }),
      ),
    }),
  ),
  forwardedToSourceStatus: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(Schema.String),
      isSuccess: Schema.optionalKey(Schema.Boolean),
    }).annotate({ description: 'Status of the message forwarding to the source.' }),
  ),
  from: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'An object containing details about the email sender (applicable only to messages in email threads).',
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML content of the message.',
      jsonSchemaExamples: ['Good morning!<br>How can I help you?'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message ID. It can be used for further manipulations with the message.',
      jsonSchemaExamples: ['eYBEm3gq3zc5ayE2g'],
    }),
  ),
  integrations: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Integration details.' }),
  ),
  isBot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` for automated messages generated by an AI bot.',
    }),
  ),
  isMissed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` for missed and offline messages.',
      jsonSchemaExamples: [false],
    }),
  ),
  isMissedByVisitor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` for unread agent’s messages in finished chats.',
      jsonSchemaExamples: [false],
    }),
  ),
  isPushed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` for pushed messages',
      jsonSchemaExamples: [true],
    }),
  ),
  isTrigger: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` for automatic messages from “Targeted chats & triggers” and API (https://developers.brevo.com/docs/javascript-api-reference#sendautomessage)',
      jsonSchemaExamples: [false],
    }),
  ),
  rawUnsafeHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unescaped HTML content of the message (may include unsafe HTML).',
      jsonSchemaExamples: ['Good morning!<br>How can I help you?'],
    }),
  ),
  receivedFrom: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'In two-way integrations, messages sent via REST API can be marked with receivedFrom property and then filtered out when received in a webhook to avoid infinite loop.',
      jsonSchemaExamples: ['SuperAwesomeHelpdesk'],
    }),
  ),
  replyTo: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'An object containing details of the reply-to email address (applicable only to messages in email threads).',
    }),
  ),
  sourceMessageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the message assigned by the integration source.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subject line of the email message (only for messages sent to email threads).',
      jsonSchemaExamples: ['Invitation to a meeting'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message text or name of the attached file',
      jsonSchemaExamples: ['Good morning! How can I help you?'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array containing details of the recipients (applicable only to messages in email threads).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['agent', 'visitor']).annotate({
      description: '`"agent"` for agents’ messages, `"visitor"` for visitors’ messages.',
      jsonSchemaExamples: ['agent'],
    }),
  ),
  isSentViaJsApi: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '‘`true` if the message was sent via JavaScript API.’',
    }),
  ),
  messageType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of message content (e.g. for integration-specific message types).',
    }),
  ),
  isForward: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '‘`true` if the message is a forwarded message.’' }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Source information for the message.' }),
  ),
  visitorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'visitor’s ID',
      jsonSchemaExamples: ['kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg'],
    }),
  ),
})
  .annotate({ description: 'a Conversations message' })
  .annotate({ identifier: 'ConversationsMessage' })

export type ConversationsMessage = Schema.Schema.Type<typeof ConversationsMessageSchema>

export const GetCategoryDetailsSchema = Schema.Struct({
  createdAt: Schema.String.annotate({
    description: 'Creation UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  id: Schema.String.annotate({
    description: 'Category ID for which you requested the details',
    jsonSchemaExamples: ['C11'],
  }),
  isDeleted: Schema.Boolean.annotate({
    description: "category deleted from the shop's database",
    jsonSchemaExamples: [true],
  }),
  modifiedAt: Schema.String.annotate({
    description: 'Last modification UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the category for which you requested the details',
    jsonSchemaExamples: ['Electronics'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the category',
      jsonSchemaExamples: ['http://mydomain.com/category/clothing'],
    }),
  ),
}).annotate({ identifier: 'getCategoryDetails' })

export type GetCategoryDetails = Schema.Schema.Type<typeof GetCategoryDetailsSchema>

export const GetCouponCollectionSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Datetime on which the collection was created.',
    jsonSchemaExamples: ['2023-01-06T05:03:47.053000000Z'],
  }),
  defaultCoupon: Schema.String.annotate({
    description: 'The default coupon of the collection.',
    jsonSchemaExamples: ['10 OFF'],
  }),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Expiration date for the coupon collection in RFC3339 format.',
      jsonSchemaExamples: ['2024-01-01T00:00:00Z'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID(4)).annotate({
    description: 'The id of the collection.',
    jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the collection.',
    jsonSchemaExamples: ['SummerPromotions'],
  }),
  remainingCoupons: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of coupons that have not been sent yet.',
      jsonSchemaExamples: [5000],
    }),
  remainingCouponsAlert: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If present, an email notification is going to be sent when the total number of available coupons falls below the defined threshold.',
      jsonSchemaExamples: [5],
    }),
  ),
  remainingDaysAlert: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If present, an email notification is going to be sent the defined amount of days before to the expiration date.',
      jsonSchemaExamples: [5],
    }),
  ),
  totalCoupons: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Total number of coupons in the collection.',
      jsonSchemaExamples: [10000],
    }),
}).annotate({ identifier: 'getCouponCollection' })

export type GetCouponCollection = Schema.Schema.Type<typeof GetCouponCollectionSchema>

export const ConversionSourceMetricsSchema = Schema.Struct({
  averageBasket: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  conversionSource: Schema.Literals([
    'email_campaign',
    'sms_campaign',
    'automation_workflow_email',
    'automation_workflow_sms',
  ]),
  id: Schema.Number,
  ordersCount: Schema.Number,
  revenue: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
}).annotate({ identifier: 'ConversionSourceMetrics' })

export type ConversionSourceMetrics = Schema.Schema.Type<typeof ConversionSourceMetricsSchema>

export const OrderSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description:
      'Total amount of the order, including all shipping expenses, tax and the price of items.',
    jsonSchemaExamples: [308.42],
  }),
  billing: Schema.optionalKey(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Full billing address.',
          jsonSchemaExamples: ['15 Somewhere Road, Brynmenyn'],
        }),
      ),
      city: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Exact city of the address.',
          jsonSchemaExamples: ['Basel'],
        }),
      ),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Billing country name.',
          jsonSchemaExamples: ['Canada'],
        }),
      ),
      countryCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Billing country 2-letter ISO code.',
          jsonSchemaExamples: ['CA'],
        }),
      ),
      paymentMethod: Schema.optionalKey(
        Schema.String.annotate({
          description: 'How the visitor will pay for the item(s), e.g. paypal, check, etc.',
          jsonSchemaExamples: ['PayPal'],
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Billing phone number.',
          jsonSchemaExamples: ['01559 032133'],
        }),
      ),
      postCode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Postcode for delivery and billing.',
          jsonSchemaExamples: ['4052'],
        }),
      ),
      region: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Exact region (state/province) for delivery and billing.',
          jsonSchemaExamples: ['Northwestern Switzerland'],
        }),
      ),
    }).annotate({ description: 'Billing details of an order.' }),
  ),
  coupons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Coupons applied to the order. Stored case insensitive.',
      jsonSchemaExamples: [['EASTER15OFF']],
    }),
  ),
  createdAt: Schema.String.annotate({
    description:
      'Event occurrence UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when order is actually created.',
    jsonSchemaExamples: ['2021-07-29T20:59:23.383Z'],
  }),
  id: Schema.String.annotate({
    description: 'Unique ID of the order.',
    jsonSchemaExamples: ['14'],
  }),
  identifiers: Schema.optionalKey(
    Schema.Struct({
      email_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Email of the contact associated with the order',
          jsonSchemaExamples: ['example@brevo.com'],
        }),
      ),
      ext_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ext_id associated with the order',
          jsonSchemaExamples: ['ext_id_1'],
        }),
      ),
      loyalty_subscription_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'loyalty_subscription_id associated with the order',
          jsonSchemaExamples: ['loyalty_id_1'],
        }),
      ),
      phone_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Phone number of the contact associated with the order',
          jsonSchemaExamples: ['01559 032133'],
        }),
      ),
    }).annotate({ description: 'Identifies the contact associated with the order.' }),
  ),
  metaInfo: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Boolean]),
    ).annotate({
      description:
        'Meta data of order to store additional detail such as custom message, customer type, source.',
      jsonSchemaExamples: [
        { customer_loyalty_tier: 'Gold', gift_message: 'Happy Birthday!', order_source: 'Website' },
      ],
    }),
  ),
  products: Schema.Array(
    Schema.Struct({
      price: Schema.Number.annotate({
        description: 'The price of a unit of product',
        jsonSchemaExamples: [99.99],
      }),
      productId: Schema.String.annotate({
        description: 'ID of the product.',
        jsonSchemaExamples: ['P1'],
      }),
      variantId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product ID of the red color shirts.',
          jsonSchemaExamples: ['P100'],
        }),
      ),
      quantity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            '**Required if quantityFloat is empty.**\n\nNumber of product units added to the cart (whole numbers only, e.g., 10)\n',
          jsonSchemaExamples: [10],
        }),
      ),
      quantityFloat: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            '**Required if quantity is empty.**\n\nNumber of product units added to the cart(supports decimals, e.g., 20.52)\n',
          jsonSchemaExamples: [20.52],
        }),
      ),
    }).annotate({ description: 'Details for the Products in an order.' }),
  ),
  status: Schema.String.annotate({
    description: 'State of the order.',
    jsonSchemaExamples: ['completed'],
  }),
  storeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of store where the order is placed',
      jsonSchemaExamples: ['ST-21'],
    }),
  ),
  updatedAt: Schema.String.annotate({
    description:
      'Event updated UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when the status of the order is actually changed/updated.',
    jsonSchemaExamples: ['2021-07-30T10:59:23.383Z'],
  }),
}).annotate({ identifier: 'order' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const CartSchema = Schema.Struct({
  currency: Schema.Literal('EUR').annotate({
    description: 'Currency code for the payment amount.\n',
    jsonSchemaExamples: ['EUR'],
  }),
  specificAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Payment amount, in cents. e.g. if you want to request €12.00, then the amount in cents is 1200.\n',
      jsonSchemaExamples: [1200],
    }),
})
  .annotate({ description: 'Specify the payment currency and amount.\n' })
  .annotate({ identifier: 'cart' })

export type Cart = Schema.Schema.Type<typeof CartSchema>

export const ConfigurationSchema = Schema.Struct({
  customSuccessUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
    {
      description: 'Absolute URL of the custom success page.\n',
      jsonSchemaExamples: ['https://my-company.com/payment-success'],
    },
  ),
})
  .annotate({
    description:
      'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
  })
  .annotate({ identifier: 'configuration' })

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const NotificationSchema = Schema.Struct({
  channel: Schema.Literal('email').annotate({
    description: 'Channel used to send the notifications.\n',
    jsonSchemaExamples: ['email'],
  }),
  text: Schema.String.annotate({
    description:
      'Use this field if you want to give more context to your contact about the payment request.\n',
    jsonSchemaExamples: ['Please pay for your yoga class.'],
  }),
})
  .annotate({
    description:
      'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
  })
  .annotate({ identifier: 'notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const GetProductDetailsSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Brand of the product', jsonSchemaExamples: ['Adidas'] }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Category ID-s of the product' }),
  ),
  createdAt: Schema.String.annotate({
    description: 'Creation UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'Description of the product',
      jsonSchemaExamples: ['Shoes for sports'],
    }),
  ),
  id: Schema.String.annotate({
    description: 'Product ID for which you requested the details',
    jsonSchemaExamples: ['P11'],
  }),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute URL to the cover image of the product',
      jsonSchemaExamples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
    }),
  ),
  isDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Product deleted from the shop's database but not from Brevo",
      jsonSchemaExamples: [true],
    }),
  ),
  metaInfo: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Meta data of product such as description, vendor, producer, stock level, etc.',
      jsonSchemaExamples: [{ brand: 'addidas', description: 'Shoes for sports' }],
    }),
  ),
  modifiedAt: Schema.String.annotate({
    description: 'Last modification UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the product for which you requested the details',
    jsonSchemaExamples: ['Iphone 11'],
  }),
  parentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Parent product id of the product' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Price of the product' }),
  ),
  alternativePrice: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Alternative price of the product' }),
  ),
  s3Original: Schema.optionalKey(
    Schema.String.annotate({ description: 'S3 url of original image' }),
  ),
  s3ThumbAnalytics: Schema.String.annotate({
    description: 'S3 thumbnail url of original image in 120x120 dimension for analytics section',
  }),
  s3ThumbEditor: Schema.String.annotate({
    description: 'S3 thumbnail url of original image in 600x400 dimension for editor section',
  }),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product identifier from the shop' }),
  ),
  stock: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Current stock value of the product from the shop's database",
      jsonSchemaExamples: [100],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the product',
      jsonSchemaExamples: ['http://mydomain.com/product/electronics/product1'],
    }),
  ),
}).annotate({ identifier: 'getProductDetails' })

export type GetProductDetails = Schema.Schema.Type<typeof GetProductDetailsSchema>

export const GetEventsListSchema = Schema.Struct({
  events: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        contact_id: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contact ID associated with the event' }),
        ),
        event_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date and time of the event' }),
        ),
        event_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the event' }),
        ),
        event_filter_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter ID of the event' }),
        ),
        object_type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Object type associated with the event' }),
        ),
        event_properties: Schema.optionalKey(
          Schema.Unknown.annotate({ description: 'Event-level custom properties' }),
        ),
        contact_properties: Schema.optionalKey(
          Schema.Unknown.annotate({ description: 'Contact-level properties at time of event' }),
        ),
      }),
    ).annotate({ description: 'List of matching events ordered by event_date descending' }),
  ),
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total count of events matching the filters (use for pagination)' }),
})
  .annotate({
    description: 'Response containing a list of events and the total count for pagination',
  })
  .annotate({ identifier: 'getEventsList' })

export type GetEventsList = Schema.Schema.Type<typeof GetEventsListSchema>

export const BatchAcceptedResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Confirmation message indicating the batch was accepted',
    jsonSchemaExamples: ['Batch accepted. Valid events have been added to the processing queue.'],
  }),
  count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of events queued for processing',
    jsonSchemaExamples: [7],
  }),
})
  .annotate({
    description: 'Response returned when all events in the batch are accepted for async processing',
  })
  .annotate({ identifier: 'batchAcceptedResponse' })

export type BatchAcceptedResponse = Schema.Schema.Type<typeof BatchAcceptedResponseSchema>

export const BatchEventsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({ description: 'Status of the batch request' }),
  total_events: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of events submitted in the batch',
  }),
  successful_events: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of events that were successfully processed',
  }),
  failed_events: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of events that failed to be processed',
  }),
  errors: Schema.Array(
    Schema.Struct({
      eventIndex: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'Index positions (0-based) of the events that caused the error',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the error' }),
      ),
    }),
  ).annotate({ description: 'List of errors for the failed events' }),
})
  .annotate({ description: 'Response returned when a batch of events is processed' })
  .annotate({ identifier: 'batchEventsResponse' })

export type BatchEventsResponse = Schema.Schema.Type<typeof BatchEventsResponseSchema>

export const BalanceDefinitionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the balance definition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the balance definition.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of the balance definition.' }),
  ),
  imageRef: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Optional image reference URL.',
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Additional metadata for the balance definition.',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals([
      'POINTS',
      'EUR',
      'USD',
      'MXN',
      'GBP',
      'INR',
      'CAD',
      'SGD',
      'RON',
      'JPY',
      'MYR',
      'CLP',
      'PEN',
      'MAD',
      'AUD',
      'CHF',
      'BRL',
    ]).annotate({ description: 'Unit of balance measurement.' }),
  ),
  minAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Minimum allowable balance.' }),
  ),
  maxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum allowable balance.' }),
  ),
  maxCreditAmountLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum credit allowed per operation.' }),
  ),
  maxDebitAmountLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum debit allowed per operation.' }),
  ),
  balanceOptionAmountOvertakingStrategy: Schema.optionalKey(
    Schema.Literals(['strict', 'partial']).annotate({
      description:
        'Partial enables partial credit of balance if maximum balance limit is reached. Strict enables rejection of a transaction if it will breach the max balance limit.',
    }),
  ),
  balanceOptionCreditRounding: Schema.optionalKey(
    Schema.Literals(['lower', 'upper', 'natural']).annotate({
      description: 'Rounding strategy for credit transactions.',
    }),
  ),
  balanceOptionDebitRounding: Schema.optionalKey(
    Schema.Literals(['lower', 'upper', 'natural']).annotate({
      description: 'Rounding strategy for debit transactions.',
    }),
  ),
  balanceAvailabilityDurationValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of time units before the balance expires.',
    }),
  ),
  balanceAvailabilityDurationUnit: Schema.optionalKey(
    Schema.Literals(['day', 'week', 'month', 'year']).annotate({
      description: 'Unit of time for the balance availability duration.',
    }),
  ),
  balanceAvailabilityDurationModifier: Schema.optionalKey(
    Schema.Literals(['noModification', 'startOfPeriod', 'endOfPeriod']).annotate({
      description:
        'Modifier for balance availability duration. startOfPeriod causes expiry at the start of the period, endOfPeriod at the end. noModification uses the exact duration from the credit date.',
    }),
  ),
  balanceExpirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fixed expiration date in dd/mm format. The balance expires when this date next appears in the calendar. Only one of balanceExpirationDate or balance availability duration fields can be used.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of balance definition creation.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the last update.' }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of balance definition deletion (nullable).' }),
  ),
}).annotate({ identifier: 'balanceDefinition' })

export type BalanceDefinition = Schema.Schema.Type<typeof BalanceDefinitionSchema>

export const BalanceLimitSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the balance limit.',
    }),
  ),
  balanceDefinitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Balance definition ID.' }),
  ),
  transactionType: Schema.optionalKey(
    Schema.Literals(['credit', 'debit']).annotate({
      description: 'Specifies whether the limit applies to credit or debit transactions.',
    }),
  ),
  constraintType: Schema.optionalKey(
    Schema.Literals(['transaction', 'amount']).annotate({
      description: 'Defines the type of constraint (transaction count or amount).',
    }),
  ),
  durationValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of time units the balance limit applies to.',
    }),
  ),
  durationUnit: Schema.optionalKey(
    Schema.Literals(['hour', 'day', 'week', 'month', 'year']).annotate({
      description: 'Time unit for the balance limit.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum allowed value for the defined constraint.',
    }),
  ),
  slidingSchedule: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the limit resets periodically based on a sliding schedule.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of when the balance limit was created.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the last update to the balance limit.' }),
  ),
}).annotate({ identifier: 'balanceLimit' })

export type BalanceLimit = Schema.Schema.Type<typeof BalanceLimitSchema>

export const TransactionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier (UUID) of the transaction.',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The transaction amount.' }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The contact's total balance for this balance definition after the transaction was applied. Only returned when the transaction actually updated the balance (i.e. it was completed or auto-completed).",
    }),
  ),
  transactionType: Schema.optionalKey(
    Schema.Literals(['credit', 'debit']).annotate({ description: 'The type of the transaction.' }),
  ),
  meta: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Optional metadata associated with the transaction.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'completed', 'rejected', 'cancelled', 'expired']).annotate({
      description: 'The current status of the transaction.',
    }),
  ),
  loyaltyProgramId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier (UUID) of the associated loyalty program.',
    }),
  ),
  balanceDefinitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier (UUID) of the associated balance definition.',
    }),
  ),
  contactId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unique identifier of the contact associated with the transaction.',
      }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Optional timestamp indicating when the transaction event occurred (ISO 8601 format).',
    }),
  ),
  rejectReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason for rejection if the transaction was declined (nullable).',
    }),
  ),
  rejectedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the transaction was rejected (nullable).' }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiry date of the transaction (nullable).' }),
  ),
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the transaction was completed (nullable).' }),
  ),
  cancelledAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the transaction was canceled (nullable).' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the transaction was created.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the transaction was last updated.' }),
  ),
})
  .annotate({
    description: 'Represents a transaction involving a balance, including status and timestamps.',
  })
  .annotate({ identifier: 'transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const LoyaltyProgramSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Loyalty Program unique identifier.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Loyalty Program name.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Loyalty Program description.' }),
  ),
  meta: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Loyalty Program metadata.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['inactive', 'active', 'draft']).annotate({
      description: 'Current state of the loyalty program.',
    }),
  ),
  subscriptionPoolId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Loyalty Program subscription pool ID.',
    }),
  ),
  subscriptionGeneratorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Loyalty Program subscription generator ID.',
    }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subscription code pattern.' }),
  ),
  codeCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of available subscription codes.' }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Associated document identifier.',
    }),
  ),
  birthdayAttribute: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact attribute name used for birthday tracking.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the loyalty program was created.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the loyalty program was last modified.' }),
  ),
}).annotate({ identifier: 'loyaltyProgram' })

export type LoyaltyProgram = Schema.Schema.Type<typeof LoyaltyProgramSchema>

export const RedeemSchema = Schema.Struct({
  cancelledAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the redemption was cancelled' }),
  ),
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the redemption was completed' }),
  ),
  contactId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unique identifier for the contact' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the redemption was created' }),
  ),
  debitTransactionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the debit transaction',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the redemption expires' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the redemption',
    }),
  ),
  loyaltyProgramId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the loyalty program',
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Additional metadata associated with the redemption',
    }),
  ),
  rejectReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for rejection if the redemption was rejected' }),
  ),
  rejectedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the redemption was rejected' }),
  ),
  rewardAttributionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the reward attribution',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current status of the redemption' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the redemption was last updated' }),
  ),
}).annotate({ identifier: 'redeem' })

export type Redeem = Schema.Schema.Type<typeof RedeemSchema>

type NodeResponseType = {
  args?: readonly NodeResponseType[]
  array?: readonly NodeResponseType[]
  boolean?: boolean
  description?: string
  float?: number
  int?: number
  op?: string
  string?: string
}

export const NodeResponseSchema: Schema.Codec<NodeResponseType, unknown> = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => NodeResponseSchema)).annotate({
      description: 'array[object]',
    }),
  ),
  array: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => NodeResponseSchema)).annotate({
      description: 'Array values for rule definition',
    }),
  ),
  boolean: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean values for rule definition' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for rule definition' }),
  ),
  float: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Float values for rule definition' }),
  ),
  int: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'int64' }),
  ),
  op: Schema.optionalKey(
    Schema.String.annotate({ description: 'Operator selected for rule definition' }),
  ),
  string: Schema.optionalKey(
    Schema.String.annotate({ description: 'Boolean values for rule definition' }),
  ),
}).annotate({ identifier: 'nodeResponse' })

export type NodeResponse = Schema.Schema.Type<typeof NodeResponseSchema>

type ValueResponseType = {
  array?: readonly ValueResponseType[]
  boolean?: boolean
  contactProperty?: string
  date?: string
  eventProperty?: string
  expression?: Schema.Schema.Type<typeof NodeResponseSchema>
  number?: number
  string?: string
}

export const ValueResponseSchema: Schema.Codec<ValueResponseType, unknown> = Schema.Struct({
  array: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ValueResponseSchema)).annotate({
      description: 'Array values to define the rule',
    }),
  ),
  boolean: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean values for rule definition' }),
  ),
  contactProperty: Schema.optionalKey(Schema.String.annotate({ description: 'string' })),
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Selected date for rule definition' }),
  ),
  eventProperty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Selected event property for rule definition' }),
  ),
  expression: Schema.optionalKey(
    NodeResponseSchema.annotate({ description: 'Created expression for rule definition' }),
  ),
  number: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Boolean values for rule definition' }),
  ),
  string: Schema.optionalKey(
    Schema.String.annotate({ description: 'String values for rule definition' }),
  ),
}).annotate({ identifier: 'valueResponse' })

export type ValueResponse = Schema.Schema.Type<typeof ValueResponseSchema>

type RuleConditionResponseType = {
  and?: readonly RuleConditionResponseType[]
  lhs?: Schema.Schema.Type<typeof ValueResponseSchema>
  op?: string
  or?: readonly RuleConditionResponseType[]
  rhs?: Schema.Schema.Type<typeof ValueResponseSchema>
}

export const RuleConditionResponseSchema: Schema.Codec<RuleConditionResponseType, unknown> =
  Schema.Struct({
    and: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => RuleConditionResponseSchema)).annotate({
        description: 'Metric to indicate AND between rules',
      }),
    ),
    lhs: Schema.optionalKey(ValueResponseSchema.annotate({ description: 'Condition of the rule' })),
    op: Schema.optionalKey(
      Schema.String.annotate({ description: 'Selected operator for the rule' }),
    ),
    or: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => RuleConditionResponseSchema)).annotate({
        description: 'Metric to indicate OR between rules',
      }),
    ),
    rhs: Schema.optionalKey(ValueResponseSchema.annotate({ description: 'Action of the rule' })),
  }).annotate({ identifier: 'ruleConditionResponse' })

export type RuleConditionResponse = Schema.Schema.Type<typeof RuleConditionResponseSchema>

export const TierGroupSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the tier group was created' }),
  ),
  downgradeStrategy: Schema.Literals(['real_time', 'membership_anniversary', 'tier_anniversary'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('real_time')))
    .annotate({
      description:
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
    }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Tier group unique identifier' }),
  ),
  loyaltyProgramId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Associated loyalty program Id' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Tier group name' })),
  tierOrder: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Order of the tiers in the group in ascending order',
      jsonSchemaExamples: [[]],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the tier group was last updated' }),
  ),
  upgradeStrategy: Schema.Literals(['real_time', 'membership_anniversary', 'tier_anniversary'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('real_time')))
    .annotate({
      description:
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
    }),
  upgradeSchedule: Schema.optionalKey(
    Schema.Struct({
      strategy: Schema.optionalKey(
        Schema.String.annotate({ description: 'Schedule strategy type.' }),
      ),
      durationValue: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Duration value for the schedule.',
        }),
      ),
      durationUnit: Schema.optionalKey(
        Schema.Literals(['day', 'week', 'month', 'year']).annotate({
          description: 'Duration unit for the schedule.',
        }),
      ),
      durationModifier: Schema.optionalKey(
        Schema.Literals(['start_of_period', 'end_of_period']).annotate({
          description: 'Modifier for the duration.',
        }),
      ),
      scheduledDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Scheduled date in DD/MM format.' }),
      ),
    }).annotate({ description: 'Schedule configuration for tier upgrades.' }),
  ),
  downgradeSchedule: Schema.optionalKey(
    Schema.Struct({
      strategy: Schema.optionalKey(
        Schema.String.annotate({ description: 'Schedule strategy type.' }),
      ),
      durationValue: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Duration value for the schedule.',
        }),
      ),
      durationUnit: Schema.optionalKey(
        Schema.Literals(['day', 'week', 'month', 'year']).annotate({
          description: 'Duration unit for the schedule.',
        }),
      ),
      durationModifier: Schema.optionalKey(
        Schema.Literals(['start_of_period', 'end_of_period']).annotate({
          description: 'Modifier for the duration.',
        }),
      ),
      scheduledDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Scheduled date in DD/MM format.' }),
      ),
    }).annotate({ description: 'Schedule configuration for tier downgrades.' }),
  ),
}).annotate({ identifier: 'tierGroup' })

export type TierGroup = Schema.Schema.Type<typeof TierGroupSchema>

export const TierSchema = Schema.Struct({
  accessConditions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        balanceDefinitionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Balance definition identifier',
          }),
        ),
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        minimumValue: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Minimum value required to access this tier',
          }),
        ),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ).annotate({ description: 'Conditions required to access this tier' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  groupId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Associated group Id' }),
  ),
  imageRef: Schema.optionalKey(Schema.String.annotate({ description: 'Tier image reference' })),
  loyaltyProgramId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Associated loyalty program Id' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Tier name' })),
  tierId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Tier id' }),
  ),
  tierRewards: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        rewardId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Reward to be attributed on tier assignment',
          }),
        ),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ).annotate({ description: 'Rewards associated with this tier' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'tier' })

export type Tier = Schema.Schema.Type<typeof TierSchema>

export const WalletPassInstallUrlSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
    jsonSchemaExamples: ['https://wallet.brevo.com/pass/eyJhbGciOiJ...'],
  }),
}).annotate({ identifier: 'walletPassInstallUrl' })

export type WalletPassInstallUrl = Schema.Schema.Type<typeof WalletPassInstallUrlSchema>

export const WalletPassRedeemRequestSchema = Schema.Struct({
  amountSpent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
      jsonSchemaExamples: [45.99],
    }),
  ),
  customData: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
      jsonSchemaExamples: [{ register_id: 'POS-12', cashier: 'Alice' }],
    }),
  ),
  eventTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
      jsonSchemaExamples: ['Summer2026'],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
      jsonSchemaExamples: ['Mall of America, Minneapolis'],
    }),
  ),
}).annotate({ identifier: 'walletPassRedeemRequest' })

export type WalletPassRedeemRequest = Schema.Schema.Type<typeof WalletPassRedeemRequestSchema>

export const WalletPassRedeemResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Human-readable confirmation message.',
    jsonSchemaExamples: ['Installation redeemed successfully'],
  }),
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the scan/redemption was recorded.',
    jsonSchemaExamples: [true],
  }),
}).annotate({ identifier: 'walletPassRedeemResponse' })

export type WalletPassRedeemResponse = Schema.Schema.Type<typeof WalletPassRedeemResponseSchema>

export const AutomationWorkflowDefinitionSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the automation' }),
  name: Schema.String.annotate({ description: 'Name of the automation' }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal description of the automation, when it has one',
    }),
  ),
  version: Schema.String.annotate({
    description:
      'Identifies the current content of the automation; `PUT /automation/workflows/{workflowId}` needs it',
  }),
  status: Schema.Literals(['active', 'pause', 'inactive']).annotate({
    description: 'active, pause, or inactive (a draft or a stopped automation)',
  }),
  editor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Editor the automation was built with' }),
  ),
  editor_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link that opens the automation in the Brevo automation editor; left out when not available',
    }),
  ),
  triggers: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Trigger id. Send it back as the trigger's `id` in `PUT /automation/workflows/{workflowId}` to keep the trigger.",
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Trigger type; `custom_event` for a custom event, whatever editor made it',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({ description: 'Where the event comes from, for example custom' }),
      ),
      reentry: Schema.optionalKey(
        Schema.Struct({
          allowed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'False: each contact runs the workflow at most once, ever',
            }),
          ),
          delay: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Minimum time before a contact can enter again, ISO 8601; left out when none',
            }),
          ),
        }).annotate({
          description:
            'Whether a contact can enter the automation again. The same for every trigger of the workflow.',
        }),
      ),
      event_name: Schema.optionalKey(
        Schema.String.annotate({ description: "custom_event only. The custom event's name." }),
      ),
      lists: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Lists that start the automation, each `{"id", "name"}`',
        }),
      ),
      segment: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The segment `{"id", "name"}`' }),
      ),
      schedule: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'When the trigger runs, as written to `POST /automation/workflows` (day_of_week is ISO, 1=Monday ... 7=Sunday)',
        }),
      ),
      attribute: Schema.optionalKey(
        Schema.String.annotate({ description: 'anniversary only. The date attribute.' }),
      ),
      when: Schema.optionalKey(
        Schema.String.annotate({
          description: 'anniversary only. same_day, before_the_date or after_the_date.',
        }),
      ),
      offset: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'anniversary only. `{"duration", "unit"}`.' }),
      ),
      incomplete: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'True when the trigger was saved in the editor without its required choice (a custom event with no event, a list trigger with no list). It starts nothing, and the workflow cannot be edited through the API until it is completed in the editor.',
        }),
      ),
    }),
  ).annotate({
    description:
      'Entry triggers, each with `id`, `type`, `source` and `reentry` `{"allowed", "delay"}`, plus the trigger\'s settings with the same names as in `POST /automation/workflows`, when they are stored: `lists` [`{"id", "name"}`], `segment` `{"id", "name"}`, `schedule` `{"time", "timezone", "interval", "day_of_week", ...}`, `attribute`, `when` and `offset` `{"duration", "unit"}` for anniversary, `event_name` for a custom event. A custom event trigger has type `custom_event`, whatever editor made it. A setting that is not stored is left out.\n',
  }),
  steps: Schema.Array(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Step id assigned by Brevo',
      }),
      type: Schema.String.annotate({
        description:
          'Step type. Besides the types `POST /automation/workflows` accepts, the read view returns the types set in the Brevo editor: wait_until_event, conditional_split, smart_split, send_whatsapp, send_push, notify_by_email, send_one_to_one_email, assign_user, update_company_attribute, create_task, create_deal, duplicate_deal, update_deal_attribute, and `other` for any other type. More types may be added.',
      }),
      next: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Id of the step that runs after this one; null at the end of a path, and for a step that branches',
      }),
    }),
  ).annotate({
    description:
      'Steps in path order, each with `id`, `type` and `next` (the following step id, or null). A delay reads back as `wait` `{"mode", "duration"}`; an email, SMS, WhatsApp or push message as `message` `{"channel", "template_id"}`, and an email `message` also has `template_name` and `subject`, the name and subject of the template the step sends (its copy; left out when the template is missing), and `source_template_id` when known. Conditions and splits carry their branches, and their own `next` is null. A `percentage_split` reads back both as `split.variants` and as a `percentage_split` object, in the shape create and update take. The settings of a step are in the object named after its type, with the same names as in `POST /automation/workflows`, when they are stored: `add_to_list` and `remove_from_list` `{"lists"}`, `update_contact_attribute` `{"attribute", "action", "type", "value", "index", "date_mode", "operation"}`, `call_webhook` `{"url", "include_contact_attributes", "include_event_data"}`, `send_sms` `{"sender", "content" or "template_id", "sms_type", "send_window", "event_data", ...}`, `send_email` `{"tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` next to its `message`, `blocklist_contact` `{"scope", "senders"}`, `delete_contact` `{}`, `start_another_workflow` `{"workflow_id", "step_id", "workflow_name", "step_name"}` and `go_to_step` `{"step"}`. Webhook auth and headers are never returned, and a webhook `url` reads back as its origin only (`https://host`): its path and query can hold a secret. A setting that is not stored is left out.\n',
  }),
})
  .annotate({
    description: 'An automation workflow as `GET /automation/workflows/{workflowId}` returns it',
  })
  .annotate({ identifier: 'automationWorkflowDefinition' })

export type AutomationWorkflowDefinition = Schema.Schema.Type<
  typeof AutomationWorkflowDefinitionSchema
>

export const AutomationWorkflowEditableSchema = Schema.Struct({
  version: Schema.String.annotate({
    description: "The workflow's current version, also inside `request`",
  }),
  request: Schema.Unknown.annotate({
    description:
      "The body of `PUT /automation/workflows/{workflowId}`, with `version`, ready to edit. It keeps each send_email step's source `template_id`, so sending it back unchanged keeps the step's copy of the template.",
  }),
  templates: Schema.Record(
    Schema.String,
    Schema.Struct({
      template_id: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'The template the step sends (its copy)' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Left out when the template is missing' }),
      ),
      subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'Left out when the template is missing' }),
      ),
      source_template_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The template it was copied from, when known',
        }),
      ),
    }),
  ).annotate({
    description: 'For each send_email step, keyed by its id in `request`: the email it sends',
  }),
  unsupported: Schema.Array(
    Schema.Struct({
      kind: Schema.optionalKey(
        Schema.String.annotate({ description: 'trigger, step, condition or workflow' }),
      ),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      type: Schema.optionalKey(Schema.String),
      reason: Schema.optionalKey(Schema.String),
    }),
  ).annotate({
    description:
      'Parts of the workflow the API cannot express. When not empty, the workflow can only be edited in the Brevo automation editor.',
  }),
  preserved: Schema.Struct({
    conditions: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          kind: Schema.optionalKey(Schema.Literals(['exit', 'reset'])),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: "The condition's stored event name" }),
          ),
        }),
      ).annotate({ description: 'Exit and reset conditions of the workflow' }),
    ),
    settings: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path of the trigger or step in `request`, for example steps[2]',
            }),
          ),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ).annotate({
        description: 'For each trigger or step of `request`, the stored settings it does not show',
      }),
    ),
  }).annotate({
    description: 'Stored settings that `request` does not show and that an update keeps',
  }),
})
  .annotate({
    description: 'An automation workflow as an editable body, returned with `format=request`',
  })
  .annotate({ identifier: 'automationWorkflowEditable' })

export type AutomationWorkflowEditable = Schema.Schema.Type<typeof AutomationWorkflowEditableSchema>

export const AutomationChannelMetricsSchema = Schema.Struct({
  sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1480] }),
  ),
  delivered: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1461] }),
  ),
  deliverability_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.9872] }),
  ),
  opens: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  unique_opens: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  open_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.4127] }),
  ),
  clicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  unique_clicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  click_through_rate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  click_to_open_rate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  soft_bounces: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hard_bounces: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  unsubscribes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  unsubscribe_rate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  spam_complaints: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  spam_complaint_rate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  untrackable_contacts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Contacts whose opens cannot be tracked (email only)',
    }),
  ),
})
  .annotate({
    description:
      'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
  })
  .annotate({ identifier: 'automationChannelMetrics' })

export type AutomationChannelMetrics = Schema.Schema.Type<typeof AutomationChannelMetricsSchema>

export const AutomationWorkflowMetricsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID of the automation workflow', jsonSchemaExamples: [1271] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the automation workflow',
      jsonSchemaExamples: ['Welcome series'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'pause', 'inactive']).annotate({
      description: 'Current status of the workflow',
      jsonSchemaExamples: ['active'],
    }),
  ),
  date_range: Schema.optionalKey(
    Schema.Struct({
      period: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The `date_range` preset used, `custom` for `from_date` and `to_date`, or `all_time` when neither was given',
          jsonSchemaExamples: ['last_30_days'],
        }),
      ),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Start of the range, UTC (`YYYY-MM-DDThh:mm:ssZ`). For `all_time`, 15 minutes before the workflow was created.',
        }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'End of the range, UTC. For a preset or `all_time`, when the request was served; for a `to_date` given as a date, 23:59:59 that day.',
        }),
      ),
    }).annotate({ description: 'The date range the metrics cover' }),
  ),
  throughput: Schema.optionalKey(
    Schema.Struct({
      started: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Contacts that started the workflow',
          jsonSchemaExamples: [1520],
        }),
      ),
      finished: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Contacts that reached the end of the workflow',
          jsonSchemaExamples: [1302],
        }),
      ),
      suspended: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Contacts that left the workflow before its end',
          jsonSchemaExamples: [12],
        }),
      ),
      active_now: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [206] }),
          ),
          as_of: Schema.optionalKey(
            Schema.String.annotate({ description: 'When the count was taken' }),
          ),
        }).annotate({ description: 'Contacts in the workflow when the request was served' }),
      ),
      entry_breakdown: Schema.optionalKey(
        Schema.Struct({
          through_displayed_triggers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          through_deleted_triggers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }).annotate({
          description:
            'Contacts that started the workflow through the triggers it has now, and through triggers that were deleted since',
        }),
      ),
    }).annotate({
      description: 'Contacts over the date range, except `active_now`, which is a snapshot',
    }),
  ),
  conversions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Currency of `revenue`',
            jsonSchemaExamples: ['EUR'],
          }),
        ),
        events: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of the conversion event',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the conversion event',
                  jsonSchemaExamples: ['Order completed'],
                }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of conversions',
                }),
              ),
              revenue: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Revenue of the conversions' }),
              ),
            }),
          ),
        ),
      }),
    ).annotate({
      description:
        "Conversion events attributed to the workflow's message steps, each summed over the steps. `null` when the workflow has no conversion data, or conversion tracking is not enabled for the account.",
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Record(Schema.String, AutomationChannelMetricsSchema).annotate({
      description:
        'Message metrics summed per channel, keyed by channel (`email`, `sms`, `whatsapp`, `push`). Only the channels the workflow sends through are present.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the step' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of the step',
            jsonSchemaExamples: ['send_email'],
          }),
        ),
        channel: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Channel of a message step (`email`, `sms`, `whatsapp` or `push`), `null` otherwise',
          }),
        ),
        contacts: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Contacts that went through the step over the date range',
          }),
        ),
        metrics: Schema.optionalKey(
          Schema.NullOr(AutomationChannelMetricsSchema).annotate({
            description: 'Message metrics of a message step, `null` otherwise',
          }),
        ),
      }),
    ).annotate({ description: 'Only with `include=steps`. Every step of the workflow, in order.' }),
  ),
}).annotate({ identifier: 'automationWorkflowMetrics' })

export type AutomationWorkflowMetrics = Schema.Schema.Type<typeof AutomationWorkflowMetricsSchema>

export const GetExtendedCampaignOverviewSchema = Schema.Struct({
  ...Schema.Struct({
    attachmentFile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Url of the attachment file. Only available if the campaign has an attachment.',
        jsonSchemaExamples: ['http://mydomain.com/campaign/attachment/file.pdf'],
      }),
    ),
    abTesting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Status of A/B Test for the campaign. abTesting = false means it is disabled, & abTesting = true means it is enabled.',
        jsonSchemaExamples: [true],
      }),
    ),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID of the campaign', jsonSchemaExamples: [12] }),
    name: Schema.String.annotate({
      description: 'Name of the campaign',
      jsonSchemaExamples: ['EN - Sales Summer 2017'],
    }),
    previewText: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Preview text or preheader of the email campaign',
        jsonSchemaExamples: ['Thanks for your order!'],
      }),
    ),
    scheduledAt: Schema.optionalKey(
      Schema.String.annotate({
        description: 'UTC date-time on which campaign is scheduled (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
      }),
    ),
    sendAtBestTime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'It is true if you have chosen to send your campaign at best time, otherwise it is false',
        jsonSchemaExamples: [true],
      }),
    ),
    splitRule: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The size of your ab-test groups. Only available if `abTesting` flag of the campaign is `true`',
        jsonSchemaExamples: [25],
      }),
    ),
    status: Schema.Literals([
      'draft',
      'sent',
      'archive',
      'queued',
      'suspended',
      'in_process',
      'in_review',
      'cancelling',
      'cancelled',
    ]).annotate({ description: 'Status of the campaign', jsonSchemaExamples: ['sent'] }),
    subject: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Subject of the campaign. Only available if `abTesting` flag of the campaign is `false`',
        jsonSchemaExamples: ['20% OFF for 2017 Summer Sales'],
      }),
    ),
    subjectA: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Subject A of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
        jsonSchemaExamples: ['Discover the New Collection!'],
      }),
    ),
    subjectB: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Subject B of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
        jsonSchemaExamples: ['Want to discover the New Collection?'],
      }),
    ),
    type: Schema.Literals(['classic', 'trigger']).annotate({
      description: 'Type of campaign',
      jsonSchemaExamples: ['classic'],
    }),
    winnerCriteria: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Criteria for the winning version. Only available if `abTesting` flag of the campaign is `true`',
        jsonSchemaExamples: ['open'],
      }),
    ),
    winnerDelay: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The duration of the test in hours at the end of which the winning version will be sent. Only available if `abTesting` flag of the campaign is `true`',
        jsonSchemaExamples: [50],
      }),
    ),
  }).fields,
  ...Schema.Struct({
    attachmentUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL of the attachment file associated with the campaign. Empty string if no attachment is present.',
        jsonSchemaExamples: ['https://attachment.domain.com/file.pdf'],
      }),
    ),
    createdAt: Schema.String.annotate({
      description: 'Creation UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
    }),
    emailExpirationDate: Schema.optionalKey(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Duration of the email expiry', jsonSchemaExamples: [30] }),
        ),
        unit: Schema.optionalKey(
          Schema.Literals(['days', 'weeks', 'months']).annotate({
            description: 'Unit of the duration',
            jsonSchemaExamples: ['weeks'],
          }),
        ),
      }).annotate({
        description:
          'Expiration date configuration for the email campaign, if set. Contains the duration and unit of the email expiry.',
      }),
    ),
    footer: Schema.String.annotate({
      description: 'Footer of the campaign',
      jsonSchemaExamples: ['[DEFAULT_FOOTER]'],
    }),
    header: Schema.String.annotate({
      description: 'Header of the campaign',
      jsonSchemaExamples: ['[DEFAULT_HEADER]'],
    }),
    htmlContent: Schema.String.annotate({
      description: 'HTML content of the campaign',
      jsonSchemaExamples: ['This is my HTML Content'],
    }),
    inlineImageActivation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email.',
        jsonSchemaExamples: [true],
      }),
    ),
    mirrorActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
        jsonSchemaExamples: [true],
      }),
    ),
    modifiedAt: Schema.String.annotate({
      description: 'UTC date-time of last modification of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
    }),
    recurring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'FOR TRIGGER ONLY ! Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times',
        jsonSchemaExamples: [true],
      }),
    ),
    replyTo: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Email defined as the "Reply to" of the campaign',
      jsonSchemaExamples: ['replyto@domain.com'],
    }),
    returnBounce: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Total number of non-delivered campaigns for a particular campaign id.',
          jsonSchemaExamples: [5],
        }),
    ),
    sender: Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Sender email of the campaign',
          jsonSchemaExamples: ['marketing@mycompany.com'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Sender id of the campaign', jsonSchemaExamples: [43] }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Sender name of the campaign',
          jsonSchemaExamples: ['Marketing'],
        }),
      ),
    }),
    sentDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Sent UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if 'status' of the campaign is 'sent'",
        jsonSchemaExamples: ['2018-12-01T16:30:00Z'],
      }),
    ),
    shareLink: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Link to share the campaign on social media. For trigger campaigns, this returns a descriptive message instead of a URL. For classic campaigns that have not been sent, this also returns a descriptive message.',
        jsonSchemaExamples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
      }),
    ),
    tag: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Tag of the campaign',
        jsonSchemaExamples: ['Newsletter'],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of tags of the campaign',
        jsonSchemaExamples: [['tag1', 'tag2']],
      }),
    ),
    testSent: Schema.Boolean.annotate({
      description:
        'Retrieved the status of test email sending. (true=Test email has been sent  false=Test email has not been sent)',
      jsonSchemaExamples: [true],
    }),
    toField: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Customisation of the "to" field of the campaign',
        jsonSchemaExamples: ['{FNAME} {LNAME}'],
      }),
    ),
    utmCampaignValue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The utm_campaign value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the campaign name if neither is configured. Only returned when UTM tracking is enabled on the campaign.",
        jsonSchemaExamples: ['NL_05_2017'],
      }),
    ),
    utmContent: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The utm_content value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
        jsonSchemaExamples: ['hero_button'],
      }),
    ),
    utmID: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            "Legacy numeric utm_id value applied to the campaign's tracking links. Present only when UTM tracking is enabled on the campaign and the resolved utm_id is numeric (typically the campaign's ID). For customer-supplied non-numeric values (for example `promo_042`), read `utmId` (string) instead. Kept for backward compatibility.",
          jsonSchemaExamples: [10],
        }),
    ),
    utmId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The utm_id value applied to the campaign's tracking links, returned verbatim as a string. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels. Preferred field for new consumers — covers both numeric IDs and customer-supplied non-numeric strings.",
        jsonSchemaExamples: ['promo_042'],
      }),
    ),
    utmMedium: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The utm_medium value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the default `email` if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
        jsonSchemaExamples: ['email'],
      }),
    ),
    utmSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The utm_source value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the account default (`brevo` or `sendinblue`) if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
        jsonSchemaExamples: ['brevo'],
      }),
    ),
    utmTerm: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The utm_term value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
        jsonSchemaExamples: ['summer_sale'],
      }),
    ),
  }).fields,
}).annotate({ identifier: 'getExtendedCampaignOverview' })

export type GetExtendedCampaignOverview = Schema.Schema.Type<
  typeof GetExtendedCampaignOverviewSchema
>

export const GetCampaignRecipientsSchema = Schema.Struct({
  excludedSegments: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Segment ID excluded from the campaign',
          jsonSchemaExamples: [14],
        }),
    ).annotate({ description: 'Segment IDs excluded from the campaign' }),
  ),
  exclusionLists: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'List IDs excluded of the campaign', jsonSchemaExamples: [13] }),
  ),
  lists: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'List IDs included in the campaign', jsonSchemaExamples: [21] }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Segment ID included in the campaign', jsonSchemaExamples: [23] }),
    ).annotate({ description: 'Segment IDs included in the campaign' }),
  ),
}).annotate({ identifier: 'getCampaignRecipients' })

export type GetCampaignRecipients = Schema.Schema.Type<typeof GetCampaignRecipientsSchema>

export const GetDeviceBrowserStatsSchema = Schema.Struct({
  clickers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of total clicks for the campaign using the particular browser',
      jsonSchemaExamples: [2665],
    }),
  uniqueClicks: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of unique clicks for the campaign using the particular browser',
      jsonSchemaExamples: [2300],
    }),
  uniqueViews: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of unique openings for the campaign using the particular browser',
      jsonSchemaExamples: [7779],
    }),
  viewed: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of openings for the campaign using the particular browser',
      jsonSchemaExamples: [8999],
    }),
}).annotate({ identifier: 'getDeviceBrowserStats' })

export type GetDeviceBrowserStats = Schema.Schema.Type<typeof GetDeviceBrowserStatsSchema>

export const GetExtendedCampaignStatsSchema = Schema.Struct({
  campaignStats: Schema.Array(GetCampaignStatsSchema).annotate({
    description: 'List-wise statistics of the campaign.',
  }),
  globalStats: GetCampaignStatsSchema.annotate({
    description: 'Overall statistics of the campaign',
  }),
  linksStats: Schema.Record(
    Schema.String,
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description:
      'Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`.',
    jsonSchemaExamples: [{ 'http://example.abc.com': 7, 'http://example.domain.com': 10 }],
  }),
  mirrorClick: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of clicks on mirror link', jsonSchemaExamples: [120] }),
  remaining: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of remaining emails to send', jsonSchemaExamples: [1000] }),
  statsByBrowser: Schema.optionalKey(
    Schema.Record(Schema.String, GetDeviceBrowserStatsSchema).annotate({
      description:
        'Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`.',
    }),
  ),
  statsByDevice: Schema.optionalKey(
    Schema.Struct({
      desktop: Schema.optionalKey(
        Schema.Record(Schema.String, GetDeviceBrowserStatsSchema).annotate({
          description: 'Statistics of the campaign on the basis of desktop devices',
        }),
      ),
      mobile: Schema.optionalKey(
        Schema.Record(Schema.String, GetDeviceBrowserStatsSchema).annotate({
          description: 'Statistics of the campaign on the basis of mobile devices',
        }),
      ),
      tablet: Schema.optionalKey(
        Schema.Record(Schema.String, GetDeviceBrowserStatsSchema).annotate({
          description: 'Statistics of the campaign on the basis of tablet devices',
        }),
      ),
      unknown: Schema.optionalKey(
        Schema.Record(Schema.String, GetDeviceBrowserStatsSchema).annotate({
          description: 'Statistics of the campaign on the basis of unknown devices',
        }),
      ),
    }),
  ),
  statsByDomain: Schema.optionalKey(
    Schema.Record(Schema.String, GetCampaignStatsSchema).annotate({
      description:
        'Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`.',
    }),
  ),
}).annotate({ identifier: 'getExtendedCampaignStats' })

export type GetExtendedCampaignStats = Schema.Schema.Type<typeof GetExtendedCampaignStatsSchema>

export const AbTestVersionClicksSchema = Schema.Array(
  Schema.Struct({
    clickRate: Schema.String.annotate({
      description: 'Percentage of clicks of link with respect to total clicks',
      jsonSchemaExamples: ['40%'],
    }),
    clicksCount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of times a link is clicked', jsonSchemaExamples: [3] }),
    link: Schema.String.annotate({
      description: 'URL of the link',
      jsonSchemaExamples: ['https://facbook.com/versionA'],
    }),
  }),
)
  .annotate({ description: 'Information on clicked links for a particular version' })
  .annotate({ identifier: 'abTestVersionClicks' })

export type AbTestVersionClicks = Schema.Schema.Type<typeof AbTestVersionClicksSchema>

export const AbTestVersionStatsSchema = Schema.Struct({
  'Version A': Schema.String.annotate({
    description: 'percentage of an event for version A',
    jsonSchemaExamples: ['50%'],
  }),
  'Version B': Schema.String.annotate({
    description: 'percentage of an event for version B',
    jsonSchemaExamples: ['50%'],
  }),
})
  .annotate({ description: 'Percentage of a particular event for both versions' })
  .annotate({ identifier: 'abTestVersionStats' })

export type AbTestVersionStats = Schema.Schema.Type<typeof AbTestVersionStatsSchema>

export const SendReportSchema = Schema.Struct({
  email: Schema.Struct({
    body: Schema.String.annotate({
      description: 'Custom text message to be presented in the report email.',
      jsonSchemaExamples: ['Please find attached the report of our last email campaign.'],
    }),
    to: Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'Email address of the recipient',
        jsonSchemaExamples: ['jim.suehan@example.com'],
      }),
    ).annotate({ description: 'Email addresses of the recipients' }),
  }).annotate({ description: 'Custom attributes for the report email.' }),
  language: Schema.Literals(['fr', 'es', 'pt', 'it', 'de', 'en'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('fr')))
    .annotate({
      description: 'Language of email content for campaign report sending.',
      jsonSchemaExamples: ['en'],
    }),
}).annotate({ identifier: 'sendReport' })

export type SendReport = Schema.Schema.Type<typeof SendReportSchema>

export const SendTestEmailSchema = Schema.Struct({
  emailTo: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'Email addres of the recipient',
        jsonSchemaExamples: ['helen.jurger@example.com'],
      }),
    ).annotate({
      description:
        'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
    }),
  ),
}).annotate({ identifier: 'sendTestEmail' })

export type SendTestEmail = Schema.Schema.Type<typeof SendTestEmailSchema>

export const PostSendFailedSchema = Schema.Struct({
  blackListedEmails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description:
          "Email addresses which are blacklisted. ONLY FOR email-campign's sendTest OR smtp-template's sendTest api's.",
        jsonSchemaExamples: ['jeff.dean@example.com, jim.sue@example.com'],
      }),
    ),
  ),
  code: Schema.String.annotate({
    description: 'Response code',
    jsonSchemaExamples: ['invalid_parameter'],
  }),
  message: Schema.String.annotate({
    description: 'Response message',
    jsonSchemaExamples: ['The email could not be sent to all recipients'],
  }),
  unexistingEmails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description:
          'Email addresses you tried to sent an email to, but not existing in your contacts',
        jsonSchemaExamples: ['matthew.dow@example.com, elisa.carrely@example.com'],
      }),
    ),
  ),
  withoutListEmails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'Email addresses you sent an email to, without a contact list',
        jsonSchemaExamples: ['jeff.dean@example.com, jim.sue@example.com'],
      }),
    ),
  ),
}).annotate({ identifier: 'postSendFailed' })

export type PostSendFailed = Schema.Schema.Type<typeof PostSendFailedSchema>

export const UpdateCampaignStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'suspended',
      'archive',
      'darchive',
      'sent',
      'queued',
      'replicate',
      'replicateTemplate',
      'cancel',
      'draft',
    ]).annotate({
      description:
        'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
    }),
  ),
})
  .annotate({ description: 'Status of the campaign', jsonSchemaExamples: ['sent'] })
  .annotate({ identifier: 'updateCampaignStatus' })

export type UpdateCampaignStatus = Schema.Schema.Type<typeof UpdateCampaignStatusSchema>

export const GetSmsCampaignOverviewSchema = Schema.Struct({
  content: Schema.String.annotate({
    description: 'Content of the SMS Campaign',
    jsonSchemaExamples: ['Visit our Store and get some discount !'],
  }),
  createdAt: Schema.String.annotate({
    description: 'Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the SMS Campaign', jsonSchemaExamples: [2] }),
  modifiedAt: Schema.String.annotate({
    description:
      'UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the SMS Campaign',
    jsonSchemaExamples: ['PROMO CODE'],
  }),
  organisationPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A recognizable prefix added as the Brand Name before the message content. Empty string if not set.',
      jsonSchemaExamples: ['MyCompany'],
    }),
  ),
  scheduledAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled.',
      jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
    }),
  ),
  sender: Schema.String.annotate({
    description: 'Sender of the SMS Campaign',
    jsonSchemaExamples: ['MyCompany'],
  }),
  sentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'.",
      jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
    }),
  ),
  status: Schema.Literals([
    'draft',
    'sent',
    'archive',
    'queued',
    'suspended',
    'inProcess',
  ]).annotate({ description: 'Status of the SMS Campaign', jsonSchemaExamples: ['draft'] }),
  unsubscribeInstruction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Instructions to unsubscribe from future communications. Empty string if not set.',
      jsonSchemaExamples: ['send Stop if you want to unsubscribe.'],
    }),
  ),
}).annotate({ identifier: 'getSmsCampaignOverview' })

export type GetSmsCampaignOverview = Schema.Schema.Type<typeof GetSmsCampaignOverviewSchema>

export const GetSmsCampaignStatsSchema = Schema.Struct({
  answered: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of replies to the SMS', jsonSchemaExamples: [2] }),
  delivered: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of delivered SMS', jsonSchemaExamples: [2987] }),
  hardBounces: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of hardbounced SMS', jsonSchemaExamples: [1] }),
  processing: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of processing SMS', jsonSchemaExamples: [0] }),
  sent: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of sent SMS', jsonSchemaExamples: [3000] }),
  softBounces: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of softbounced SMS', jsonSchemaExamples: [3] }),
  unsubscriptions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of unsubscription SMS', jsonSchemaExamples: [3] }),
}).annotate({ identifier: 'getSmsCampaignStats' })

export type GetSmsCampaignStats = Schema.Schema.Type<typeof GetSmsCampaignStatsSchema>

export const WhatsappCampStatsSchema = Schema.Struct({
  delivered: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  notSent: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
  read: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  sent: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  unsubscribe: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
}).annotate({ identifier: 'WhatsappCampStats' })

export type WhatsappCampStats = Schema.Schema.Type<typeof WhatsappCampStatsSchema>

export const VariablesItemsSchema = Schema.Struct({
  datatype: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['text'] })),
  default: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['INVALID_HEADER'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FIRSTNAME'] })),
}).annotate({ identifier: 'variablesItems' })

export type VariablesItems = Schema.Schema.Type<typeof VariablesItemsSchema>

export const CompanySchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Company attributes with values',
      jsonSchemaExamples: [
        {
          created_at: '2022-01-13T19:04:24.376+05:30',
          domain: 'xyz',
          last_updated_at: '2022-04-01T18:47:48.283+05:30',
          name: 'text',
          number_of_contacts: 0,
          owner: '62260474111b1101704a9d85',
          owner_assign_date: '2022-04-01T18:21:13.379+05:30',
          phone_number: 8171844192,
          revenue: 10,
        },
      ],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique company id',
      jsonSchemaExamples: ['629475917295261d9b1f4403'],
    }),
  ),
  linkedContactsIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Contact ids for contacts linked to this company',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
  linkedDealsIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Deal ids for deals linked to this company',
      jsonSchemaExamples: [
        ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
      ],
    }),
  ),
})
  .annotate({ description: 'Company Details' })
  .annotate({ identifier: 'Company' })

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const DealSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique deal id',
      jsonSchemaExamples: ['629475917295261d9b1f4403'],
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Deal attributes with values',
      jsonSchemaExamples: [
        {
          amount: 12,
          created_at: '2022-05-30T07:42:05.671Z',
          deal_name: 'testname',
          deal_owner: '6093d2425a9b436e9519d034',
          deal_stage: '9e577ff7-8e42-4ab3-be26-2b5e01b42518',
          last_activity_date: '2022-06-06T08:38:36.000Z',
          last_updated_date: '2022-06-06T08:38:36.761Z',
          number_of_activities: 0,
          number_of_contacts: 1,
          pipeline: '6093d296ad1e9c5cf2140a58',
          stage_updated_at: '2022-05-30T07:42:05.671Z',
        },
      ],
    }),
  ),
  linkedContactsIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Contact ids for contacts linked to this deal',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
  linkedCompaniesIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Companies ids for companies linked to this deal',
      jsonSchemaExamples: [
        ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
      ],
    }),
  ),
})
  .annotate({ description: 'Deal Details' })
  .annotate({ identifier: 'Deal' })

export type Deal = Schema.Schema.Type<typeof DealSchema>

export const FileDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique file id',
      jsonSchemaExamples: ['61a5ce58c5d4795761045991'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of uploaded file',
      jsonSchemaExamples: ['example.png'],
    }),
  ),
  authorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account id of user which created the file',
      jsonSchemaExamples: ['61a5ce58c5d4795761045991'],
    }),
  ),
  contactId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Contact id of contact on which file is uploaded',
        jsonSchemaExamples: [1],
      }),
  ),
  dealId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deal id linked to a file',
      jsonSchemaExamples: ['61a5ce58c5d4795761045991'],
    }),
  ),
  companyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Company id linked to a file',
      jsonSchemaExamples: ['61a5ce58c5d4795761045991'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Size of file in bytes', jsonSchemaExamples: [10] }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'File created date/time',
      jsonSchemaExamples: ['2017-05-01T17:05:03.000Z'],
    }),
  ),
})
  .annotate({ description: 'File data that is uploaded' })
  .annotate({ identifier: 'FileData' })

export type FileData = Schema.Schema.Type<typeof FileDataSchema>

export const NoteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique note Id',
      jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
    }),
  ),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({
    description:
      'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
    jsonSchemaExamples: [
      '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
    ],
  }),
  contactIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Contact ids linked to a note',
      jsonSchemaExamples: [[247, 1, 2]],
    }),
  ),
  companyIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Company ids linked to a note',
      jsonSchemaExamples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
    }),
  ),
  dealIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Deal ids linked to a note',
      jsonSchemaExamples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
    }),
  ),
  authorId: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Account details of user which created the note',
      jsonSchemaExamples: [
        {
          email: 'johndoe@example.com',
          id: '61a5ce58y5d4795761045991',
          locale: 'en_GB',
          name: { fullName: 'John Doe' },
          timezone: 'Asia/Kolkata',
        },
      ],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Note created date/time',
      jsonSchemaExamples: ['2017-05-01T17:05:03.000Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Note updated date/time',
      jsonSchemaExamples: ['2017-05-01T17:05:03.000Z'],
    }),
  ),
})
  .annotate({ description: 'Note Details' })
  .annotate({ identifier: 'Note' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const NoteDataSchema = Schema.Struct({
  companyIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Company Ids linked to a note',
      jsonSchemaExamples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
    }),
  ),
  contactIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Contact Ids linked to a note',
      jsonSchemaExamples: [[247, 1, 2]],
    }),
  ),
  dealIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Deal Ids linked to a note',
      jsonSchemaExamples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
    }),
  ),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({
    description:
      'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
    jsonSchemaExamples: [
      '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
    ],
  }),
})
  .annotate({ description: 'Note data to be saved' })
  .annotate({ identifier: 'NoteData' })

export type NoteData = Schema.Schema.Type<typeof NoteDataSchema>

export const PipelineSchema = Schema.Struct({
  pipeline: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pipeline id',
      jsonSchemaExamples: ['5ea675e3da0dd085acaea610'],
    }),
  ),
  pipeline_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pipeline Name',
      jsonSchemaExamples: ['Sales Pipeline'],
    }),
  ),
  stages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Stage id',
            jsonSchemaExamples: ['9e577ff7-8e42-4ab3-be26-2b5e01b42518'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Stage name', jsonSchemaExamples: ['New'] }),
        ),
      }).annotate({ description: 'Stage details' }),
    ).annotate({ description: 'List of pipeline stages' }),
  ),
})
  .annotate({ description: 'Pipeline details with stages' })
  .annotate({ identifier: 'Pipeline' })

export type Pipeline = Schema.Schema.Type<typeof PipelineSchema>

export const PipelinesSchema = Schema.Array(PipelineSchema)
  .annotate({ description: 'List of pipeline' })
  .annotate({ identifier: 'Pipelines' })

export type Pipelines = Schema.Schema.Type<typeof PipelinesSchema>

export const TaskSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique task id',
      jsonSchemaExamples: ['61a5cd07ca1347c82306ad06'],
    }),
  ),
  taskTypeId: Schema.String.annotate({
    description: 'Id for type of task e.g Call / Email / Meeting etc.',
    jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
  }),
  name: Schema.String.annotate({
    description: 'Name of task',
    jsonSchemaExamples: ['Task: Connect with client'],
  }),
  companiesIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Companies ids for companies a task is linked to',
      jsonSchemaExamples: [
        ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
      ],
    }),
  ),
  dealsIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Deal ids for deals a task is linked to',
      jsonSchemaExamples: [
        ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
      ],
    }),
  ),
  contactsIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Contact ids for contacts linked to this task',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
  assignToId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account id of the user assigned to this task',
      jsonSchemaExamples: ['5faab4b7f195bb3c4c31e62a'],
    }),
  ),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Task due date and time',
    jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
  }),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes added to a task',
      jsonSchemaExamples: ['In communication with client for resolution of queries.'],
    }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the task is marked as done',
      jsonSchemaExamples: [false],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Task creation date/time',
      jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Task last update date/time',
      jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
    }),
  ),
})
  .annotate({ description: 'Task Details' })
  .annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskReminderSchema = Schema.Struct({
  types: Schema.Array(Schema.Literals(['email', 'push'])).annotate({
    description: 'Type of task reminder e.g email, push',
    jsonSchemaExamples: [['email']],
  }),
  unit: Schema.Literals(['minutes', 'hours', 'weeks', 'days']).annotate({
    description: 'Unit of time before reminder is to be sent',
  }),
  value: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Value of time unit before reminder is to be sent',
    jsonSchemaExamples: [10],
  }),
})
  .annotate({ description: 'Task reminder date/time for a task' })
  .annotate({ identifier: 'TaskReminder' })

export type TaskReminder = Schema.Schema.Type<typeof TaskReminderSchema>

export const GetSmtpTemplateOverviewSchema = Schema.Struct({
  createdAt: Schema.String.annotate({
    description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
  }),
  doiTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call.',
      jsonSchemaExamples: [false],
    }),
  ),
  htmlContent: Schema.String.annotate({
    description: 'HTML content of the template',
    jsonSchemaExamples: ['Your order n°xxxxx has been confirmed. Thanks for your purchase.'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the template', jsonSchemaExamples: [4] }),
  isActive: Schema.Boolean.annotate({
    description: 'Status of template (true=active, false=inactive)',
    jsonSchemaExamples: [true],
  }),
  modifiedAt: Schema.String.annotate({
    description: 'Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the template',
    jsonSchemaExamples: ['Order Confirmation - EN'],
  }),
  replyTo: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'Email defined as the "Reply to" for the template',
    jsonSchemaExamples: ['replyto@domain.com'],
  }),
  sender: Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'From email for the template',
        jsonSchemaExamples: ['contact@myshop.fr'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Sender id of the template',
        jsonSchemaExamples: [43],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Sender name for the template',
        jsonSchemaExamples: ['Mary from MyShop'],
      }),
    ),
  }),
  subject: Schema.String.annotate({
    description: 'Subject of the template',
    jsonSchemaExamples: ['Thanks for your order !'],
  }),
  tag: Schema.String.annotate({
    description: 'Tag of the template',
    jsonSchemaExamples: ['sports'],
  }),
  testSent: Schema.Boolean.annotate({
    description:
      'Status of test sending for the template (true=test email has been sent, false=test email has not been sent)',
    jsonSchemaExamples: [true],
  }),
  toField: Schema.String.annotate({
    description: 'Customisation of the "to" field for the template',
    jsonSchemaExamples: ['{FIRSTNAME} {LASTNAME}'],
  }),
  customTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID.',
      jsonSchemaExamples: ['my-custom-template-001'],
    }),
  ),
}).annotate({ identifier: 'getSmtpTemplateOverview' })

export type GetSmtpTemplateOverview = Schema.Schema.Type<typeof GetSmtpTemplateOverviewSchema>

export const SendTransacSmsSchema = Schema.Struct({
  organisationPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
      jsonSchemaExamples: ['MyCompany'],
    }),
  ),
  recipient: Schema.String.annotate({
    description:
      "Mobile number to send SMS with the country code. Must contain between 6 and 15 digits, optionally prefixed with '+'.\n",
    jsonSchemaExamples: ['33689965433'],
  }),
  sender: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 15, {
      expected: 'a string of at most 15 characters',
    }),
  ).annotate({
    description:
      'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters.** Alphanumeric sender names (up to 11 characters) must contain only letters and digits. Numeric sender names (12-15 characters) must contain only digits.\n',
    jsonSchemaExamples: ['MyShop'],
  }),
  tag: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.String).check(Schema.isMaxLength(10)),
    ]).annotate({
      description:
        'Tag of the message. Can be a single string or an array of strings (maximum 10 tags). Each tag must be a non-empty string.\n',
      jsonSchemaExamples: ['accountValidation'],
    }),
  ),
  type: Schema.Literals(['transactional', 'marketing'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('transactional')))
    .annotate({
      description:
        'Type of the SMS. Marketing SMS messages are those sent typically with marketing content. Transactional SMS messages are sent to individuals and are triggered in response to some action, such as a sign-up, purchase, etc.',
      jsonSchemaExamples: ['marketing'],
    }),
  unicodeEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
    jsonSchemaExamples: [true],
  }),
  webUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Webhook to call for each event triggered by the message (delivered etc.)',
      jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}. These are the placeholder variables in the template that will be replaced with the corresponding values passed in the params object. Applicable only if `templateId` is used.',
      jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
    }),
  ),
})
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Union([
          Schema.Struct({
            templateId: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Template ID to send SMS with the template. When provided, overrides the content parameter. Mandatory if 'content' is not passed.",
              jsonSchemaExamples: [123],
            }),
            content: Schema.optionalKey(Schema.Unknown),
          }).annotate({ description: 'Send SMS using a template ID.' }),
          Schema.Struct({
            content: Schema.String.annotate({
              description:
                "Content of the message. If more than **160 characters** long, will be sent as multiple text messages. Mandatory if 'templateId' is not passed, ignored if 'templateId' is passed.\n",
              jsonSchemaExamples: ['Enter this code:CCJJG8 to validate your account'],
            }),
            templateId: Schema.optionalKey(Schema.Unknown),
          }).annotate({ description: 'Send SMS using direct content.' }),
        ]),
      )(input),
    ),
  )
  .annotate({ identifier: 'sendTransacSms' })

export type SendTransacSms = Schema.Schema.Type<typeof SendTransacSmsSchema>

export const ApiKeySecurityScheme = {
  description:
    'The API key should be passed in the request headers as `api-key` for authentication.',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}
export const PartnerKeySecurityScheme = {
  description:
    'The partner key should be passed in the request headers as `partner-key` along with `api-key` pair for successful authentication of partner (Optional).',
  in: 'header',
  name: 'partner-key',
  type: 'apiKey',
}

export const ErrorModelResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            code: Schema.Literals([
              'invalid_parameter',
              'missing_parameter',
              'out_of_range',
              'campaign_processing',
              'campaign_sent',
              'document_not_found',
              'not_enough_credits',
              'permission_denied',
              'duplicate_parameter',
              'duplicate_request',
              'method_not_allowed',
              'unauthorized',
              'account_under_validation',
              'not_acceptable',
              'bad_request',
              'unprocessable_entity',
              'Domain does not exist',
              'Contact email not found',
              'Attribute not found',
              'Category id not found',
              'Invalid parameters passed',
              'Record(s) for identifier not found',
              'Returned when query params are invalid',
              'Returned when invalid data posted',
              'Feed not found',
              'Campaign ID not found',
              'api-key not found',
              'DMARC policy requires domain authentication',
              'DNS records not properly configured',
              'Invalid OTP code provided',
              'OTP code has expired',
              'Domain already exists in your account',
              'The sum of all IP weights must equal 100',
              'Authentication failed',
              'Insufficient credits',
              'Request already processed',
            ]).annotate({
              description: 'Error code displayed in case of a failure',
              jsonSchemaExamples: ['method_not_allowed'],
            }),
            message: Schema.String.annotate({
              description: 'Readable message associated to the failure',
              jsonSchemaExamples: ['POST Method is not allowed on this path'],
            }),
          }),
        ),
      ),
    },
  },
  description: 'bad request',
}
export const CustomRoleErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'Error code.',
              jsonSchemaExamples: ['forbidden'],
            }),
            message: Schema.String.annotate({
              description: 'Readable message associated to the failure.',
              jsonSchemaExamples: ['custom roles are only available for enterprise sub-accounts'],
            }),
            role_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Existing role with the same permissions (`role_duplicate_privileges` only).',
                jsonSchemaExamples: ['6650f2a1c2b3d4e5f6a7b8c9'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Error',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'ID of the object created', jsonSchemaExamples: [5] }),
          }),
        ),
      ),
    },
  },
  description: 'successfully created',
}
export const CreatedProcessIdResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            processId: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Id of the process created', jsonSchemaExamples: [78] }),
          }),
        ),
      ),
    },
  },
  description: 'process id created',
}
export const BatchEventsAcceptedResponse = {
  description: 'Batch accepted - all events have been added to the processing queue',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(BatchAcceptedResponseSchema)),
      example: {
        message: 'Batch accepted. Valid events have been added to the processing queue.',
        count: 7,
      },
    },
  },
}
export const BatchEventsPartialSuccessResponse = {
  description: 'Partial success - some events were accepted and some failed',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(BatchEventsResponseSchema)),
      example: {
        status: 'partiallyQueued',
        total_events: 7,
        successful_events: 6,
        failed_events: 1,
        errors: [{ eventIndex: [2], message: 'undefined event_name' }],
      },
    },
  },
}
export const BatchEventsBadRequestResponse = {
  description: 'Bad request - all events in the batch failed validation',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(BatchEventsResponseSchema)),
      example: {
        status: 'failed',
        total_events: 7,
        successful_events: 0,
        failed_events: 7,
        errors: [
          { eventIndex: [0, 1, 2, 3, 4, 5], message: 'undefined event_name' },
          { eventIndex: [6], message: 'Please pass at least one identifier or contact id' },
        ],
      },
    },
  },
}
