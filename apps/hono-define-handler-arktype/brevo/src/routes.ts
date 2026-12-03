import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ErrorModelSchema = type({
  'code?': type('string').describe('Error code displayed in case of a failure'),
  message: type('string').describe('Readable message associated to the failure'),
})

export type ErrorModel = typeof ErrorModelSchema.infer

export const GetSsoTokenSchema = type({
  token: type('string').describe('Session token, it will remain valid for 15 days.'),
})

export type GetSsoToken = typeof GetSsoTokenSchema.infer

export const CustomRoleRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Name of the role. Must be unique in the organization.'),
  'all_features_access?': type('boolean').describe(
    'Grant every feature available to the organization. When `true`, `privileges` is ignored.',
  ),
  'privileges?': type(type({ feature: 'string', permissions: 'string[]' }))
    .array()
    .describe(
      'Feature permissions of the role. Required when `all_features_access` is `false`. Features and permissions are the same as for inviting a user.',
    ),
})

export type CustomRoleRequest = typeof CustomRoleRequestSchema.infer

export const InviteuserSchema = type({
  all_features_access: type('true | false').describe('All access to the features'),
  email: type('string.email').describe('Email address for the organization'),
  privileges: type(
    type({
      'feature?': type(
        "'email_campaigns' | 'sms_campaigns' | 'contacts' | 'templates' | 'workflows' | 'landing_pages' | 'transactional_emails' | 'smtp_api' | 'user_management' | 'sales_platform' | 'phone' | 'conversations' | 'senders_domains_dedicated_ips' | 'push_notifications' | 'companies'",
      ).describe('Feature name'),
      'permissions?': type(
        type.enumerated(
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
        ),
      )
        .array()
        .describe('Permissions for a given feature'),
    }).describe('Privileges given to the user'),
  ).array(),
})

export type Inviteuser = typeof InviteuserSchema.infer

export const GetWebhookSchema = type({
  'auth?': type({}).describe('Authentication header to be send with the webhook requests'),
  'batched?': type('boolean').describe(
    'Batching configuration of the webhook, we send batched webhooks if its\ntrue',
  ),
  createdAt: type('string').describe(
    'Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  description: type('string').describe('Description of the webhook'),
  events: type(
    type('string').describe('Events which will trigger the webhook when they occure'),
  ).array(),
  'headers?': type(type({}).describe('Headers send with the requests to the webhook')).array(),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the webhook'),
  modifiedAt: type('string').describe(
    'Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  type: type("'marketing' | 'transactional' | 'inbound'").describe(
    'Type of webhook (marketing, transactional, or inbound)',
  ),
  'domain?': type('string').describe(
    'Inbound domain of the webhook, only returned for inbound type webhooks',
  ),
  url: type('string.url').describe('URL of the webhook'),
})

export type GetWebhook = typeof GetWebhookSchema.infer

export const ConsentGroupItemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the consent group'),
  status: type("'subscribed' | 'unsubscribed'").describe(
    "The contact's subscription status within this consent group",
  ),
}).describe("A contact's membership status in a single consent group.")

export type ConsentGroupItem = typeof ConsentGroupItemSchema.infer

export const GetContactDetailsSchema = type({
  attributes: type({}).describe('Set of attributes of the contact'),
  createdAt: type('string').describe(
    'Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  'email?': type('string.email').describe(
    'Email address of the contact for which you requested the details',
  ),
  emailBlacklisted: type('boolean').describe(
    'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the contact for which you requested the details'),
  listIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List(s) in which the contact is included'),
  ).array(),
  'listUnsubscribed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'List(s) in which the contact is included (only available if unsubscription per list is activated for the account)',
      ),
  ).array(),
  modifiedAt: type('string').describe(
    'Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  smsBlacklisted: type('boolean').describe(
    'Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted)',
  ),
  whatsappBlacklisted: type('boolean').describe(
    'Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted)',
  ),
  'consentGroups?': type(ConsentGroupItemSchema)
    .array()
    .describe(
      'Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account.',
    ),
})

export type GetContactDetails = typeof GetContactDetailsSchema.infer

export const GetContactsSchema = type({
  contacts: type(GetContactDetailsSchema).array(),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of contacts'),
})

export type GetContacts = typeof GetContactsSchema.infer

export const ContactErrorModelSchema = type({
  code: type(
    "'invalid_parameter' | 'missing_parameter' | 'document_not_found' | 'account_in_process' | 'duplicate_parameter' | 'method_not_allowed' | 'out_of_range'",
  ).describe('Error code displayed in case of a failure'),
  message: type('string').describe('Readable message associated to the failure'),
  'metadata?': type({}).describe('Additional information about the error'),
})

export type ContactErrorModel = typeof ContactErrorModelSchema.infer

export const GetFolderSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the folder'),
  name: type('string').describe('Name of the folder'),
  totalBlacklisted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of blacklisted contacts in the folder'),
  totalSubscribers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of contacts in the folder'),
  uniqueSubscribers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unique contacts in the folder'),
})

export type GetFolder = typeof GetFolderSchema.infer

export const CreateUpdateFolderSchema = type({
  'name?': type('string').describe('Name of the folder'),
})

export type CreateUpdateFolder = typeof CreateUpdateFolderSchema.infer

export const GetListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the list'),
  name: type('string').describe('Name of the list'),
  totalBlacklisted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of blacklisted contacts in the list'),
  totalSubscribers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of contacts in the list'),
  uniqueSubscribers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unique contacts in the list'),
})

export type GetList = typeof GetListSchema.infer

export const GetCampaignStatsSchema = type({
  appleMppOpens: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Numbers of times your email has been opened automatically through Apple MPP.'),
  clickers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of total clicks for the campaign'),
  complaints: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of complaints (Spam reports) for the campaign'),
  'deferred?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of deferred emails for the campaign'),
  delivered: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of delivered emails for the campaign'),
  'estimatedViews?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails',
    ),
  hardBounces: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of hard bounces for the campaign'),
  'listId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'List Id of email campaign (only in case of get email campaign(s)(not for global stats))',
    ),
  opensRate: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens.',
    ),
  'returnBounce?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of non-delivered campaigns for a particular campaign id.'),
  sent: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of sent emails for the campaign'),
  softBounces: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of softbounce for the campaign'),
  trackableViews: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Recipients without any privacy protection option enabled in their email email client',
    ),
  'trackableViewsRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Rate of recipients without any privacy protection option enabled in their email client',
    ),
  uniqueClicks: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unique clicks for the campaign'),
  uniqueViews: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unique openings for the campaign'),
  unsubscriptions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unsubscription for the campaign'),
  viewed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of openings for the campaign'),
})

export type GetCampaignStats = typeof GetCampaignStatsSchema.infer

export const PostContactInfoSchema = type({
  contacts: type({
    'failure?': type(
      type(
        type('string.email').describe(
          "Email addresses which can not be imported/removed, could be already in/out list and/or doesn't exist",
        ),
      ).array(),
    ).or(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "IDs which can not be imported/removed, could be already in/out list and/or doesn't exist",
          ),
      ).array(),
    ),
    'processId?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Id of the process created to remove contacts from list when user opts for "all" option.',
      ),
    'success?': type(
      type(
        type('string.email').describe('Email addresses which are successfully imported/removed'),
      ).array(),
    ).or(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('IDs which are successfully imported/removed'),
      ).array(),
    ),
    'total?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Displays the count of total number of contacts removed from list when user opts for "all" option.',
      ),
  }),
})

export type PostContactInfo = typeof PostContactInfoSchema.infer

export const ConsentGroupSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the consent group'),
  name: type('string').describe('Display name of the consent group'),
  'description?': type('string').describe('Optional description of the consent group'),
  signupMode: type("'manual' | 'automatic'").describe(
    'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
  ),
  contactsCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of contacts currently in this consent group'),
  isDefault: type('boolean').describe('Whether this is a system-created default consent group'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
}).describe('A consent group representing a category of contact opt-in/opt-out preferences.')

export type ConsentGroup = typeof ConsentGroupSchema.infer

export const ConsentGroupsListResponseSchema = type({
  consentGroups: type(ConsentGroupSchema)
    .array()
    .describe('List of consent groups matching the filter'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of consent groups matching the filter'),
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of results returned'),
  offset: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of results skipped'),
}).describe('Paginated list of consent groups.')

export type ConsentGroupsListResponse = typeof ConsentGroupsListResponseSchema.infer

export const CreateConsentGroupRequestSchema = type({
  name: type('string').describe('Unique name for the consent group (max 255 characters)'),
  'description?': type('string').describe('Optional description (max 500 characters)'),
  signupMode: type("'manual' | 'automatic'").describe(
    'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
  ),
  'listIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time.',
    ),
}).describe('Request body for creating a consent group.')

export type CreateConsentGroupRequest = typeof CreateConsentGroupRequestSchema.infer

export const UpdateConsentGroupRequestSchema = type({
  'name?': type('string').describe('New name for the consent group (max 255 characters)'),
  'description?': type('string').describe('New description (max 500 characters)'),
  'signupMode?': type("'manual' | 'automatic'").describe('New signup mode'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('Request body for updating a consent group. At least one field must be provided.')

export type UpdateConsentGroupRequest = typeof UpdateConsentGroupRequestSchema.infer

export const ConversationsMessageSchema = type({
  'agentId?': type('string').describe(
    'ID of the agent on whose behalf the message was sent (only in messages sent by an agent).',
  ),
  'agentName?': type('string').describe(
    'Agent’s name as displayed to the visitor. Only in the messages sent by an agent.',
  ),
  'agentUserpic?': type('string').describe('Only set if the agent has uploaded a profile picture.'),
  'attachments?': type(
    type({
      'name?': type('string').describe('The name of the file.'),
      'link?': type('string').describe('The URL of the file.'),
      'mimeType?': type('string').describe('The MIME type of the file.'),
      'isImage?': type('boolean').describe('`true` for images.'),
      'isSticker?': type('boolean').describe('`true` for sticker files.'),
      'isInline?': type('boolean').describe('`true` for inline files.'),
      'inlineId?': type('string').describe('The ID of the inline file.'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The size of the file in bytes.'),
      'imageInfo?': type({
        'width?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Width of the image in pixels.'),
        'height?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Height of the image in pixels.'),
        'previewLink?': type('string').describe('URL of the image preview.'),
      }).describe('Image information (only present for image files).'),
      'isAllowedFileType?': type('boolean').describe(
        'Whether the file extension is allowed for download.',
      ),
    }),
  )
    .array()
    .describe('An array of file attachments.'),
  'bcc?': type(type({ 'email?': 'string', 'name?': 'string' }))
    .array()
    .describe(
      'An array containing details of the blind carbon copy (BCC) recipients (applicable only to messages in email threads).',
    ),
  'cc?': type(type({ 'email?': 'string', 'name?': 'string' }))
    .array()
    .describe(
      'An array containing details of the carbon copy (CC) recipients (applicable only to messages in email threads).',
    ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Timestamp in milliseconds.'),
  'file?': type({
    'name?': type('string').describe('Name of the file.'),
    'link?': type('string').describe('URL of the file.'),
    'mimeType?': type('string').describe('MIME type of the file.'),
    'isImage?': type('boolean').describe('Whether the file is an image.'),
    'isSticker?': type('boolean').describe('Whether the file is a sticker.'),
    'isInline?': type('boolean').describe('Whether the file is inline.'),
    'inlineId?': type('string').describe('The ID of the inline file.'),
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .describe('Size in bytes.'),
    'imageInfo?': type({
      'width?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Width of the image in pixels.'),
      'height?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Height of the image in pixels.'),
      'previewLink?': type('string').describe('URL of the image preview.'),
    }).describe('Image info, present when the file is an image.'),
    'isAllowedFileType?': type('boolean').describe(
      'Whether the file extension is allowed for download.',
    ),
  }),
  'forwardedToSourceStatus?': type({ 'error?': 'string', 'isSuccess?': 'boolean' }).describe(
    'Status of the message forwarding to the source.',
  ),
  'from?': type({ 'email?': 'string', 'name?': 'string' }).describe(
    'An object containing details about the email sender (applicable only to messages in email threads).',
  ),
  'html?': type('string').describe('The HTML content of the message.'),
  'id?': type('string').describe(
    'Message ID. It can be used for further manipulations with the message.',
  ),
  'integrations?': type({}).describe('Integration details.'),
  'isBot?': type('boolean').describe('`true` for automated messages generated by an AI bot.'),
  'isMissed?': type('boolean').describe('`true` for missed and offline messages.'),
  'isMissedByVisitor?': type('boolean').describe(
    '`true` for unread agent’s messages in finished chats.',
  ),
  'isPushed?': type('boolean').describe('`true` for pushed messages'),
  'isTrigger?': type('boolean').describe(
    '`true` for automatic messages from “Targeted chats & triggers” and API (https://developers.brevo.com/docs/javascript-api-reference#sendautomessage)',
  ),
  'rawUnsafeHtml?': type('string').describe(
    'Unescaped HTML content of the message (may include unsafe HTML).',
  ),
  'receivedFrom?': type('string').describe(
    'In two-way integrations, messages sent via REST API can be marked with receivedFrom property and then filtered out when received in a webhook to avoid infinite loop.',
  ),
  'replyTo?': type({ 'email?': 'string', 'name?': 'string' }).describe(
    'An object containing details of the reply-to email address (applicable only to messages in email threads).',
  ),
  'sourceMessageId?': type('string').describe(
    'The ID of the message assigned by the integration source.',
  ),
  'subject?': type('string').describe(
    'The subject line of the email message (only for messages sent to email threads).',
  ),
  'text?': type('string').describe('Message text or name of the attached file'),
  'to?': type(type({ 'email?': 'string', 'name?': 'string' }))
    .array()
    .describe(
      'An array containing details of the recipients (applicable only to messages in email threads).',
    ),
  'type?': type("'agent' | 'visitor'").describe(
    '`"agent"` for agents’ messages, `"visitor"` for visitors’ messages.',
  ),
  'isSentViaJsApi?': type('boolean').describe(
    '‘`true` if the message was sent via JavaScript API.’',
  ),
  'messageType?': type('string').describe(
    'The type of message content (e.g. for integration-specific message types).',
  ),
  'isForward?': type('boolean').describe('‘`true` if the message is a forwarded message.’'),
  'source?': type({}).describe('Source information for the message.'),
  'visitorId?': type('string').describe('visitor’s ID'),
}).describe('a Conversations message')

export type ConversationsMessage = typeof ConversationsMessageSchema.infer

export const GetCategoryDetailsSchema = type({
  createdAt: type('string').describe(
    'Creation UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  id: type('string').describe('Category ID for which you requested the details'),
  isDeleted: type('boolean').describe("category deleted from the shop's database"),
  modifiedAt: type('string').describe(
    'Last modification UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  name: type('string').describe('Name of the category for which you requested the details'),
  'url?': type('string').describe('URL to the category'),
})

export type GetCategoryDetails = typeof GetCategoryDetailsSchema.infer

export const GetCouponCollectionSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime on which the collection was created.'),
  defaultCoupon: type('string').describe('The default coupon of the collection.'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date for the coupon collection in RFC3339 format.'),
  id: type('string.uuid.v4').describe('The id of the collection.'),
  name: type('string').describe('The name of the collection.'),
  remainingCoupons: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of coupons that have not been sent yet.'),
  'remainingCouponsAlert?': type('number.integer').describe(
    'If present, an email notification is going to be sent when the total number of available coupons falls below the defined threshold.',
  ),
  'remainingDaysAlert?': type('number.integer').describe(
    'If present, an email notification is going to be sent the defined amount of days before to the expiration date.',
  ),
  totalCoupons: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of coupons in the collection.'),
})

export type GetCouponCollection = typeof GetCouponCollectionSchema.infer

export const ConversionSourceMetricsSchema = type({
  averageBasket: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  conversionSource:
    "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
  id: 'number',
  ordersCount: 'number',
  revenue: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type ConversionSourceMetrics = typeof ConversionSourceMetricsSchema.infer

export const OrderSchema = type({
  amount: type('number').describe(
    'Total amount of the order, including all shipping expenses, tax and the price of items.',
  ),
  'billing?': type({
    'address?': type('string').describe('Full billing address.'),
    'city?': type('string').describe('Exact city of the address.'),
    'country?': type('string').describe('Billing country name.'),
    'countryCode?': type('string').describe('Billing country 2-letter ISO code.'),
    'paymentMethod?': type('string').describe(
      'How the visitor will pay for the item(s), e.g. paypal, check, etc.',
    ),
    'phone?': type('string').describe('Billing phone number.'),
    'postCode?': type('string').describe('Postcode for delivery and billing.'),
    'region?': type('string').describe('Exact region (state/province) for delivery and billing.'),
  }).describe('Billing details of an order.'),
  'coupons?': type('string[]').describe('Coupons applied to the order. Stored case insensitive.'),
  createdAt: type('string').describe(
    'Event occurrence UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when order is actually created.',
  ),
  id: type('string').describe('Unique ID of the order.'),
  'identifiers?': type({
    'email_id?': type('string').describe('Email of the contact associated with the order'),
    'ext_id?': type('string').describe('ext_id associated with the order'),
    'loyalty_subscription_id?': type('string').describe(
      'loyalty_subscription_id associated with the order',
    ),
    'phone_id?': type('string').describe('Phone number of the contact associated with the order'),
  }).describe('Identifies the contact associated with the order.'),
  'metaInfo?': type({ '[string]': 'string | number.integer | boolean' }).describe(
    'Meta data of order to store additional detail such as custom message, customer type, source.',
  ),
  products: type(
    type({
      price: type('number').describe('The price of a unit of product'),
      productId: type('string').describe('ID of the product.'),
      'variantId?': type('string').describe('Product ID of the red color shirts.'),
      'quantity?': type('number.integer').describe(
        '**Required if quantityFloat is empty.**\n\nNumber of product units added to the cart (whole numbers only, e.g., 10)\n',
      ),
      'quantityFloat?': type('number').describe(
        '**Required if quantity is empty.**\n\nNumber of product units added to the cart(supports decimals, e.g., 20.52)\n',
      ),
    }).describe('Details for the Products in an order.'),
  ).array(),
  status: type('string').describe('State of the order.'),
  'storeId?': type('string').describe('ID of store where the order is placed'),
  updatedAt: type('string').describe(
    'Event updated UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when the status of the order is actually changed/updated.',
  ),
})

export type Order = typeof OrderSchema.infer

export const CartSchema = type({
  currency: type("'EUR'").describe('Currency code for the payment amount.\n'),
  specificAmount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Payment amount, in cents. e.g. if you want to request €12.00, then the amount in cents is 1200.\n',
    ),
}).describe('Specify the payment currency and amount.\n')

export type Cart = typeof CartSchema.infer

export const ConfigurationSchema = type({
  customSuccessUrl: type('string.url').describe('Absolute URL of the custom success page.\n'),
}).describe(
  'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
)

export type Configuration = typeof ConfigurationSchema.infer

export const NotificationSchema = type({
  channel: type("'email'").describe('Channel used to send the notifications.\n'),
  text: type('string').describe(
    'Use this field if you want to give more context to your contact about the payment request.\n',
  ),
}).describe(
  'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
)

export type Notification = typeof NotificationSchema.infer

export const GetProductDetailsSchema = type({
  'brand?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Brand of the product'),
  'categories?': type('string[]').describe('Category ID-s of the product'),
  createdAt: type('string').describe(
    'Creation UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('Description of the product'),
  id: type('string').describe('Product ID for which you requested the details'),
  'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
  'isDeleted?': type('boolean').describe(
    "Product deleted from the shop's database but not from Brevo",
  ),
  'metaInfo?': type({}).describe(
    'Meta data of product such as description, vendor, producer, stock level, etc.',
  ),
  modifiedAt: type('string').describe(
    'Last modification UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  name: type('string').describe('Name of the product for which you requested the details'),
  'parentId?': type('string').describe('Parent product id of the product'),
  'price?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Price of the product'),
  'alternativePrice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Alternative price of the product'),
  's3Original?': type('string').describe('S3 url of original image'),
  s3ThumbAnalytics: type('string').describe(
    'S3 thumbnail url of original image in 120x120 dimension for analytics section',
  ),
  s3ThumbEditor: type('string').describe(
    'S3 thumbnail url of original image in 600x400 dimension for editor section',
  ),
  'sku?': type('string').describe('Product identifier from the shop'),
  'stock?': type('number').describe("Current stock value of the product from the shop's database"),
  'url?': type('string').describe('URL to the product'),
})

export type GetProductDetails = typeof GetProductDetailsSchema.infer

export const GetEventsListSchema = type({
  'events?': type(
    type({
      'contact_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contact ID associated with the event'),
      'event_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time of the event'),
      'event_name?': type('string').describe('Name of the event'),
      'event_filter_id?': type('string').describe('Filter ID of the event'),
      'object_type?': type('string').describe('Object type associated with the event'),
      'event_properties?': type('unknown').describe('Event-level custom properties'),
      'contact_properties?': type('unknown').describe('Contact-level properties at time of event'),
    }),
  )
    .array()
    .describe('List of matching events ordered by event_date descending'),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total count of events matching the filters (use for pagination)'),
}).describe('Response containing a list of events and the total count for pagination')

export type GetEventsList = typeof GetEventsListSchema.infer

export const BatchAcceptedResponseSchema = type({
  message: type('string').describe('Confirmation message indicating the batch was accepted'),
  count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of events queued for processing',
  ),
}).describe('Response returned when all events in the batch are accepted for async processing')

export type BatchAcceptedResponse = typeof BatchAcceptedResponseSchema.infer

export const BatchEventsResponseSchema = type({
  status: type('string').describe('Status of the batch request'),
  total_events: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of events submitted in the batch',
  ),
  successful_events: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of events that were successfully processed',
  ),
  failed_events: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of events that failed to be processed',
  ),
  errors: type(
    type({
      'eventIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe('Index positions (0-based) of the events that caused the error'),
      'message?': type('string').describe('Description of the error'),
    }),
  )
    .array()
    .describe('List of errors for the failed events'),
}).describe('Response returned when a batch of events is processed')

export type BatchEventsResponse = typeof BatchEventsResponseSchema.infer

export const BalanceDefinitionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the balance definition.'),
  'name?': type('string').describe('Name of the balance definition.'),
  'description?': type('string').describe('Short description of the balance definition.'),
  'imageRef?': type('string.url').describe('Optional image reference URL.'),
  'meta?': type({ '[string]': 'unknown' }).describe(
    'Additional metadata for the balance definition.',
  ),
  'unit?': type
    .enumerated(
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
    )
    .describe('Unit of balance measurement.'),
  'minAmount?': type('number').describe('Minimum allowable balance.'),
  'maxAmount?': type('number').describe('Maximum allowable balance.'),
  'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
  'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
  'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
    'Partial enables partial credit of balance if maximum balance limit is reached. Strict enables rejection of a transaction if it will breach the max balance limit.',
  ),
  'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
    'Rounding strategy for credit transactions.',
  ),
  'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
    'Rounding strategy for debit transactions.',
  ),
  'balanceAvailabilityDurationValue?': type('number.integer').describe(
    'Number of time units before the balance expires.',
  ),
  'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
    'Unit of time for the balance availability duration.',
  ),
  'balanceAvailabilityDurationModifier?': type(
    "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
  ).describe(
    'Modifier for balance availability duration. startOfPeriod causes expiry at the start of the period, endOfPeriod at the end. noModification uses the exact duration from the credit date.',
  ),
  'balanceExpirationDate?': type('string').describe(
    'Fixed expiration date in dd/mm format. The balance expires when this date next appears in the calendar. Only one of balanceExpirationDate or balance availability duration fields can be used.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of balance definition creation.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last update.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of balance definition deletion (nullable).'),
})

export type BalanceDefinition = typeof BalanceDefinitionSchema.infer

export const BalanceLimitSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the balance limit.'),
  'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
  'transactionType?': type("'credit' | 'debit'").describe(
    'Specifies whether the limit applies to credit or debit transactions.',
  ),
  'constraintType?': type("'transaction' | 'amount'").describe(
    'Defines the type of constraint (transaction count or amount).',
  ),
  'durationValue?': type('number.integer').describe(
    'Number of time units the balance limit applies to.',
  ),
  'durationUnit?': type("'hour' | 'day' | 'week' | 'month' | 'year'").describe(
    'Time unit for the balance limit.',
  ),
  'value?': type('number').describe('The maximum allowed value for the defined constraint.'),
  'slidingSchedule?': type('boolean').describe(
    'Indicates if the limit resets periodically based on a sliding schedule.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the balance limit was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last update to the balance limit.'),
})

export type BalanceLimit = typeof BalanceLimitSchema.infer

export const TransactionSchema = type({
  'id?': type('string.uuid').describe('Unique identifier (UUID) of the transaction.'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The transaction amount.'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The contact's total balance for this balance definition after the transaction was applied. Only returned when the transaction actually updated the balance (i.e. it was completed or auto-completed).",
    ),
  'transactionType?': type("'credit' | 'debit'").describe('The type of the transaction.'),
  'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
  'status?': type("'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'").describe(
    'The current status of the transaction.',
  ),
  'loyaltyProgramId?': type('string.uuid').describe(
    'Unique identifier (UUID) of the associated loyalty program.',
  ),
  'balanceDefinitionId?': type('string.uuid').describe(
    'Unique identifier (UUID) of the associated balance definition.',
  ),
  'contactId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier of the contact associated with the transaction.'),
  'eventTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Optional timestamp indicating when the transaction event occurred (ISO 8601 format).',
  ),
  'rejectReason?': type('string').describe(
    'Reason for rejection if the transaction was declined (nullable).',
  ),
  'rejectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the transaction was rejected (nullable).'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiry date of the transaction (nullable).'),
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the transaction was completed (nullable).'),
  'cancelledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the transaction was canceled (nullable).'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the transaction was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the transaction was last updated.'),
}).describe('Represents a transaction involving a balance, including status and timestamps.')

export type Transaction = typeof TransactionSchema.infer

export const LoyaltyProgramSchema = type({
  'id?': type('string.uuid').describe('Loyalty Program unique identifier.'),
  'name?': type('string').describe('Loyalty Program name.'),
  'description?': type('string').describe('Loyalty Program description.'),
  'meta?': type({ '[string]': 'unknown' }).describe('Loyalty Program metadata.'),
  'state?': type("'inactive' | 'active' | 'draft'").describe(
    'Current state of the loyalty program.',
  ),
  'subscriptionPoolId?': type('string.uuid').describe('Loyalty Program subscription pool ID.'),
  'subscriptionGeneratorId?': type('string.uuid').describe(
    'Loyalty Program subscription generator ID.',
  ),
  'pattern?': type('string').describe('Subscription code pattern.'),
  'codeCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of available subscription codes.'),
  'documentId?': type('string.uuid').describe('Associated document identifier.'),
  'birthdayAttribute?': type('string').describe(
    'Contact attribute name used for birthday tracking.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the loyalty program was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the loyalty program was last modified.'),
})

export type LoyaltyProgram = typeof LoyaltyProgramSchema.infer

export const RedeemSchema = type({
  'cancelledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the redemption was cancelled'),
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the redemption was completed'),
  'contactId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the contact'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the redemption was created'),
  'debitTransactionId?': type('string.uuid').describe(
    'Unique identifier for the debit transaction',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the redemption expires'),
  'id?': type('string.uuid').describe('Unique identifier for the redemption'),
  'loyaltyProgramId?': type('string.uuid').describe('Unique identifier for the loyalty program'),
  'meta?': type({ '[string]': 'unknown' }).describe(
    'Additional metadata associated with the redemption',
  ),
  'rejectReason?': type('string').describe('Reason for rejection if the redemption was rejected'),
  'rejectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the redemption was rejected'),
  'rewardAttributionId?': type('string.uuid').describe(
    'Unique identifier for the reward attribution',
  ),
  'status?': type('string').describe('Current status of the redemption'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the redemption was last updated'),
})

export type Redeem = typeof RedeemSchema.infer

export const NodeResponseSchema = scope({
  NodeResponseSchema: {
    'args?': ['NodeResponseSchema[]', '@', 'array[object]'],
    'array?': ['NodeResponseSchema[]', '@', 'Array values for rule definition'],
    'boolean?': ['boolean', '@', 'Boolean values for rule definition'],
    'description?': ['string', '@', 'Description for rule definition'],
    'float?': ['number', '@', 'Float values for rule definition'],
    'int?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('int64'),
    'op?': ['string', '@', 'Operator selected for rule definition'],
    'string?': ['string', '@', 'Boolean values for rule definition'],
  },
}).export().NodeResponseSchema

export type NodeResponse = typeof NodeResponseSchema.infer

export const ValueResponseSchema = scope({
  NodeResponseSchema: NodeResponseSchema,
  ValueResponseSchema: {
    'array?': ['ValueResponseSchema[]', '@', 'Array values to define the rule'],
    'boolean?': ['boolean', '@', 'Boolean values for rule definition'],
    'contactProperty?': ['string', '@', 'string'],
    'date?': ['string', '@', 'Selected date for rule definition'],
    'eventProperty?': ['string', '@', 'Selected event property for rule definition'],
    'expression?': ['NodeResponseSchema', '@', 'Created expression for rule definition'],
    'number?': ['number', '@', 'Boolean values for rule definition'],
    'string?': ['string', '@', 'String values for rule definition'],
  },
}).export().ValueResponseSchema

export type ValueResponse = typeof ValueResponseSchema.infer

export const RuleConditionResponseSchema = scope({
  ValueResponseSchema: ValueResponseSchema,
  RuleConditionResponseSchema: {
    'and?': ['RuleConditionResponseSchema[]', '@', 'Metric to indicate AND between rules'],
    'lhs?': ['ValueResponseSchema', '@', 'Condition of the rule'],
    'op?': ['string', '@', 'Selected operator for the rule'],
    'or?': ['RuleConditionResponseSchema[]', '@', 'Metric to indicate OR between rules'],
    'rhs?': ['ValueResponseSchema', '@', 'Action of the rule'],
  },
}).export().RuleConditionResponseSchema

export type RuleConditionResponse = typeof RuleConditionResponseSchema.infer

export const TierGroupSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the tier group was created'),
  'downgradeStrategy?': type(
    "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
  ).describe(
    'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
  ),
  'id?': type('string.uuid').describe('Tier group unique identifier'),
  'loyaltyProgramId?': type('string.uuid').describe('Associated loyalty program Id'),
  'name?': type('string').describe('Tier group name'),
  'tierOrder?': type('string.uuid[]').describe(
    'Order of the tiers in the group in ascending order',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the tier group was last updated'),
  'upgradeStrategy?': type("'real_time' | 'membership_anniversary' | 'tier_anniversary'").describe(
    'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
  ),
  'upgradeSchedule?': type({
    'strategy?': type('string').describe('Schedule strategy type.'),
    'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
    'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
      'Duration unit for the schedule.',
    ),
    'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
      'Modifier for the duration.',
    ),
    'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
  }).describe('Schedule configuration for tier upgrades.'),
  'downgradeSchedule?': type({
    'strategy?': type('string').describe('Schedule strategy type.'),
    'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
    'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
      'Duration unit for the schedule.',
    ),
    'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
      'Modifier for the duration.',
    ),
    'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
  }).describe('Schedule configuration for tier downgrades.'),
})

export type TierGroup = typeof TierGroupSchema.infer

export const TierSchema = type({
  'accessConditions?': type(
    type({
      'balanceDefinitionId?': type('string.uuid').describe('Balance definition identifier'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'minimumValue?': type('number.integer').describe(
        'Minimum value required to access this tier',
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
    .array()
    .describe('Conditions required to access this tier'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'groupId?': type('string.uuid').describe('Associated group Id'),
  'imageRef?': type('string').describe('Tier image reference'),
  'loyaltyProgramId?': type('string.uuid').describe('Associated loyalty program Id'),
  'name?': type('string').describe('Tier name'),
  'tierId?': type('string.uuid').describe('Tier id'),
  'tierRewards?': type(
    type({
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'rewardId?': type('string.uuid').describe('Reward to be attributed on tier assignment'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
    .array()
    .describe('Rewards associated with this tier'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Tier = typeof TierSchema.infer

export const WalletPassInstallUrlSchema = type({
  url: type('string.url').describe(
    'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
  ),
})

export type WalletPassInstallUrl = typeof WalletPassInstallUrlSchema.infer

export const WalletPassRedeemRequestSchema = type({
  'amountSpent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
    ),
  'customData?': type({ '[string]': 'unknown' }).describe(
    "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
  ),
  'eventTag?': type('string').describe(
    'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
  ),
  'location?': type('string').describe(
    'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
  ),
})

export type WalletPassRedeemRequest = typeof WalletPassRedeemRequestSchema.infer

export const WalletPassRedeemResponseSchema = type({
  message: type('string').describe('Human-readable confirmation message.'),
  success: type('boolean').describe('Indicates whether the scan/redemption was recorded.'),
})

export type WalletPassRedeemResponse = typeof WalletPassRedeemResponseSchema.infer

export const AutomationWorkflowDefinitionSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the automation'),
  name: type('string').describe('Name of the automation'),
  'description?': type('string').describe(
    'Internal description of the automation, when it has one',
  ),
  version: type('string').describe(
    'Identifies the current content of the automation; `PUT /automation/workflows/{workflowId}` needs it',
  ),
  status: type("'active' | 'pause' | 'inactive'").describe(
    'active, pause, or inactive (a draft or a stopped automation)',
  ),
  'editor?': type('string').describe('Editor the automation was built with'),
  'editor_url?': type('string').describe(
    'Link that opens the automation in the Brevo automation editor; left out when not available',
  ),
  triggers: type(
    type({
      'id?': type('number.integer').describe(
        "Trigger id. Send it back as the trigger's `id` in `PUT /automation/workflows/{workflowId}` to keep the trigger.",
      ),
      'type?': type('string').describe(
        'Trigger type; `custom_event` for a custom event, whatever editor made it',
      ),
      'source?': type('string').describe('Where the event comes from, for example custom'),
      'reentry?': type({
        'allowed?': type('boolean').describe(
          'False: each contact runs the workflow at most once, ever',
        ),
        'delay?': type('string').describe(
          'Minimum time before a contact can enter again, ISO 8601; left out when none',
        ),
      }).describe(
        'Whether a contact can enter the automation again. The same for every trigger of the workflow.',
      ),
      'event_name?': type('string').describe("custom_event only. The custom event's name."),
      'lists?': type('unknown[]').describe(
        'Lists that start the automation, each `{"id", "name"}`',
      ),
      'segment?': type('unknown').describe('The segment `{"id", "name"}`'),
      'schedule?': type('unknown').describe(
        'When the trigger runs, as written to `POST /automation/workflows` (day_of_week is ISO, 1=Monday ... 7=Sunday)',
      ),
      'attribute?': type('string').describe('anniversary only. The date attribute.'),
      'when?': type('string').describe(
        'anniversary only. same_day, before_the_date or after_the_date.',
      ),
      'offset?': type('unknown').describe('anniversary only. `{"duration", "unit"}`.'),
      'incomplete?': type('boolean').describe(
        'True when the trigger was saved in the editor without its required choice (a custom event with no event, a list trigger with no list). It starts nothing, and the workflow cannot be edited through the API until it is completed in the editor.',
      ),
      '+': 'delete',
    }),
  )
    .array()
    .describe(
      'Entry triggers, each with `id`, `type`, `source` and `reentry` `{"allowed", "delay"}`, plus the trigger\'s settings with the same names as in `POST /automation/workflows`, when they are stored: `lists` [`{"id", "name"}`], `segment` `{"id", "name"}`, `schedule` `{"time", "timezone", "interval", "day_of_week", ...}`, `attribute`, `when` and `offset` `{"duration", "unit"}` for anniversary, `event_name` for a custom event. A custom event trigger has type `custom_event`, whatever editor made it. A setting that is not stored is left out.\n',
    ),
  steps: type(
    type({
      id: type('number.integer').describe('Step id assigned by Brevo'),
      type: type('string').describe(
        'Step type. Besides the types `POST /automation/workflows` accepts, the read view returns the types set in the Brevo editor: wait_until_event, conditional_split, smart_split, send_whatsapp, send_push, notify_by_email, send_one_to_one_email, assign_user, update_company_attribute, create_task, create_deal, duplicate_deal, update_deal_attribute, and `other` for any other type. More types may be added.',
      ),
      next: type('number.integer | null').describe(
        'Id of the step that runs after this one; null at the end of a path, and for a step that branches',
      ),
      '+': 'delete',
    }),
  )
    .array()
    .describe(
      'Steps in path order, each with `id`, `type` and `next` (the following step id, or null). A delay reads back as `wait` `{"mode", "duration"}`; an email, SMS, WhatsApp or push message as `message` `{"channel", "template_id"}`, and an email `message` also has `template_name` and `subject`, the name and subject of the template the step sends (its copy; left out when the template is missing), and `source_template_id` when known. Conditions and splits carry their branches, and their own `next` is null. A `percentage_split` reads back both as `split.variants` and as a `percentage_split` object, in the shape create and update take. The settings of a step are in the object named after its type, with the same names as in `POST /automation/workflows`, when they are stored: `add_to_list` and `remove_from_list` `{"lists"}`, `update_contact_attribute` `{"attribute", "action", "type", "value", "index", "date_mode", "operation"}`, `call_webhook` `{"url", "include_contact_attributes", "include_event_data"}`, `send_sms` `{"sender", "content" or "template_id", "sms_type", "send_window", "event_data", ...}`, `send_email` `{"tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` next to its `message`, `blocklist_contact` `{"scope", "senders"}`, `delete_contact` `{}`, `start_another_workflow` `{"workflow_id", "step_id", "workflow_name", "step_name"}` and `go_to_step` `{"step"}`. Webhook auth and headers are never returned, and a webhook `url` reads back as its origin only (`https://host`): its path and query can hold a secret. A setting that is not stored is left out.\n',
    ),
}).describe('An automation workflow as `GET /automation/workflows/{workflowId}` returns it')

export type AutomationWorkflowDefinition = typeof AutomationWorkflowDefinitionSchema.infer

export const AutomationWorkflowEditableSchema = type({
  version: type('string').describe("The workflow's current version, also inside `request`"),
  request: type('unknown').describe(
    "The body of `PUT /automation/workflows/{workflowId}`, with `version`, ready to edit. It keeps each send_email step's source `template_id`, so sending it back unchanged keeps the step's copy of the template.",
  ),
  templates: type({
    '[string]': type({
      'template_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The template the step sends (its copy)'),
      'name?': type('string').describe('Left out when the template is missing'),
      'subject?': type('string').describe('Left out when the template is missing'),
      'source_template_id?': type('number.integer').describe(
        'The template it was copied from, when known',
      ),
    }),
  }).describe('For each send_email step, keyed by its id in `request`: the email it sends'),
  unsupported: type(
    type({
      'kind?': type('string').describe('trigger, step, condition or workflow'),
      'id?': 'number.integer',
      'type?': 'string',
      'reason?': 'string',
    }),
  )
    .array()
    .describe(
      'Parts of the workflow the API cannot express. When not empty, the workflow can only be edited in the Brevo automation editor.',
    ),
  preserved: type({
    'conditions?': type(
      type({
        'kind?': "'exit' | 'reset'",
        'id?': 'number.integer',
        'type?': type('string').describe("The condition's stored event name"),
      }),
    )
      .array()
      .describe('Exit and reset conditions of the workflow'),
    'settings?': type(
      type({
        'path?': type('string').describe(
          'Path of the trigger or step in `request`, for example steps[2]',
        ),
        'id?': 'number.integer',
        'fields?': 'string[]',
      }),
    )
      .array()
      .describe('For each trigger or step of `request`, the stored settings it does not show'),
  }).describe('Stored settings that `request` does not show and that an update keeps'),
}).describe('An automation workflow as an editable body, returned with `format=request`')

export type AutomationWorkflowEditable = typeof AutomationWorkflowEditableSchema.infer

export const AutomationChannelMetricsSchema = type({
  'sent?': 'number.integer',
  'delivered?': 'number.integer',
  'deliverability_rate?': 'number | null',
  'opens?': 'number.integer | null',
  'unique_opens?': 'number.integer | null',
  'open_rate?': 'number | null',
  'clicks?': 'number.integer | null',
  'unique_clicks?': 'number.integer | null',
  'click_through_rate?': 'number | null',
  'click_to_open_rate?': 'number | null',
  'soft_bounces?': 'number.integer | null',
  'hard_bounces?': 'number.integer | null',
  'unsubscribes?': 'number.integer | null',
  'unsubscribe_rate?': 'number | null',
  'spam_complaints?': 'number.integer | null',
  'spam_complaint_rate?': 'number | null',
  'untrackable_contacts?': type('number.integer | null').describe(
    'Contacts whose opens cannot be tracked (email only)',
  ),
}).describe(
  'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
)

export type AutomationChannelMetrics = typeof AutomationChannelMetricsSchema.infer

export const AutomationWorkflowMetricsSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the automation workflow'),
  'name?': type('string').describe('Name of the automation workflow'),
  'status?': type("'active' | 'pause' | 'inactive'").describe('Current status of the workflow'),
  'date_range?': type({
    'period?': type('string').describe(
      'The `date_range` preset used, `custom` for `from_date` and `to_date`, or `all_time` when neither was given',
    ),
    'from?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Start of the range, UTC (`YYYY-MM-DDThh:mm:ssZ`). For `all_time`, 15 minutes before the workflow was created.',
    ),
    'to?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'End of the range, UTC. For a preset or `all_time`, when the request was served; for a `to_date` given as a date, 23:59:59 that day.',
    ),
  }).describe('The date range the metrics cover'),
  'throughput?': type({
    'started?': type('number.integer').describe('Contacts that started the workflow'),
    'finished?': type('number.integer').describe('Contacts that reached the end of the workflow'),
    'suspended?': type('number.integer').describe('Contacts that left the workflow before its end'),
    'active_now?': type({
      'count?': 'number.integer',
      'as_of?': type('string').describe('When the count was taken'),
    }).describe('Contacts in the workflow when the request was served'),
    'entry_breakdown?': type({
      'through_displayed_triggers?': 'number.integer',
      'through_deleted_triggers?': 'number.integer',
    }).describe(
      'Contacts that started the workflow through the triggers it has now, and through triggers that were deleted since',
    ),
  }).describe('Contacts over the date range, except `active_now`, which is a snapshot'),
  'conversions?': type(
    type({
      'currency?': type('string').describe('Currency of `revenue`'),
      'events?': type(
        type({
          'id?': type('number.integer').describe('ID of the conversion event'),
          'name?': type('string').describe('Name of the conversion event'),
          'count?': type('number.integer').describe('Number of conversions'),
          'revenue?': type('number').describe('Revenue of the conversions'),
        }),
      ).array(),
    }),
  )
    .or('null')
    .describe(
      "Conversion events attributed to the workflow's message steps, each summed over the steps. `null` when the workflow has no conversion data, or conversion tracking is not enabled for the account.",
    ),
  'channels?': type({ '[string]': AutomationChannelMetricsSchema }).describe(
    'Message metrics summed per channel, keyed by channel (`email`, `sms`, `whatsapp`, `push`). Only the channels the workflow sends through are present.',
  ),
  'steps?': type(
    type({
      'id?': type('number.integer').describe('ID of the step'),
      'type?': type('string').describe('Type of the step'),
      'channel?': type('string | null').describe(
        'Channel of a message step (`email`, `sms`, `whatsapp` or `push`), `null` otherwise',
      ),
      'contacts?': type('number.integer').describe(
        'Contacts that went through the step over the date range',
      ),
      'metrics?': type(AutomationChannelMetricsSchema)
        .or('null')
        .describe('Message metrics of a message step, `null` otherwise'),
    }),
  )
    .array()
    .describe('Only with `include=steps`. Every step of the workflow, in order.'),
})

export type AutomationWorkflowMetrics = typeof AutomationWorkflowMetricsSchema.infer

export const GetExtendedCampaignOverviewSchema = type(
  type({
    'attachmentFile?': type('string').describe(
      'Url of the attachment file. Only available if the campaign has an attachment.',
    ),
    'abTesting?': type('boolean').describe(
      'Status of A/B Test for the campaign. abTesting = false means it is disabled, & abTesting = true means it is enabled.',
    ),
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('ID of the campaign'),
    name: type('string').describe('Name of the campaign'),
    'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
    'scheduledAt?': type('string').describe(
      'UTC date-time on which campaign is scheduled (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    ),
    'sendAtBestTime?': type('boolean').describe(
      'It is true if you have chosen to send your campaign at best time, otherwise it is false',
    ),
    'splitRule?': type('number.integer').describe(
      'The size of your ab-test groups. Only available if `abTesting` flag of the campaign is `true`',
    ),
    status: type(
      "'draft' | 'sent' | 'archive' | 'queued' | 'suspended' | 'in_process' | 'in_review' | 'cancelling' | 'cancelled'",
    ).describe('Status of the campaign'),
    'subject?': type('string').describe(
      'Subject of the campaign. Only available if `abTesting` flag of the campaign is `false`',
    ),
    'subjectA?': type('string').describe(
      'Subject A of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
    ),
    'subjectB?': type('string').describe(
      'Subject B of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
    ),
    type: type("'classic' | 'trigger'").describe('Type of campaign'),
    'winnerCriteria?': type('string').describe(
      'Criteria for the winning version. Only available if `abTesting` flag of the campaign is `true`',
    ),
    'winnerDelay?': type('number.integer').describe(
      'The duration of the test in hours at the end of which the winning version will be sent. Only available if `abTesting` flag of the campaign is `true`',
    ),
  }),
).and(
  type({
    'attachmentUrl?': type('string').describe(
      'URL of the attachment file associated with the campaign. Empty string if no attachment is present.',
    ),
    createdAt: type('string').describe(
      'Creation UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    ),
    'emailExpirationDate?': type({
      'duration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Duration of the email expiry'),
      'unit?': type("'days' | 'weeks' | 'months'").describe('Unit of the duration'),
    }).describe(
      'Expiration date configuration for the email campaign, if set. Contains the duration and unit of the email expiry.',
    ),
    footer: type('string').describe('Footer of the campaign'),
    header: type('string').describe('Header of the campaign'),
    htmlContent: type('string').describe('HTML content of the campaign'),
    'inlineImageActivation?': type('boolean').describe(
      'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email.',
    ),
    'mirrorActive?': type('boolean').describe(
      'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
    ),
    modifiedAt: type('string').describe(
      'UTC date-time of last modification of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    ),
    'recurring?': type('boolean').describe(
      'FOR TRIGGER ONLY ! Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times',
    ),
    replyTo: type('string.email').describe('Email defined as the "Reply to" of the campaign'),
    'returnBounce?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Total number of non-delivered campaigns for a particular campaign id.'),
    sender: type({
      'email?': type('string.email').describe('Sender email of the campaign'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Sender id of the campaign'),
      'name?': type('string').describe('Sender name of the campaign'),
    }),
    'sentDate?': type('string').describe(
      "Sent UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if 'status' of the campaign is 'sent'",
    ),
    'shareLink?': type('string').describe(
      'Link to share the campaign on social media. For trigger campaigns, this returns a descriptive message instead of a URL. For classic campaigns that have not been sent, this also returns a descriptive message.',
    ),
    'tag?': type('string').describe('Tag of the campaign'),
    'tags?': type('string[]').describe('List of tags of the campaign'),
    testSent: type('boolean').describe(
      'Retrieved the status of test email sending. (true=Test email has been sent  false=Test email has not been sent)',
    ),
    'toField?': type('string').describe('Customisation of the "to" field of the campaign'),
    'utmCampaignValue?': type('string').describe(
      "The utm_campaign value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the campaign name if neither is configured. Only returned when UTM tracking is enabled on the campaign.",
    ),
    'utmContent?': type('string').describe(
      "The utm_content value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
    ),
    'utmID?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        "Legacy numeric utm_id value applied to the campaign's tracking links. Present only when UTM tracking is enabled on the campaign and the resolved utm_id is numeric (typically the campaign's ID). For customer-supplied non-numeric values (for example `promo_042`), read `utmId` (string) instead. Kept for backward compatibility.",
      ),
    'utmId?': type('string').describe(
      "The utm_id value applied to the campaign's tracking links, returned verbatim as a string. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels. Preferred field for new consumers — covers both numeric IDs and customer-supplied non-numeric strings.",
    ),
    'utmMedium?': type('string').describe(
      "The utm_medium value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the default `email` if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
    ),
    'utmSource?': type('string').describe(
      "The utm_source value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the account default (`brevo` or `sendinblue`) if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
    ),
    'utmTerm?': type('string').describe(
      "The utm_term value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
    ),
  }),
)

export type GetExtendedCampaignOverview = typeof GetExtendedCampaignOverviewSchema.infer

export const GetCampaignRecipientsSchema = type({
  'excludedSegments?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Segment ID excluded from the campaign'),
  )
    .array()
    .describe('Segment IDs excluded from the campaign'),
  exclusionLists: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List IDs excluded of the campaign'),
  ).array(),
  lists: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List IDs included in the campaign'),
  ).array(),
  'segments?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Segment ID included in the campaign'),
  )
    .array()
    .describe('Segment IDs included in the campaign'),
})

export type GetCampaignRecipients = typeof GetCampaignRecipientsSchema.infer

export const GetDeviceBrowserStatsSchema = type({
  clickers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of total clicks for the campaign using the particular browser'),
  uniqueClicks: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unique clicks for the campaign using the particular browser'),
  uniqueViews: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unique openings for the campaign using the particular browser'),
  viewed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of openings for the campaign using the particular browser'),
})

export type GetDeviceBrowserStats = typeof GetDeviceBrowserStatsSchema.infer

export const GetExtendedCampaignStatsSchema = type({
  campaignStats: type(GetCampaignStatsSchema)
    .array()
    .describe('List-wise statistics of the campaign.'),
  globalStats: GetCampaignStatsSchema.describe('Overall statistics of the campaign'),
  linksStats: type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe(
    'Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`.',
  ),
  mirrorClick: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of clicks on mirror link'),
  remaining: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of remaining emails to send'),
  'statsByBrowser?': type({ '[string]': GetDeviceBrowserStatsSchema }).describe(
    'Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`.',
  ),
  'statsByDevice?': type({
    'desktop?': type({ '[string]': GetDeviceBrowserStatsSchema }).describe(
      'Statistics of the campaign on the basis of desktop devices',
    ),
    'mobile?': type({ '[string]': GetDeviceBrowserStatsSchema }).describe(
      'Statistics of the campaign on the basis of mobile devices',
    ),
    'tablet?': type({ '[string]': GetDeviceBrowserStatsSchema }).describe(
      'Statistics of the campaign on the basis of tablet devices',
    ),
    'unknown?': type({ '[string]': GetDeviceBrowserStatsSchema }).describe(
      'Statistics of the campaign on the basis of unknown devices',
    ),
  }),
  'statsByDomain?': type({ '[string]': GetCampaignStatsSchema }).describe(
    'Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`.',
  ),
})

export type GetExtendedCampaignStats = typeof GetExtendedCampaignStatsSchema.infer

export const AbTestVersionClicksSchema = type(
  type({
    clickRate: type('string').describe('Percentage of clicks of link with respect to total clicks'),
    clicksCount: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of times a link is clicked'),
    link: type('string').describe('URL of the link'),
  }),
)
  .array()
  .describe('Information on clicked links for a particular version')

export type AbTestVersionClicks = typeof AbTestVersionClicksSchema.infer

export const AbTestVersionStatsSchema = type({
  'Version A': type('string').describe('percentage of an event for version A'),
  'Version B': type('string').describe('percentage of an event for version B'),
}).describe('Percentage of a particular event for both versions')

export type AbTestVersionStats = typeof AbTestVersionStatsSchema.infer

export const SendReportSchema = type({
  email: type({
    body: type('string').describe('Custom text message to be presented in the report email.'),
    to: type(type('string.email').describe('Email address of the recipient'))
      .array()
      .describe('Email addresses of the recipients'),
  }).describe('Custom attributes for the report email.'),
  'language?': type("'fr' | 'es' | 'pt' | 'it' | 'de' | 'en'").describe(
    'Language of email content for campaign report sending.',
  ),
})

export type SendReport = typeof SendReportSchema.infer

export const SendTestEmailSchema = type({
  'emailTo?': type(type('string.email').describe('Email addres of the recipient'))
    .array()
    .describe(
      'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
    ),
})

export type SendTestEmail = typeof SendTestEmailSchema.infer

export const PostSendFailedSchema = type({
  'blackListedEmails?': type(
    type('string.email').describe(
      "Email addresses which are blacklisted. ONLY FOR email-campign's sendTest OR smtp-template's sendTest api's.",
    ),
  ).array(),
  code: type('string').describe('Response code'),
  message: type('string').describe('Response message'),
  'unexistingEmails?': type(
    type('string.email').describe(
      'Email addresses you tried to sent an email to, but not existing in your contacts',
    ),
  ).array(),
  'withoutListEmails?': type(
    type('string.email').describe('Email addresses you sent an email to, without a contact list'),
  ).array(),
})

export type PostSendFailed = typeof PostSendFailedSchema.infer

export const UpdateCampaignStatusSchema = type({
  'status?': type(
    "'suspended' | 'archive' | 'darchive' | 'sent' | 'queued' | 'replicate' | 'replicateTemplate' | 'cancel' | 'draft'",
  ).describe(
    'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
  ),
}).describe('Status of the campaign')

export type UpdateCampaignStatus = typeof UpdateCampaignStatusSchema.infer

export const GetSmsCampaignOverviewSchema = type({
  content: type('string').describe('Content of the SMS Campaign'),
  createdAt: type('string').describe(
    'Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the SMS Campaign'),
  modifiedAt: type('string').describe(
    'UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  name: type('string').describe('Name of the SMS Campaign'),
  'organisationPrefix?': type('string').describe(
    'A recognizable prefix added as the Brand Name before the message content. Empty string if not set.',
  ),
  'scheduledAt?': type('string').describe(
    'UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled.',
  ),
  sender: type('string').describe('Sender of the SMS Campaign'),
  'sentDate?': type('string').describe(
    "UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'.",
  ),
  status: type("'draft' | 'sent' | 'archive' | 'queued' | 'suspended' | 'inProcess'").describe(
    'Status of the SMS Campaign',
  ),
  'unsubscribeInstruction?': type('string').describe(
    'Instructions to unsubscribe from future communications. Empty string if not set.',
  ),
})

export type GetSmsCampaignOverview = typeof GetSmsCampaignOverviewSchema.infer

export const GetSmsCampaignStatsSchema = type({
  answered: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of replies to the SMS'),
  delivered: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of delivered SMS'),
  hardBounces: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of hardbounced SMS'),
  processing: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of processing SMS'),
  sent: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of sent SMS'),
  softBounces: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of softbounced SMS'),
  unsubscriptions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of unsubscription SMS'),
})

export type GetSmsCampaignStats = typeof GetSmsCampaignStatsSchema.infer

export const WhatsappCampStatsSchema = type({
  delivered: 'number.integer',
  notSent: 'number.integer',
  read: 'number.integer',
  sent: 'number.integer',
  unsubscribe: 'number.integer',
})

export type WhatsappCampStats = typeof WhatsappCampStatsSchema.infer

export const VariablesItemsSchema = type({
  'datatype?': 'string',
  'default?': 'string',
  'name?': 'string',
})

export type VariablesItems = typeof VariablesItemsSchema.infer

export const CompanySchema = type({
  'attributes?': type({}).describe('Company attributes with values'),
  'id?': type('string').describe('Unique company id'),
  'linkedContactsIds?': type('number.integer[]').describe(
    'Contact ids for contacts linked to this company',
  ),
  'linkedDealsIds?': type('string[]').describe('Deal ids for deals linked to this company'),
}).describe('Company Details')

export type Company = typeof CompanySchema.infer

export const DealSchema = type({
  'id?': type('string').describe('Unique deal id'),
  'attributes?': type({}).describe('Deal attributes with values'),
  'linkedContactsIds?': type('number.integer[]').describe(
    'Contact ids for contacts linked to this deal',
  ),
  'linkedCompaniesIds?': type('string[]').describe(
    'Companies ids for companies linked to this deal',
  ),
}).describe('Deal Details')

export type Deal = typeof DealSchema.infer

export const FileDataSchema = type({
  'id?': type('string').describe('Unique file id'),
  'name?': type('string').describe('Name of uploaded file'),
  'authorId?': type('string').describe('Account id of user which created the file'),
  'contactId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contact id of contact on which file is uploaded'),
  'dealId?': type('string').describe('Deal id linked to a file'),
  'companyId?': type('string').describe('Company id linked to a file'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size of file in bytes'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('File created date/time'),
}).describe('File data that is uploaded')

export type FileData = typeof FileDataSchema.infer

export const NoteSchema = type({
  'id?': type('string').describe('Unique note Id'),
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
    ),
  'contactIds?': type('number.integer[]').describe('Contact ids linked to a note'),
  'companyIds?': type('string[]').describe('Company ids linked to a note'),
  'dealIds?': type('string[]').describe('Deal ids linked to a note'),
  'authorId?': type({}).describe('Account details of user which created the note'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Note created date/time'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Note updated date/time'),
}).describe('Note Details')

export type Note = typeof NoteSchema.infer

export const NoteDataSchema = type({
  'companyIds?': type('string[]').describe('Company Ids linked to a note'),
  'contactIds?': type('number.integer[]').describe('Contact Ids linked to a note'),
  'dealIds?': type('string[]').describe('Deal Ids linked to a note'),
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
    ),
}).describe('Note data to be saved')

export type NoteData = typeof NoteDataSchema.infer

export const PipelineSchema = type({
  'pipeline?': type('string').describe('Pipeline id'),
  'pipeline_name?': type('string').describe('Pipeline Name'),
  'stages?': type(
    type({
      'id?': type('string').describe('Stage id'),
      'name?': type('string').describe('Stage name'),
    }).describe('Stage details'),
  )
    .array()
    .describe('List of pipeline stages'),
}).describe('Pipeline details with stages')

export type Pipeline = typeof PipelineSchema.infer

export const PipelinesSchema = type(PipelineSchema).array().describe('List of pipeline')

export type Pipelines = typeof PipelinesSchema.infer

export const TaskSchema = type({
  'id?': type('string').describe('Unique task id'),
  taskTypeId: type('string').describe('Id for type of task e.g Call / Email / Meeting etc.'),
  name: type('string').describe('Name of task'),
  'companiesIds?': type('string[]').describe('Companies ids for companies a task is linked to'),
  'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
  'contactsIds?': type('number.integer[]').describe('Contact ids for contacts linked to this task'),
  'assignToId?': type('string').describe('Account id of the user assigned to this task'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task due date and time'),
  'notes?': type('string').describe('Notes added to a task'),
  'done?': type('boolean').describe('Whether the task is marked as done'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task creation date/time'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task last update date/time'),
}).describe('Task Details')

export type Task = typeof TaskSchema.infer

export const TaskReminderSchema = type({
  types: type("'email' | 'push'").array().describe('Type of task reminder e.g email, push'),
  unit: type("'minutes' | 'hours' | 'weeks' | 'days'").describe(
    'Unit of time before reminder is to be sent',
  ),
  value: type('number.integer').describe('Value of time unit before reminder is to be sent'),
}).describe('Task reminder date/time for a task')

export type TaskReminder = typeof TaskReminderSchema.infer

export const GetSmtpTemplateOverviewSchema = type({
  createdAt: type('string').describe(
    'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  'doiTemplate?': type('boolean').describe(
    'It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call.',
  ),
  htmlContent: type('string').describe('HTML content of the template'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the template'),
  isActive: type('boolean').describe('Status of template (true=active, false=inactive)'),
  modifiedAt: type('string').describe(
    'Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  ),
  name: type('string').describe('Name of the template'),
  replyTo: type('string.email').describe('Email defined as the "Reply to" for the template'),
  sender: type({
    'email?': type('string.email').describe('From email for the template'),
    'id?': type('string').describe('Sender id of the template'),
    'name?': type('string').describe('Sender name for the template'),
  }),
  subject: type('string').describe('Subject of the template'),
  tag: type('string').describe('Tag of the template'),
  testSent: type('boolean').describe(
    'Status of test sending for the template (true=test email has been sent, false=test email has not been sent)',
  ),
  toField: type('string').describe('Customisation of the "to" field for the template'),
  'customTemplateId?': type('string').describe(
    'Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID.',
  ),
})

export type GetSmtpTemplateOverview = typeof GetSmtpTemplateOverviewSchema.infer

export const SendTransacSmsSchema = type(
  type({
    'organisationPrefix?': type('string').describe(
      'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
    ),
    recipient: type('string').describe(
      "Mobile number to send SMS with the country code. Must contain between 6 and 15 digits, optionally prefixed with '+'.\n",
    ),
    sender: type('string')
      .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
      .describe(
        'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters.** Alphanumeric sender names (up to 11 characters) must contain only letters and digits. Numeric sender names (12-15 characters) must contain only digits.\n',
      ),
    'tag?': type('string')
      .or(type('string[]').and(type('unknown[] <= 10')))
      .describe(
        'Tag of the message. Can be a single string or an array of strings (maximum 10 tags). Each tag must be a non-empty string.\n',
      ),
    'type?': type("'transactional' | 'marketing'").describe(
      'Type of the SMS. Marketing SMS messages are those sent typically with marketing content. Transactional SMS messages are sent to individuals and are triggered in response to some action, such as a sign-up, purchase, etc.',
    ),
    'unicodeEnabled?': type('boolean').describe(
      'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
    ),
    'webUrl?': type('string.url').describe(
      'Webhook to call for each event triggered by the message (delivered etc.)',
    ),
    'params?': type({ '[string]': 'unknown' }).describe(
      'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}. These are the placeholder variables in the template that will be replaced with the corresponding values passed in the params object. Applicable only if `templateId` is used.',
    ),
  }),
).and(
  type(
    type({
      templateId: type('number.integer').describe(
        "Template ID to send SMS with the template. When provided, overrides the content parameter. Mandatory if 'content' is not passed.",
      ),
      'content?': 'unknown',
    }).describe('Send SMS using a template ID.'),
  ).or(
    type({
      content: type('string').describe(
        "Content of the message. If more than **160 characters** long, will be sent as multiple text messages. Mandatory if 'templateId' is not passed, ignored if 'templateId' is passed.\n",
      ),
      'templateId?': 'unknown',
    }).describe('Send SMS using direct content.'),
  ),
)

export type SendTransacSms = typeof SendTransacSmsSchema.infer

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
      schema: type({
        code: type
          .enumerated(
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
          )
          .describe('Error code displayed in case of a failure'),
        message: type('string').describe('Readable message associated to the failure'),
      }),
    },
  },
  description: 'bad request',
}
export const CustomRoleErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        code: type('string').describe('Error code.'),
        message: type('string').describe('Readable message associated to the failure.'),
        'role_id?': type('string').describe(
          'Existing role with the same permissions (`role_duplicate_privileges` only).',
        ),
      }),
    },
  },
  description: 'Error',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    },
  },
  description: 'successfully created',
}
export const CreatedProcessIdResponse = {
  content: {
    'application/json': {
      schema: type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    },
  },
  description: 'process id created',
}
export const BatchEventsAcceptedResponse = {
  description: 'Batch accepted - all events have been added to the processing queue',
  content: {
    'application/json': {
      schema: BatchAcceptedResponseSchema,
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
      schema: BatchEventsResponseSchema,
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
      schema: BatchEventsResponseSchema,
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

export const getAccountHandler = defineHandler({
  response: {
    '~standard': type(
      type(
        type({
          organization_id: type('string').describe('Unique identifier for the organization'),
          user_id: type('number.integer').describe('Unique identifier for the user'),
          enterprise: type('boolean').describe('Indicates if the account has enterprise features'),
          companyName: type('string').describe('Name of the company'),
          email: type('string.email').describe('Login Email'),
          firstName: type('string').describe('First Name'),
          lastName: type('string').describe('Last Name'),
        }),
      ).and(
        type({
          'address?': type({
            city: type('string').describe('City information'),
            country: type('string').describe('Country information'),
            street: type('string').describe('Street information'),
            zipCode: type('string').describe('Zip Code information'),
          }).describe('Address informations'),
        }),
      ),
    ).and(
      type({
        'marketingAutomation?': type({
          enabled: type('boolean').describe(
            'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
          ),
          'key?': type('string').describe('Marketing Automation Tracker ID'),
        }),
        plan: type(
          type({
            credits: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Remaining credits of the user'),
            creditsType: type("'sendLimit'").describe(
              'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
            ),
            'endDate?': type('string').describe(
              'Date of the period from which the plan will end\n(Unix timestamp format)',
            ),
            'startDate?': type('string').describe(
              'Date of the period from which the plan will start\n(Unix timestamp format)',
            ),
            type: type("'payAsYouGo' | 'free' | 'subscription' | 'sms'").describe(
              'Displays the plan type of the user',
            ),
          }),
        )
          .array()
          .describe('Information about your plans and credits'),
        'planVerticals?': type(
          type({
            planCategory: type("'Marketing' | 'Chat' | 'CRM'").describe('Category of the plan'),
            planType: type('string').describe('Type of plan within the category'),
            name: type('string').describe('Name of the plan'),
            status: type("'active' | 'inactive'").describe('Current status of the plan'),
            'startDate?': type('string').describe('Plan start date (Unix timestamp)'),
            'endDate?': type('string').describe('Plan end date (Unix timestamp)'),
            'users?': type({
              purchasedSeats: type('string').describe('Number of purchased user seats'),
              usedSeats: type('string').describe('Number of used user seats'),
            }).describe('User seat information for the plan'),
            'credits?': type('string').describe(
              'Credits allocated for this plan category (optional, may not be present for all plan categories)',
            ),
          }),
        )
          .array()
          .describe('Detailed information about different plan categories'),
        relay: type({
          data: type({
            port: type('number.integer').describe('Port used for SMTP Relay'),
            relay: type('string').describe('URL of the SMTP Relay'),
            userName: type('string.email').describe(
              'Email to use as login on transactional platform',
            ),
          }).describe('Data regarding the transactional email account'),
          enabled: type('boolean').describe(
            'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
          ),
        }).describe('Information about your transactional email account'),
      }),
    )['~standard'],
  },
})

export const postCorporateGroupHandler = defineHandler({
  json: {
    '~standard': type({
      groupName: type('string').describe('The name of the group of sub-accounts'),
      'subAccountIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Pass the list of sub-account Ids to be included in the group'),
    })['~standard'],
  },
  response: { '~standard': type({ 'id?': 'string' })['~standard'] },
})

export const putCorporateGroupUnlinkGroupIdSubAccountsHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      subAccountIds: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of sub-account ids'),
    })['~standard'],
  },
})

export const getCorporateGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'group?': type({
        'createdAt?': type('string').describe('Group creation date'),
        'groupName?': type('string').describe('Name of the group'),
        'id?': type('string').describe('Group id'),
      }),
      'sub-accounts?': type(
        type({
          'companyName?': type('string').describe('Name of the sub-account organzation'),
          'createdAt?': type('string').describe('Creation date of the sub-account organzation'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the sub-account organzation'),
        }),
      ).array(),
      'users?': type(
        type({
          'email?': type('string').describe('Email address of the user'),
          'firstName?': type('string').describe('First name of the user'),
          'lastName?': type('string').describe('Last name of the user'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const putCorporateGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'groupName?': type('string').describe('The name of the group of sub-accounts'),
      'subAccountIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Pass the list of sub-account Ids to be included in the group'),
    })['~standard'],
  },
})

export const deleteCorporateGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getCorporateGroupsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'groupName?': type('string').describe('The name of the group of sub-accounts'),
        'id?': type('string').describe('Unique id of the group'),
      }),
    ).array()['~standard'],
  },
})

export const getCorporateInvitedUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'users?': type(
        type({
          email: type('string').describe('Email address of the user.'),
          feature_access: type({
            'analytics?': type('string[]').describe('Analytics dashboard accessibility'),
            'api_keys?': type('string[]').describe('Api keys accessiblity.'),
            'apps_management?': type('string[]').describe(
              'Apps management accessiblity | Not available in\nENTv2',
            ),
            'create_sub_organizations?': type('string[]').describe(
              'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
            ),
            'manage_sub_organizations?': type('string[]').describe(
              'Authorization to manage and access sub-organizations\nin the admin account.',
            ),
            'my_plan?': type('string[]').describe('My plan accessiblity.'),
            'sub_organization_groups?': type('string[]').describe(
              'Group creation, modification or deletion\naccessibility',
            ),
            'user_management?': type('string[]').describe('User management accessiblity.'),
          }).describe(
            'Feature accessiblity given to the user. (Required only\nif status is active)',
          ),
          groups: type({
            'id?': type('string').describe('group id'),
            'name?': type('string').describe('group name'),
          }).describe('Admin user groups list'),
          is_owner: type('string').describe(
            'Flag for indicating is user owner of the organization.',
          ),
          status: type('string').describe('Status of the invited user.'),
        }),
      )
        .array()
        .describe('Get invited users list'),
    })['~standard'],
  },
})

export const getCorporateIpHandler = defineHandler({
  response: {
    '~standard': type(
      type({ 'domain?': 'string', 'ip?': 'string', 'transactional?': 'boolean' }),
    ).array()['~standard'],
  },
})

export const getCorporateMasterAccountHandler = defineHandler({
  response: {
    '~standard': type({
      'billingInfo?': type({
        'address?': type({
          'countryCode?': type('string').describe('Country code'),
          'locality?': type('string').describe('Locality'),
          'postalCode?': type('string').describe('Postal code'),
          'stateCode?': type('string').describe('State code'),
          'streetAddress?': type('string').describe('Street address'),
        }).describe('Billing address of master account'),
        'companyName?': type('string').describe('Company name of master account'),
        'email?': type('string').describe('Billing email id of master account'),
        'name?': type({
          'familyName?': type('string').describe('Last name for billing'),
          'givenName?': type('string').describe('First name for billing'),
        }).describe('Billing name of master account holder'),
      }).describe('Billing details of the master account organization'),
      'companyName?': type('string').describe('Company name of master account organization'),
      'currencyCode?': type('string').describe('Currency code of the master account organization'),
      'email?': type('string').describe('Email id of master account'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the master account organization'),
      'planInfo?': type({
        'currencyCode?': type('string').describe('Plan currency'),
        'features?': type(
          type({
            'name?': type('string').describe('Name of the feature'),
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity provided in the plan'),
            'quantityWithOverages?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity with overages provided in the plan (only\napplicable on ENTv2)'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity remaining in the plan'),
            'unitValue?': type('string').describe('Unit value of the feature'),
            'used?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity consumed by master'),
            'usedOverages?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
              ),
          }),
        )
          .array()
          .describe('List of provided features in the plan'),
        'nextBillingAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Timestamp of next billing date'),
        'planPeriod?': type("'month' | 'year'").describe('Plan period type'),
        'price?': type('number').describe('Plan amount'),
        'subAccounts?': type('number.integer').describe('Number of sub-accounts'),
      }).describe('Plan details'),
      'timezone?': type('string').describe('Timezone of the master account organization'),
    })['~standard'],
  },
})

export const postCorporateSsoTokenHandler = defineHandler({
  json: {
    '~standard': type({ email: type('string').describe('User email of admin account') })[
      '~standard'
    ],
  },
  response: { '~standard': GetSsoTokenSchema['~standard'] },
})

export const getCorporateSubAccountHandler = defineHandler({
  query: {
    '~standard': type({
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      limit: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe('Total number of subaccounts'),
      'subAccounts?': type(
        type({
          active: type('boolean').describe('Whether the sub-account is active or not'),
          companyName: type('string').describe('Name of the sub-account company'),
          createdAt: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Timestamp when the sub-account was created'),
          groups: type(
            type({
              'id?': type('string').describe('Group identifier'),
              'name?': type('string').describe('Name of the group'),
            }),
          )
            .array()
            .describe('Group details'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('id of the sub-account'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postCorporateSubAccountHandler = defineHandler({
  json: {
    '~standard': type({
      companyName: type('string').describe('Set the name of the sub-account company'),
      email: type('string').describe('Email address for the organization'),
      'groupIds?': type('string[]').describe('Set the group(s) for the sub-account'),
      'language?': type("'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'").describe(
        'Set the language of the sub-account',
      ),
      'timezone?': type('string').describe('Set the timezone of the sub-account'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the sub-account created'),
    })['~standard'],
  },
})

export const postCorporateSubAccountIpAssociateHandler = defineHandler({
  json: {
    '~standard': type({
      ids: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Pass the list of sub-account Ids to be associated with the IP\naddress'),
      ip: type('string').describe('IP address'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putCorporateSubAccountIpDissociateHandler = defineHandler({
  json: {
    '~standard': type({
      ids: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
      ip: type('string').describe('IP address'),
    })['~standard'],
  },
})

export const postCorporateSubAccountKeyHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the sub-account organization'),
      name: type('string').describe('Name of the API key'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      key: type('string').describe('API key'),
      status: type('string').describe('Status of the API operation.'),
    })['~standard'],
  },
})

export const postCorporateSubAccountSsoTokenHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': type('string').describe('User email of sub-account organization'),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the sub-account organization'),
      'target?': type(
        "'automation' | 'email_campaign' | 'contacts' | 'landing_pages' | 'email_transactional' | 'senders' | 'sms_campaign' | 'sms_transactional'",
      ).describe(
        '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
      ),
      'url?': type('string').describe(
        'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
      ),
    })['~standard'],
  },
  response: { '~standard': GetSsoTokenSchema['~standard'] },
})

export const getCorporateSubAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'companyName?': type('string').describe('Sub-account company name'),
      'email?': type('string').describe('Email id of the sub-account organization'),
      'groups?': type(
        type({
          'id?': type('string').describe('Group id'),
          'name?': type('string').describe('Name of the group'),
        }),
      )
        .array()
        .describe('List of groups associated with the sub-account'),
      'name?': type('string').describe('Name of the sub-account user'),
      'planInfo?': type({
        'credits?': type({
          'emails?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of email messaging limits provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available email messaging limits for use'),
          }).describe('Email credits remaining on the sub-account'),
          'externalFeeds?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of externalFeeds messaging limits\nprovided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available externalFeeds messaging limits for use'),
          }).describe('externalFeeds credits remaining on the sub-account'),
          'sms?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of SMS messaging limits provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available SMS messaging limits for use'),
          }).describe('SMS credits remaining on the sub-account'),
          'whatsapp?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of whatsapp messaging limits provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available whatsapp messaging limits for use'),
          }).describe('Whatsapp credits remaining on the sub-account'),
          'wpSubscribers?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of Push sending limits provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available Push sending limits for use'),
          }).describe('Push credits remaining on the sub-account'),
        }).describe('Credits quota and remaining credits on the sub-account'),
        'features?': type({
          'inbox?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of inbox provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available inboxes for use'),
          }).describe('Inbox details / Not applicable on ENTv2'),
          'landingPage?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of landing pages provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available landing pages for use'),
          }).describe('Landing page details / Not applicable on ENTv2'),
          'salesUsers?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of sales users provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available sales users for use'),
          }).describe('Sales and service users to use phone, sales and\nconversations'),
          'users?': type({
            'quantity?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Quantity of marketing users provided'),
            'remaining?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Available marketing users for use'),
          }).describe('Marketing users to manage the marketing channels'),
        }).describe('Features available on the sub-account'),
        'planType?': type('string').describe('type of the plan'),
      }).describe('Sub-account plan details'),
    })['~standard'],
  },
})

export const deleteCorporateSubAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const putCorporateSubAccountIdApplicationsToggleHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'analytics?': type('boolean').describe(
        "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
      ),
      'automation?': type('boolean').describe(
        'Set this field to enable or disable Automation on the\nsub-account',
      ),
      'conversations?': type('boolean').describe(
        'Set this field to enable or disable Conversations on the\nsub-account',
      ),
      'crm?': type('boolean').describe(
        'Set this field to enable or disable Sales CRM on the sub-account',
      ),
      'email-campaigns?': type('boolean').describe(
        'Set this field to enable or disable Email Campaigns on the\nsub-account',
      ),
      'facebook-ads?': type('boolean').describe(
        'Set this field to enable or disable Facebook ads on the\nsub-account',
      ),
      'inbox?': type('boolean').describe(
        'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
      ),
      'landing-pages?': type('boolean').describe(
        'Set this field to enable or disable Landing pages on the\nsub-account',
      ),
      'meetings?': type('boolean').describe(
        'Set this field to enable or disable Meetings on the sub-account',
      ),
      'sms-campaigns?': type('boolean').describe(
        'Set this field to enable or disable SMS Marketing on the\nsub-account',
      ),
      'transactional-emails?': type('boolean').describe(
        'Set this field to enable or disable Transactional Email on the\nsub-account',
      ),
      'transactional-sms?': type('boolean').describe(
        'Set this field to enable or disable Transactional SMS on the\nsub-account',
      ),
      'web-push?': type('boolean').describe(
        'Set this field to enable or disable Web Push on the sub-account',
      ),
      'whatsapp?': type('boolean').describe(
        'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
      ),
    }).describe('List of enable/disable applications on the sub-account')['~standard'],
  },
})

export const putCorporateSubAccountIdPlanHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'credits?': type({
        'email?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
          ),
        'externalFeeds?': type('number').describe(
          'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
        ),
        'sms?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
        'whatsapp?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
          ),
        'wpSubscribers?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
          ),
      }).describe('Credit details to update'),
      'features?': type({
        'inbox?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of inboxes / Not required on ENTv2'),
        'landingPage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of landing pages'),
        'salesUsers?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of sales and service users | only available in ENT-V2'),
        'users?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of multi-users'),
      }).describe('Features details to update'),
    }).describe('Details of the plan to be changed')['~standard'],
  },
})

export const putCorporateSubAccountsPlanHandler = defineHandler({
  json: {
    '~standard': type({
      'credits?': type({
        'email?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
          ),
        'externalFeeds?': type('number').describe(
          'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
        ),
        'sms?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
        'whatsapp?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
          ),
        'wpSubscribers?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
          ),
      }).describe('Credit details to update'),
      'features?': type({
        'landingPage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of landing pages'),
        'salesUsers?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of sales and service users | only available in ENT-V2'),
        'users?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of multi-users'),
      }).describe('Features details to update'),
      'subAccountIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of sub-account ids'),
    }).describe('Details of the plan to be changed')['~standard'],
  },
})

export const postCorporateUserInvitationSendHandler = defineHandler({
  json: {
    '~standard': type({
      all_features_access: type('true | false').describe('All access to the features'),
      email: type('string.email').describe('Email address for the organization'),
      'groupIds?': type(type('string').describe('Group Id')).array().describe('Ids of Group'),
      privileges: type(
        type({
          'feature?': type(
            "'my_plan' | 'api' | 'user_management' | 'app_management' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'analytics' | 'security'",
          ).describe('Feature name'),
          'permissions?': type(
            "'all' | 'none' | 'create' | 'edit_delete' | 'download_data' | 'create_alerts'",
          )
            .array()
            .describe('Permissions for a given feature'),
        }).describe('Privileges given to the user'),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'id?': 'string' })['~standard'] },
})

export const putCorporateUserInvitationActionEmailHandler = defineHandler({
  param: { '~standard': type({ action: "'resend' | 'cancel'", email: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'message?': type('string').describe('Action success message') })[
      '~standard'
    ],
  },
})

export const deleteCorporateUserRevokeEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
})

export const getCorporateUserEmailPermissionsHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  response: {
    '~standard': type({
      email: type('string').describe('Email address of the user.'),
      feature_access: type({
        'analytics?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on analytics'),
        'api_keys?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on api keys'),
        'apps_management?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on apps management'),
        'create_sub_organizations?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on create sub-accounts'),
        'manage_sub_organizations?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on manage sub-accounts'),
        'my_plan?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on my plan'),
        'sub_organization_groups?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on groups'),
        'user_management?': type(type('string').describe('Permission details'))
          .array()
          .describe('Permission on user management'),
      }).describe('Granular feature permissions given to the user.'),
      groups: type(
        type({
          'id?': type('string').describe('group identifier'),
          'name?': type('string').describe('Group name'),
        }).describe('Groups details'),
      ).array(),
      status: type('string').describe('Status of the invited user.'),
    }).describe('Check admin user permissions')['~standard'],
  },
})

export const putCorporateUserEmailPermissionsHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  json: {
    '~standard': type({
      all_features_access: type('true | false').describe('All access to the features'),
      privileges: type(
        type({
          'feature?': type(
            "'user_management' | 'api' | 'my_plan' | 'apps_management' | 'analytics' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'security'",
          ).describe('feature name'),
          'permissions?': type(
            "'all' | 'none' | 'create' | 'edit_delete' | 'create_alerts' | 'download_data' | 'my_looks' | 'explore_create'",
          )
            .array()
            .describe('Permission for the feature'),
        }).describe('Permission on features'),
      ).array(),
    })['~standard'],
  },
})

export const getOrganizationActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'email?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'logs?': type(
        type({
          action: type('string').describe('Type of activity in the account.'),
          date: type('string').describe('Time of the activity.'),
          user_agent: type('string').describe(
            'Browser details of the user who performed the activity.',
          ),
          user_email: type('string').describe(
            'Email address of the user who performed activity in the\naccount.',
          ),
          user_ip: type('string').describe(
            'IP address of the user who performed activity in the\naccount.',
          ),
        }),
      )
        .array()
        .describe('Get user activity logs'),
    })['~standard'],
  },
})

export const getOrganizationInvitedUsersHandler = defineHandler({
  response: {
    '~standard': type({
      'users?': type(
        type({
          email: type('string').describe('Email address of the user.'),
          feature_access: type({
            'conversations?': type('string').describe('Conversations features accessiblity.'),
            'crm?': type('string').describe('CRM features accessiblity.'),
            'marketing?': type('string').describe('Marketing features accessiblity.'),
          }).describe('Feature accessiblity given to the user.'),
          is_owner: type('string').describe(
            'Flag for indicating is user owner of the organization.',
          ),
          status: type('string').describe('Status of the invited user.'),
        }),
      )
        .array()
        .describe('Get invited users list'),
    })['~standard'],
  },
})

export const getOrganizationRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'search?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe('Total number of roles.'),
      current_page: 'number.integer',
      total_pages: 'number.integer',
      roles: type(
        type({
          id: 'string',
          name: 'string',
          users_count: type('number.integer').describe('Number of users assigned to the role.'),
          'vertical_access?': type({ '[string]': 'string' }).describe(
            'Access level per product area (for example `marketing`, `crm`, `conversation`).',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postOrganizationRolesHandler = defineHandler({
  json: { '~standard': CustomRoleRequestSchema['~standard'] },
  response: {
    '~standard': type({ id: type('string').describe('ID of the created role.') })['~standard'],
  },
})

export const getOrganizationRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ roleId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      name: 'string',
      users_count: 'number.integer',
      privileges: type(type({ feature: 'string', permissions: 'string[]' })).array(),
    })['~standard'],
  },
})

export const putOrganizationRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ roleId: 'string' })['~standard'] },
  json: { '~standard': CustomRoleRequestSchema['~standard'] },
})

export const deleteOrganizationRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ roleId: 'string' })['~standard'] },
})

export const putOrganizationUserInvitationRevokeEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'credit_notes?': type('string[]').describe('Credit note'),
      status: type('string').describe('Status of the API operation.'),
    })['~standard'],
  },
})

export const postOrganizationUserInvitationSendHandler = defineHandler({
  json: { '~standard': InviteuserSchema['~standard'] },
  response: {
    '~standard': type({
      'invoice_id?': type('string').describe('Invoice id'),
      status: type('string').describe('Status of the API operation.'),
    })['~standard'],
  },
})

export const putOrganizationUserInvitationActionEmailHandler = defineHandler({
  param: { '~standard': type({ action: "'resend' | 'cancel'", email: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'credit_notes?': type('string[]').describe('Credit note'),
      status: type('string').describe('Status of the API operation.'),
    })['~standard'],
  },
})

export const postOrganizationUserUpdatePermissionsHandler = defineHandler({
  json: { '~standard': InviteuserSchema['~standard'] },
  response: {
    '~standard': type({
      'credit_notes?': type('string[]').describe('Credit note'),
      'invoice_id?': type('string').describe('Invoice id'),
      status: type('string').describe('Status of the API operation.'),
    })['~standard'],
  },
})

export const getOrganizationUserEmailPermissionsHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  response: {
    '~standard': type({
      email: type('string').describe('Email address of the user.'),
      privileges: type(type({ feature: 'string', permissions: 'string[]' }))
        .array()
        .describe('Granular feature permissions given to the user.'),
      status: type('string').describe('Status of the invited user.'),
    }).describe('Check user permission')['~standard'],
  },
})

export const getProcessesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Total number of processes available on your account'),
      processes: type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier of the process'),
          name: type(
            "'IMPORTUSER' | 'SEARCH_EXPORT_USERS' | 'TRANS-CALC' | 'TRANS-GLOBAL-CALC' | 'CAMPAIGN_PROCESSING' | 'LIST_EXPORT' | 'CONTACT_EXPORT'",
          ).describe('Name/type of the process'),
          status: type("'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'").describe(
            'Current status of the process',
          ),
          'info?': type({
            'import?': type({
              'invalid_emails?': type('string | null').describe(
                'URL to CSV file containing invalid email addresses, or null if none',
              ),
              'duplicate_contact_id?': type('string | null').describe(
                'URL to CSV file containing duplicate contact IDs, or null if none',
              ),
              'duplicate_ext_id?': type('string | null').describe(
                'URL to CSV file containing duplicate external IDs, or null if none',
              ),
              'duplicate_email_id?': type('string | null').describe(
                'URL to CSV file containing duplicate email IDs, or null if none',
              ),
              'duplicate_phone_id?': type('string | null').describe(
                'URL to CSV file containing duplicate phone numbers, or null if none',
              ),
              'duplicate_whatsapp_id?': type('string | null').describe(
                'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
              ),
              'duplicate_landline_number_id?': type('string | null').describe(
                'URL to CSV file containing duplicate landline numbers, or null if none',
              ),
            }).describe('Import process details with URLs to CSV reports'),
          }).describe(
            'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
          ),
          'export_url?': type('string.url').describe(
            'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
          ),
        }),
      )
        .array()
        .describe('List of background processes on your account'),
    })['~standard'],
  },
})

export const getProcessesProcessIdHandler = defineHandler({
  param: {
    '~standard': type({
      processId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the process'),
      name: type(
        "'IMPORTUSER' | 'SEARCH_EXPORT_USERS' | 'TRANS-CALC' | 'TRANS-GLOBAL-CALC' | 'CAMPAIGN_PROCESSING' | 'LIST_EXPORT' | 'CONTACT_EXPORT'",
      ).describe('Name/type of the process'),
      status: type("'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'").describe(
        'Current status of the process',
      ),
      'info?': type({
        'import?': type({
          'invalid_emails?': type('string | null').describe(
            'URL to CSV file containing invalid email addresses, or null if none',
          ),
          'duplicate_contact_id?': type('string | null').describe(
            'URL to CSV file containing duplicate contact IDs, or null if none',
          ),
          'duplicate_ext_id?': type('string | null').describe(
            'URL to CSV file containing duplicate external IDs, or null if none',
          ),
          'duplicate_email_id?': type('string | null').describe(
            'URL to CSV file containing duplicate email IDs, or null if none',
          ),
          'duplicate_phone_id?': type('string | null').describe(
            'URL to CSV file containing duplicate phone numbers, or null if none',
          ),
          'duplicate_whatsapp_id?': type('string | null').describe(
            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
          ),
          'duplicate_landline_number_id?': type('string | null').describe(
            'URL to CSV file containing duplicate landline numbers, or null if none',
          ),
        }).describe('Import process details with URLs to CSV reports'),
      }).describe(
        'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
      ),
      'export_url?': type('string.url').describe(
        'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
      ),
    })['~standard'],
  },
})

export const getSendersHandler = defineHandler({
  query: { '~standard': type({ 'ip?': 'string', 'domain?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'senders?': type(
        type({
          active: type('boolean').describe('Status of sender (true=activated, false=deactivated)'),
          email: type('string.email').describe('From Email associated to the sender'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the sender'),
          ips: type(
            type({
              domain: type('string').describe('Domain of the IP'),
              ip: type('string').describe('Dedicated IP available in your account'),
              weight: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Weight of the IP for this sender'),
            }),
          )
            .array()
            .describe(
              'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
            ),
          name: type('string').describe('From Name associated to the sender'),
        }),
      )
        .array()
        .describe('List of the senders available in your account'),
    })['~standard'],
  },
})

export const postSendersHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string.email').describe(
        'From email to use for the sender. A verification email will be\nsent to this address.',
      ),
      'ips?': type(
        type({
          domain: type('string').describe('Domain of the IP'),
          ip: type('string').describe('Dedicated IP available in your account'),
          'weight?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
            ),
        }),
      )
        .array()
        .describe(
          '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
        ),
      name: type('string').describe('From Name to use for the sender'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'dkimError?': type('boolean').describe(
        'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
      ),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the Sender created'),
      'spfError?': type('boolean').describe(
        'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
      ),
    })['~standard'],
  },
})

export const getSendersDomainsHandler = defineHandler({
  response: {
    '~standard': type({
      domains: type(
        type({
          id: type('string').describe('Unique identifier of the domain'),
          domain_name: type('string').describe('Domain name'),
          authenticated: type('boolean').describe(
            'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
          ),
          verified: type('boolean').describe(
            'Status of domain verification (true=verified, false=non\nverified)',
          ),
          'ip?': type('string | null').describe(
            'Dedicated IP associated with domain (null if none)',
          ),
          provider: type('string').describe('DNS provider for the domain'),
          creator: type({
            id: type('string').describe("Creator's user ID"),
            email: type('string').describe("Creator's email address"),
            creationDate: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Domain creation date'),
          }).describe('Information about who created the domain'),
        }),
      )
        .array()
        .describe('List of the domains available in your account'),
      count: type('number.integer').describe('Total number of domains'),
      current_page: type('number.integer').describe('Current page number'),
      total_pages: type('number.integer').describe('Total number of pages'),
    })['~standard'],
  },
})

export const postSendersDomainsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('Domain name to be added'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the Domain created'),
      domain_name: type('string').describe('Domain name'),
      'domain_provider?': type('string').describe('Detected domain provider'),
      message: type('string').describe('Success message with next steps'),
      'dns_records?': type({
        brevo_code: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('Brevo verification code record'),
        dkim_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DKIM authentication record'),
        dmarc_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DMARC policy record'),
      }).describe('DNS records required for domain authentication'),
    })['~standard'],
  },
})

export const getSendersDomainsDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  response: {
    '~standard': type({
      domain: type('string').describe('Domain name'),
      verified: type('boolean').describe(
        'Status of domain verification (true=verified, false=non\nverified)',
      ),
      authenticated: type('boolean').describe(
        'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
      ),
      dns_records: type({
        brevo_code: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('Brevo verification code record'),
        dkim_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DKIM authentication record'),
        dmarc_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DMARC policy record'),
      }).describe('DNS records configuration and status'),
    })['~standard'],
  },
})

export const deleteSendersDomainsDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
})

export const putSendersDomainsDomainNameAuthenticateHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  response: {
    '~standard': type({
      domain_name: type('string').describe('Domain name that was authenticated'),
      message: type('string').describe('Success message confirming authentication'),
    })['~standard'],
  },
})

export const getSendersIpsHandler = defineHandler({
  response: {
    '~standard': type({
      ips: type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the dedicated IP'),
          active: type('boolean').describe('Status of the IP (true=active, false=inactive)'),
          domain: type('string').describe('Domain associated to the IP'),
          ip: type('string').describe('Dedicated IP address'),
        }),
      )
        .array()
        .describe(
          'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
        ),
    })['~standard'],
  },
})

export const putSendersSenderIdHandler = defineHandler({
  param: {
    '~standard': type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'email?': type('string.email').describe('From Email to update the sender'),
      'ips?': type(
        type({
          domain: type('string').describe('Domain of the IP'),
          ip: type('string').describe('Dedicated IP available in your account'),
          'weight?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
            ),
        }),
      )
        .array()
        .describe(
          '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
        ),
      'name?': type('string').describe('From Name to update the sender'),
    })['~standard'],
  },
})

export const deleteSendersSenderIdHandler = defineHandler({
  param: {
    '~standard': type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getSendersSenderIdIpsHandler = defineHandler({
  param: {
    '~standard': type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ips: type(
        type({
          domain: type('string').describe('Domain associated to the IP'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the dedicated IP'),
          ip: type('string').describe('Dedicated IP address'),
          weight: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Weight of the IP for this sender'),
        }),
      )
        .array()
        .describe(
          'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
        ),
    })['~standard'],
  },
})

export const putSendersSenderIdValidateHandler = defineHandler({
  param: {
    '~standard': type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      otp: type('number.integer >= 100000 & number.integer <= 999999').describe(
        '6 digit OTP received on email',
      ),
    })['~standard'],
  },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': "'marketing' | 'transactional' | 'inbound'",
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': type({ webhooks: type(GetWebhookSchema).array() })['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: {
    '~standard': type({
      'auth?': type({
        'token?': type('string').describe('Webhook authentication token'),
        'type?': type('string').describe('Type of authentication'),
      }).describe('Add authentication on webhook url'),
      'batched?': type('boolean').describe('To send batched webhooks'),
      'channel?': type("'email' | 'sms'").describe('Channel of the webhook'),
      'description?': type('string').describe('Description of the webhook'),
      'domain?': type('string').describe(
        'Inbound domain of webhook, required in case of event type\n`inbound`',
      ),
      'events?': type(
        type.enumerated(
          'sent',
          'hardBounce',
          'softBounce',
          'blocked',
          'spam',
          'delivered',
          'request',
          'click',
          'invalid',
          'deferred',
          'opened',
          'uniqueOpened',
          'unsubscribed',
          'listAddition',
          'contactUpdated',
          'contactDeleted',
          'inboundEmailProcessed',
          'reply',
        ),
      )
        .array()
        .describe(
          'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
        ),
      'headers?': type(
        type({
          'key?': type('string').describe('Header key name'),
          'value?': type('string').describe('Header value'),
        }),
      )
        .array()
        .describe('Custom headers to be send with webhooks'),
      'type?': type("'transactional' | 'marketing' | 'inbound'").describe('Type of the webhook'),
      url: type('string.url').describe('URL of the webhook'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const postWebhooksExportHandler = defineHandler({
  json: {
    '~standard': type({
      'days?': type('number.integer').describe(
        "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
      ),
      'email?': type('string').describe('Filter the history for a specific email'),
      'endDate?': type('string').describe(
        'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
      ),
      event: type
        .enumerated(
          'invalid_parameter',
          'missing_parameter',
          'hardBounce',
          'softBounce',
          'delivered',
          'spam',
          'request',
          'opened',
          'click',
          'invalid',
          'deferred',
          'blocked',
          'unsubscribed',
          'error',
          'uniqueOpened',
          'loadedByProxy',
          'allEvents',
        )
        .describe('Filter the history for a specific event type'),
      'messageId?': type('string').describe(
        'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
      ),
      notifyURL: type('string').describe('Webhook URL to receive CSV file link'),
      'sort?': type('string').describe('Sorting order of records (asc or desc)'),
      'startDate?': type('string').describe(
        'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
      ),
      type: type("'transactional' | 'marketing'").describe(
        'Filter the history based on webhook type',
      ),
      'webhookId?': type('number.integer').describe('Filter the history for a specific webhook id'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    })['~standard'],
  },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetWebhookSchema['~standard'] },
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'auth?': type({
        'token?': type('string').describe('Webhook authentication token'),
        'type?': type('string').describe('Type of authentication'),
      }).describe('Add authentication on webhook url'),
      'batched?': type('boolean').describe('To send batched webhooks'),
      'description?': type('string').describe('Description of the webhook'),
      'domain?': type('string').describe(
        'Inbound domain of webhook, used in case of event type `inbound`',
      ),
      'events?': type(
        type.enumerated(
          'sent',
          'hardBounce',
          'softBounce',
          'blocked',
          'spam',
          'delivered',
          'request',
          'click',
          'invalid',
          'deferred',
          'opened',
          'uniqueOpened',
          'unsubscribed',
          'listAddition',
          'contactUpdated',
          'contactDeleted',
          'inboundEmailProcessed',
          'reply',
        ),
      )
        .array()
        .describe(
          '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
        ),
      'headers?': type(
        type({
          'key?': type('string').describe('Header key name'),
          'value?': type('string').describe('Header value'),
        }),
      )
        .array()
        .describe('Custom headers to be send with webhooks'),
      'url?': type('string.url').describe('URL of the webhook'),
    })['~standard'],
  },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getFeedsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort?': "'asc' | 'desc'",
      'authType?': "'basic' | 'token' | 'noAuth'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe('Total number of feeds'),
      feeds: type(
        type({
          id: type('string.uuid.v4').describe('Unique identifier of the feed'),
          name: type('string').describe('Name of the feed'),
          url: type('string.url').describe('URL of the external data source'),
          authType: type("'basic' | 'token' | 'noAuth'").describe(
            'Authentication type for accessing the feed',
          ),
          'username?': type('string').describe(
            "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
          ),
          'password?': type('string').describe(
            "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
          ),
          'token?': type('string').describe(
            "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
          ),
          maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
            'Maximum number of retry attempts for failed requests',
          ),
          cache: type('boolean').describe('Whether to cache the feed response'),
          'headers?': type(
            type(
              type({
                name: type('string').describe('Header name'),
                value: type('string').describe('Header value'),
              }),
            ).array(),
          )
            .or('null')
            .describe('Custom HTTP headers for the feed request'),
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Feed creation timestamp'),
          modifiedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Feed last modification timestamp'),
        }),
      )
        .array()
        .describe('List of external feeds'),
    })['~standard'],
  },
})

export const postFeedsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Name of the feed'),
      url: type('string.url').describe('URL of the external data source'),
      'authType?': type("'basic' | 'token' | 'noAuth'").describe(
        'Authentication type for accessing the feed',
      ),
      'username?': type('string').describe(
        "Username for basic authentication (required if authType is 'basic')",
      ),
      'password?': type('string').describe(
        "Password for basic authentication (required if authType is 'basic')",
      ),
      'token?': type('string').describe(
        "Token for token-based authentication (required if authType is 'token')",
      ),
      'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
        'Maximum number of retry attempts for failed requests',
      ),
      'cache?': type('boolean').describe('Whether to cache the feed response'),
      'headers?': type(
        type({
          name: type('string').describe('Header name'),
          value: type('string').describe('Header value'),
        }),
      )
        .array()
        .describe('Custom HTTP headers for the feed request'),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string.uuid.v4').describe('UUID of the created feed') })[
      '~standard'
    ],
  },
})

export const getFeedsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string.uuid.v4' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string.uuid.v4').describe('Unique identifier of the feed'),
      name: type('string').describe('Name of the feed'),
      url: type('string.url').describe('URL of the external data source'),
      authType: type("'basic' | 'token' | 'noAuth'").describe(
        'Authentication type for accessing the feed',
      ),
      'username?': type('string | null').describe(
        "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
      ),
      'password?': type('string | null').describe(
        "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
      ),
      'token?': type('string | null').describe(
        "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
      ),
      'headers?': type(
        type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        ).array(),
      )
        .or('null')
        .describe('Custom HTTP headers for the feed request'),
      maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
        'Maximum number of retry attempts for failed requests',
      ),
      cache: type('boolean').describe('Whether to cache the feed response'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Feed creation timestamp'),
      modifiedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Feed last modification timestamp'),
    })['~standard'],
  },
})

export const putFeedsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string.uuid.v4' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Name of the feed'),
      'url?': type('string.url').describe('URL of the external data source'),
      'authType?': type("'basic' | 'token' | 'noAuth'").describe(
        'Authentication type for accessing the feed',
      ),
      'username?': type('string').describe('Username for basic authentication'),
      'password?': type('string').describe('Password for basic authentication'),
      'token?': type('string').describe('Token for token-based authentication'),
      'headers?': type(
        type({
          name: type('string').describe('Header name'),
          value: type('string').describe('Header value'),
        }),
      )
        .array()
        .describe('Custom HTTP headers for the feed request'),
      'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
        'Maximum number of retry attempts for failed requests',
      ),
      'cache?': type('boolean').describe('Whether to cache the feed response'),
    })['~standard'],
  },
})

export const deleteFeedsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string.uuid.v4' })['~standard'] },
})

export const postObjectsObjectTypeBatchUpsertHandler = defineHandler({
  param: { '~standard': type({ object_type: 'string' })['~standard'] },
  json: {
    '~standard': type({
      records: type(
        type(
          type({
            'associations?': type(
              type(
                type({
                  object_type: type('string').describe('Type of the associated object'),
                  'action?': type("'link' | 'unlink'").describe(
                    'Action to perform on the association. - `link`: Create association between records (default if not provided) - `unlink`: Remove association between records. Idempotent — unlinking a non-existing association is a no-op success.\n',
                  ),
                  records: type(
                    type(
                      type({
                        'identifiers?': type({
                          'ext_id?': type('string').describe(
                            'External ID of the associated record in your system.',
                          ),
                          'id?': type('number.integer').describe(
                            'Internal ID of the associated object record generated by Brevo.',
                          ),
                        }).describe(
                          'Identifiers for the associated object record. Provide either `ext_id` or `id`.',
                        ),
                      }),
                    ).array(),
                  ).and(type('1 <= unknown[] <= 100')),
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 10'))
              .describe(
                'List of associations for the object record. Maximum 20 total entries allowed, with a maximum of 10 link actions and 10 unlink actions. Each entry specifies an object_type and an action (link or unlink). Unlink is idempotent — removing a non-existing association does not return an error. Both associated records must already exist before creating a link.\n',
              ),
            'attributes?': type({}).describe(
              'Key-value pairs of attribute data for the object record. Each key must be the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be accepted — unknown keys are silently ignored. Minimum 1 attribute is required.\n\nFor `category` or `multiple_category` attributes, set the value to the option **key** (not the option label or option ID). You can find available option keys in the `options` array returned by the GET attributes endpoint, or in the frontend under each attribute\'s settings.\n\nFor example, use the option key "hybrid" not the label "Hybrid" — using the label will be silently ignored.\n\nFor `multiple_choice` type, pass an **array of option keys** (not display labels). For example, if options have keys `"sunroof"` and `"leather_seats"`, pass `["sunroof", "leather_seats"]`.\n',
            ),
            'identifiers?': type({
              'ext_id?': type('string').describe(
                'ext_id is ID of record in the external system that client wants to store in the object system.',
              ),
              'id?': type('number.integer').describe(
                'Internal ID of the object record generated by Brevo',
              ),
            }).describe(
              "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID — can only be used for **updating** existing records, not for creation.\nNOTE:\n- This is an optional field. If no identifier is provided, Brevo auto-generates an internal ID that you can use for future operations.\n- If both `ext_id` and `id` are provided, `id` takes precedence and the operation is treated as an update. It is recommended to provide only one identifier per record.\n",
            ),
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 1000'))
        .describe(
          'List of object records to be upsert. Each record can have attributes, identifiers, and associations.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': 'string',
      'processId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Unique Id for the batch process used to track the status of the batch. **How to use this processId:**   Refer to the [Get process status API](https://developers.brevo.com/reference/get-process) to check the execution status of this batch using the returned `processId`.',
        ),
    })['~standard'],
  },
})

export const getObjectsObjectTypeRecordsHandler = defineHandler({
  param: { '~standard': type({ object_type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      limit: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      page_num: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'sort?': "'asc' | 'desc'",
      'association?': "'true' | 'false'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Total number of object records for an object type.'),
      'records?': type(
        type({
          'associations?': type(
            type(
              type({
                'object_type?': type('string').describe('Type of the associated object'),
                'records?': type(
                  type(
                    type({
                      'identifiers?': type({
                        'id?': type('number.integer').describe(
                          'Internal ID of the object record generated by Brevo',
                        ),
                      }).describe('Identifiers attached with the associated object record.'),
                    }),
                  ).or(
                    type({
                      'identifiers?': type({
                        'id?': type('number.integer').describe(
                          'Internal ID of the object record generated by Brevo',
                        ),
                      }).describe('Identifiers attached with the associated object record.'),
                    }),
                  ),
                ).array(),
              }),
            ).or(
              type({
                'object_type?': type('string').describe('Type of the associated object'),
                'records?': type(
                  type(
                    type({
                      'identifiers?': type({
                        'id?': type('number.integer').describe(
                          'Internal ID of the insurance object record generated by Brevo',
                        ),
                      }).describe(
                        'Identifiers attached with the associated object record. Only includes the internal ID.',
                      ),
                    }),
                  ).or(
                    type({
                      'identifiers?': type({
                        'id?': type('number.integer').describe(
                          'Internal ID of the insurance object record generated by Brevo',
                        ),
                      }).describe(
                        'Identifiers attached with the associated object record. Only includes the internal ID.',
                      ),
                    }),
                  ),
                ).array(),
              }),
            ),
          )
            .array()
            .describe(
              'List of associations for the object record. If association query param is true it will return 5 associated records per association.',
            ),
          'attributes?': type({}).describe(
            'Key-value pairs of attribute data for the object record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be present.\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\n',
          ),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the object record was created'),
          'identifiers?': type({
            'ext_id?': type('string').describe('External ID of the record in your system.'),
            'id?': type('number.integer').describe(
              'Internal ID of the object record generated by Brevo.',
            ),
          }).describe(
            "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID.\n",
          ),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the object record was last updated'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postObjectsObjectTypeBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ object_type: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'identifiers?': type(
        type({
          ids: type('number.integer[]')
            .and(type('unknown[] <= 1000'))
            .describe('List of object record IDs'),
        }),
      )
        .or(
          type({
            ext_ids: type('string[]')
              .and(type('unknown[] <= 1000'))
              .describe('List of external record identifiers'),
          }),
        )
        .describe('Either `ids` or `ext_ids` must be provided, but not both in the same request.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'processId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Identifier for batch process tracking'),
      'message?': 'string',
    })['~standard'],
  },
})

export const getObjectsObjectTypeAssociatedRecordsHandler = defineHandler({
  param: { '~standard': type({ object_type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'ext_id?': 'string',
      'email?': 'string',
      'sms?': 'string',
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 5')),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'has_more?': type('boolean').describe(
        '`true` when at least one more associated record exists after this page.',
      ),
      'items?': type(
        type({
          'object?': type({
            'attributes?': type({}).describe(
              'Key-value pairs of attribute data for the associated record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type").\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\nFor contacts, attribute keys are returned in lowercase, for example `email`, `first_name`, `last_name`, `sms` and `ext_id`.\n',
            ),
            'created_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Timestamp when the associated record was created. Not returned for contacts.',
            ),
            'ext_id?': type('string').describe(
              'External ID of the associated record in your system. Not returned for contacts, whose external ID is available as `attributes.ext_id`.',
            ),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Internal ID of the associated record generated by Brevo.'),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Timestamp when the associated record was last updated. Not returned for contacts.',
            ),
          }).describe(
            'The associated record. `ext_id`, `attributes`, `created_at` and `updated_at` are omitted when they are not available for the record.',
          ),
          'type?': type('string').describe('Object type of the associated record.'),
        }),
      )
        .array()
        .describe(
          'Associated records for this page, up to 20 per page. Fewer when the last page is reached, empty when the source record has no matching associations.',
        ),
      'offset?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The offset that was requested.'),
    })['~standard'],
  },
})

export const getContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'modifiedSince?': 'string',
      'createdSince?': 'string',
      'sort?': "'asc' | 'desc'",
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('unknown[] <= 20')),
      ),
      'segmentId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'listIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetContactsSchema['~standard'] },
})

export const postContactsHandler = defineHandler({
  json: {
    '~standard': type({
      'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
        'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
      ),
      'email?': type('string.email').describe(
        'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
      ),
      'emailBlacklisted?': type('boolean').describe(
        'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
      ),
      'ext_id?': type('string').describe('Pass your own Id to create a contact.'),
      'listIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list to add the contact to'),
      )
        .array()
        .describe('Ids of the lists to add the contact to'),
      'smsBlacklisted?': type('boolean').describe(
        'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
      ),
      'smtpBlacklistSender?': type('string.email[]').describe(
        'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
      ),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing contact in the same request (updateEnabled = true)',
      ),
      'forceMerge?': type('boolean').describe(
        'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
      ),
      'getId?': type('boolean').describe(
        'When true, the response returns the `id` of the surviving contact after merge.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the contact when a new contact is created'),
    })['~standard'],
  },
})

export const getContactsAttributesHandler = defineHandler({
  response: {
    '~standard': type({
      attributes: type(
        type({
          'calculatedValue?': type('string').describe('Calculated value formula'),
          category: type(
            "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
          ).describe('Category of the attribute'),
          'enumeration?': type(
            type({
              label: type('string').describe('Label of the "category" type attribute'),
              value: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                ),
              valueStr: type('string').describe(
                'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
              ),
            }),
          )
            .array()
            .describe('Parameter only available for "category" type attributes.'),
          'multiCategoryOptions?': type(
            type('string').describe('Options of the "multiple-choice" type attribute'),
          )
            .array()
            .describe('Parameter only available for "multiple-choice" type attributes.'),
          name: type('string').describe('Name of the attribute'),
          'type?': type(
            "'text' | 'date' | 'float' | 'id' | 'boolean' | 'multiple-choice' | 'user'",
          ).describe('Type of the attribute'),
        }),
      )
        .array()
        .describe('Listing of available contact attributes in your account'),
    })['~standard'],
  },
})

export const putContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: {
    '~standard': type({
      attributeCategory: "'category' | 'calculated' | 'global' | 'normal'",
      attributeName: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'enumeration?': type(
        type({
          label: type('string').describe('Label of the value'),
          value: type('number.integer').describe('Id of the value'),
        }),
      )
        .array()
        .describe(
          'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        ),
      'multiCategoryOptions?': type('string[]').describe(
        'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
      ),
      'value?': type('string').describe(
        "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      ),
    })['~standard'],
  },
})

export const postContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: {
    '~standard': type({
      attributeCategory: "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
      attributeName: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'enumeration?': type(
        type({
          label: type('string').describe('Label of the value'),
          value: type('number.integer').describe('Id of the value'),
        }),
      )
        .array()
        .describe(
          'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        ),
      'isRecurring?': type('boolean').describe(
        "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      ),
      'multiCategoryOptions?': type('string[]').describe(
        'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
      ),
      'type?': type(
        "'text' | 'date' | 'float' | 'boolean' | 'id' | 'category' | 'multiple-choice' | 'user'",
      ).describe(
        "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
      ),
      'value?': type('string').describe(
        "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      ),
    })['~standard'],
  },
})

export const deleteContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: {
    '~standard': type({
      attributeCategory: "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
      attributeName: 'string',
    })['~standard'],
  },
})

export const deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionHandler =
  defineHandler({
    param: {
      '~standard': type({
        attributeType: "'multiple-choice'",
        multipleChoiceAttribute: 'string',
        multipleChoiceAttributeOption: 'string',
      })['~standard'],
    },
  })

export const postContactsBatchHandler = defineHandler({
  json: {
    '~standard': type({
      'contacts?': type(
        type({
          'attributes?': type({ '[string]': 'unknown' }).describe(
            'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
          ),
          'email?': type('string.email').describe(
            'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
          ),
          'emailBlacklisted?': type('boolean').describe(
            'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
          ),
          'ext_id?': type('string').describe('Pass your own Id to update ext_id of a contact.'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            ),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the list to add the contact to'),
          )
            .array()
            .describe('Ids of the lists to add the contact to'),
          'sms?': type('string').describe(
            'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
          ),
          'smsBlacklisted?': type('boolean').describe(
            'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
          ),
          'smtpBlacklistSender?': type('string.email[]').describe(
            'transactional email forbidden sender for contact. Use only for email Contact',
          ),
          'unlinkListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the list to remove the contact from'),
          )
            .array()
            .describe('Ids of the lists to remove the contact from'),
        }),
      )
        .array()
        .describe('List of contacts to be updated'),
    })['~standard'],
  },
})

export const postContactsDoubleOptinConfirmationHandler = defineHandler({
  json: {
    '~standard': type({
      'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
        "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
      ),
      'contactPixelTrackingConsent?': type('boolean').describe(
        'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
      ),
      email: type('string.email').describe(
        'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
      ),
      'excludeListIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list'),
      )
        .array()
        .describe('Lists under user account where contact should not be added'),
      includeListIds: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list'),
      )
        .array()
        .describe('Lists under user account where contact should be added'),
      redirectionUrl: type('string.url').describe(
        'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
      ),
      templateId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the Double opt-in (DOI) template'),
    })['~standard'],
  },
})

export const postContactsExportHandler = defineHandler({
  json: {
    '~standard': type({
      customContactFilter: type({
        'actionForContacts?': type(
          "'allContacts' | 'subscribed' | 'unsubscribed' | 'unsubscribedPerList'",
        ).describe(
          '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
        ),
        'actionForEmailCampaigns?': type(
          "'openers' | 'nonOpeners' | 'clickers' | 'nonClickers' | 'unsubscribed' | 'hardBounces' | 'softBounces'",
        ).describe(
          '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
        ),
        'actionForSmsCampaigns?': type("'hardBounces' | 'softBounces' | 'unsubscribed'").describe(
          '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
        ),
        'createdSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
        ),
        'emailCampaignId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
          ),
        'listId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
          ),
        'modifiedSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
        ),
        'segmentId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
          ),
        'smsCampaignId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
          ),
      }).describe('Set the filter for the contacts to be exported.\n'),
      'disableNotification?': type('boolean').describe(
        'To avoid generating the email notification upon contact export, pass **true**',
      ),
      'exportAttributes?': type('string[]').describe(
        "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
      ),
      'exportMandatoryAttributes?': type('boolean').describe(
        'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
      ),
      'exportMetadata?': type('string[]').describe(
        'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
      ),
      'exportDateInUTC?': type('boolean').describe(
        'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
      ),
      'exportSubscriptionStatus?': type('string[]').describe(
        'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
      ),
      'notifyUrl?': type('string.url').describe(
        'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    })['~standard'],
  },
})

export const getContactsFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of folders available in your account'),
      'folders?': type(GetFolderSchema).array(),
    })['~standard'],
  },
})

export const postContactsFoldersHandler = defineHandler({
  json: { '~standard': CreateUpdateFolderSchema['~standard'] },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const getContactsFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetFolderSchema['~standard'] },
})

export const putContactsFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': CreateUpdateFolderSchema['~standard'] },
})

export const deleteContactsFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getContactsFoldersFolderIdListsHandler = defineHandler({
  param: {
    '~standard': type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of lists in the folder'),
      'lists?': type(GetListSchema).array(),
    })['~standard'],
  },
})

export const postContactsImportHandler = defineHandler({
  json: {
    '~standard': type({
      'disableNotification?': type('boolean').describe('To disable email notification'),
      'emailBlacklist?': type('boolean').describe('To blacklist all the contacts for email'),
      'emptyContactsAttributes?': type('boolean').describe(
        'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
      ),
      'fileBody?': type('string').describe(
        '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
      ),
      'fileUrl?': type('string.url').describe(
        '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
      ),
      'jsonBody?': type(
        type({
          'attributes?': type('unknown').describe('List of attributes to be imported'),
          'email?': 'string',
        }),
      )
        .array()
        .describe(
          '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
        ),
      'listIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('List Id in which the contacts shall be imported'),
      )
        .array()
        .describe(
          '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
        ),
      'consentGroupIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Consent group Id'),
      )
        .array()
        .describe(
          '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
        ),
      'newList?': type({
        'folderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
          ),
        'listName?': type('string').describe(
          'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
        ),
      }).describe(
        'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
      ),
      'notifyUrl?': type('string.url').describe(
        'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
      'smsBlacklist?': type('boolean').describe('To blacklist all the contacts for sms'),
      'updateExistingContacts?': type('boolean').describe(
        'To facilitate the choice to update the existing contacts',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    })['~standard'],
  },
})

export const getContactsListsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of lists in your account'),
      'lists?': type(
        type(GetListSchema).and(
          type({
            folderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the folder'),
          }),
        ),
      )
        .array()
        .describe('Listing of all the lists available in your account'),
    })['~standard'],
  },
})

export const postContactsListsHandler = defineHandler({
  json: {
    '~standard': type({
      folderId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the parent folder in which this list is to be created'),
      name: type('string').describe('Name of the list'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const getContactsListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  response: {
    '~standard': type(GetListSchema).and(
      type({
        'campaignStats?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign'),
            stats: GetCampaignStatsSchema,
          }),
        ).array(),
        createdAt: type('string').describe(
          'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        ),
        'dynamicList?': type('boolean').describe(
          'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
        ),
        folderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the folder'),
      }),
    )['~standard'],
  },
})

export const putContactsListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'folderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
        ),
      'name?': type('string').describe(
        'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
      ),
    })['~standard'],
  },
})

export const deleteContactsListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getContactsListsListIdContactsHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'modifiedSince?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': GetContactsSchema['~standard'] },
})

export const postContactsListsListIdContactsAddHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(
        type({
          'emails?': type(type(type('string.email').describe('Email to add to a list')).array())
            .and(type('1 <= unknown[] <= 150'))
            .describe(
              'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
            ),
        }),
      ).or(
        type({
          'ids?': type(
            type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID to add to a list'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 150'))
            .describe(
              'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
            ),
        }),
      ),
    ).or(
      type({
        'extIds?': type(type(type('string').describe('EXT_ID to add to a list')).array())
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
          ),
      }),
    )['~standard'],
  },
  response: { '~standard': PostContactInfoSchema['~standard'] },
})

export const postContactsListsListIdContactsRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(
        type(
          type({
            'emails?': type(
              type(type('string.email').describe('Email to remove from a list')).array(),
            )
              .and(type('1 <= unknown[] <= 150'))
              .describe(
                "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
              ),
          }),
        ).or(
          type({
            'ids?': type(
              type(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID to remove from a list'),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 150'))
              .describe(
                "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
              ),
          }),
        ),
      ).or(
        type({
          'all?': type('boolean').describe(
            "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
          ),
        }),
      ),
    ).or(
      type({
        'extIds?': type(type(type('string').describe('EXT_ID to remove from a list')).array())
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
          ),
      }),
    )['~standard'],
  },
  response: { '~standard': PostContactInfoSchema['~standard'] },
})

export const getContactsSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of Segments in your account'),
      'segments?': type(
        type({
          categoryName: type('string').describe('Name of the Segment Category'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the segment'),
          segmentName: type('string').describe('Name of the Segment'),
          'updatedAt?': type('string').describe(
            'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
        }),
      )
        .array()
        .describe('Listing of all the segments available in your account'),
    })['~standard'],
  },
})

export const getContactsConsentGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'signupMode?': "'manual' | 'automatic'",
    })['~standard'],
  },
  response: { '~standard': ConsentGroupsListResponseSchema['~standard'] },
})

export const postContactsConsentGroupsHandler = defineHandler({
  json: { '~standard': CreateConsentGroupRequestSchema['~standard'] },
  response: { '~standard': ConsentGroupSchema['~standard'] },
})

export const getContactsConsentGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ConsentGroupSchema['~standard'] },
})

export const putContactsConsentGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateConsentGroupRequestSchema['~standard'] },
  response: { '~standard': ConsentGroupSchema['~standard'] },
})

export const deleteContactsConsentGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getContactsIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'identifierType?':
        "'email_id' | 'phone_id' | 'contact_id' | 'ext_id' | 'whatsapp_id' | 'landline_number_id'",
      'startDate?': 'string',
      'endDate?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(GetContactDetailsSchema).and(
      type({
        statistics: type({
          'clicked?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              links: type(
                type({
                  count: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of clicks on this link for the campaign'),
                  eventTime: type('string').describe('UTC date-time of the event'),
                  ip: type('string').describe('IP from which the user has clicked on the link'),
                  url: type('string').describe('URL of the clicked link'),
                }),
              )
                .array()
                .describe('Listing of the clicked links for the campaign'),
            }),
          )
            .array()
            .describe('Listing of the clicks generated by the contact'),
          'complaints?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the complaints generated by the contact'),
          'delivered?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the delivered campaign for the contact'),
          'hardBounces?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the hard bounces generated by the contact'),
          'messagesSent?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the sent campaign for the contact'),
          'opened?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              count: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Number of openings for the campaign'),
              eventTime: type('string').describe('UTC date-time of the event'),
              ip: type('string').describe('IP from which the user has opened the email'),
            }),
          )
            .array()
            .describe('Listing of the openings generated by the contact'),
          'softBounces?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the soft bounces generated by the contact'),
          'transacAttributes?': type(type({}))
            .array()
            .describe('Listing of the transactional attributes for the contact'),
          'unsubscriptions?': type({
            adminUnsubscription: type(
              type({
                eventTime: type('string').describe('UTC date-time of the event'),
                'ip?': type('string').describe('IP from which the user has been unsubscribed'),
              }),
            )
              .array()
              .describe('Contact has been unsubscribed from the administrator'),
            userUnsubscription: type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
                'ip?': type('string').describe('IP from which the user has unsubscribed'),
              }),
            )
              .array()
              .describe('Contact unsubscribe via unsubscription link in a campaign'),
          }).describe('Listing of the unsubscription for the contact'),
        }).describe('Campaign statistics of the contact'),
      }),
    )['~standard'],
  },
})

export const putContactsIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'identifierType?':
        "'email_id' | 'contact_id' | 'ext_id' | 'phone_id' | 'whatsapp_id' | 'landline_number_id'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
        'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
      ),
      'emailBlacklisted?': type('boolean').describe(
        'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
      ),
      'ext_id?': type('string').describe('Pass your own Id to update ext_id of a contact.'),
      'listIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list to add the contact to'),
      )
        .array()
        .describe('Ids of the lists to add the contact to'),
      'smsBlacklisted?': type('boolean').describe(
        'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
      ),
      'smtpBlacklistSender?': type('string.email[]').describe(
        'transactional email forbidden sender for contact. Use only for email Contact',
      ),
      'unlinkListIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list to remove the contact from'),
      )
        .array()
        .describe('Ids of the lists to remove the contact from'),
      'forceMerge?': type('boolean').describe(
        'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
      ),
    })['~standard'],
  },
})

export const deleteContactsIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'identifierType?':
        "'email_id' | 'contact_id' | 'ext_id' | 'phone_id' | 'whatsapp_id' | 'landline_number_id'",
    })['~standard'],
  },
})

export const getContactsIdentifierCampaignStatsHandler = defineHandler({
  param: {
    '~standard': type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'clicked?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          links: type(
            type({
              count: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Number of clicks on this link for the campaign'),
              eventTime: type('string').describe('UTC date-time of the event'),
              ip: type('string').describe('IP from which the user has clicked on the link'),
              url: type('string').describe('URL of the clicked link'),
            }),
          ).array(),
        }),
      ).array(),
      'complaints?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'delivered?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'hardBounces?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'messagesSent?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'opened?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of openings of the campaign'),
          eventTime: type('string').describe('UTC date-time of the event'),
          ip: type('string').describe('IP from which the user has opened the campaign'),
        }),
      ).array(),
      'softBounces?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'transacAttributes?': type(
        type({
          orderDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the order'),
          orderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the order'),
          orderPrice: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Price of the order'),
        }),
      ).array(),
      'unsubscriptions?': type({
        adminUnsubscription: type(
          type({
            eventTime: type('string').describe('UTC date-time of the event'),
            'ip?': type('string').describe('IP from which the user has been unsubscribed'),
          }),
        )
          .array()
          .describe('Contact has been unsubscribed from the administrator'),
        userUnsubscription: type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
            'ip?': type('string').describe('IP from which the user has unsubscribed'),
          }),
        )
          .array()
          .describe('Contact has unsubscribed via the unsubscription link in the email'),
      }),
    }).describe('Campaign Statistics for the contact')['~standard'],
  },
})

export const postConversationsAgentOnlinePingHandler = defineHandler({
  json: {
    '~standard': type({
      'agentEmail?': type('string.email').describe(
        "Agent's email address. When sending online pings from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address. If there's no agent with the specified email address in your Brevo organization, a dummy agent will be created automatically.",
      ),
      'agentId?': type('string').describe(
        'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
      ),
      'agentName?': type('string').describe("Agent's name."),
      'receivedFrom?': type('string').describe(
        'Mark your messages to distinguish messages created by you from the others.',
      ),
    })['~standard'],
  },
})

export const postConversationsMessagesHandler = defineHandler({
  json: {
    '~standard': type({
      'agentEmail?': type('string.email').describe(
        "Agent's email address. When sending messages from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address.",
      ),
      'agentId?': type('string').describe(
        'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
      ),
      'agentName?': type('string').describe("Agent's name."),
      'receivedFrom?': type('string').describe(
        'Mark your messages to distinguish messages created by you from the others.',
      ),
      text: type('string').describe('Message text.'),
      visitorId: type('string').describe(
        'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': ConversationsMessageSchema['~standard'] },
})

export const getConversationsMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ConversationsMessageSchema['~standard'] },
})

export const putConversationsMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ text: type('string').describe('The new message text.') })['~standard'],
  },
  response: { '~standard': ConversationsMessageSchema['~standard'] },
})

export const deleteConversationsMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postConversationsPushedMessagesHandler = defineHandler({
  json: {
    '~standard': type({
      'agentId?': type('string').describe(
        'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>.',
      ),
      'groupId?': type('string').describe("Group ID. It can be found on the group's page."),
      text: type('string').describe('Message text.'),
      visitorId: type('string').describe(
        'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': ConversationsMessageSchema['~standard'] },
})

export const getConversationsPushedMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ConversationsMessageSchema['~standard'] },
})

export const putConversationsPushedMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ text: type('string').describe('The new message text.') })['~standard'],
  },
  response: { '~standard': ConversationsMessageSchema['~standard'] },
})

export const deleteConversationsPushedMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putConversationsVisitorGroupHandler = defineHandler({
  json: {
    '~standard': type({
      groupId: type('unknown').describe('Group ID. It can be found on group’s page.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'groupId?': type('unknown').describe('group ID the visitor was assigned to'),
      'visitorId?': type('unknown').describe('visitor ID'),
    })['~standard'],
  },
})

export const getCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': 'string',
      'modifiedSince?': 'string',
      'createdSince?': 'string',
      'isDeleted?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      categories: type(GetCategoryDetailsSchema).array(),
      count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of categories'),
    })['~standard'],
  },
})

export const postCategoriesHandler = defineHandler({
  json: {
    '~standard': type({
      'deletedAt?': type('string').describe(
        "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
      ),
      id: type('string').describe('Unique Category ID as saved in the shop\n'),
      'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
      'name?': type('string').describe(
        '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
      ),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing category in the same request (updateEnabled = true)',
      ),
      'url?': type('string').describe('URL to the category'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('ID of the category when a new category is created'),
    })['~standard'],
  },
})

export const postCategoriesBatchHandler = defineHandler({
  json: {
    '~standard': type({
      categories: type(
        type({
          'deletedAt?': type('string').describe(
            "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
          ),
          id: type('string').describe('Unique Category ID as saved in the shop\n'),
          'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
          'name?': type('string').describe(
            '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
          ),
          'url?': type('string').describe('URL to the category'),
        }),
      )
        .array()
        .describe('array of categories objects'),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing categories in the same request (updateEnabled = true)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'createdCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the new created categories'),
      'updatedCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the existing categories updated'),
    })['~standard'],
  },
})

export const getCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetCategoryDetailsSchema['~standard'] },
})

export const getCouponCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'sort?': "'asc' | 'desc'",
      'sortBy?': "'createdAt' | 'remainingCoupons' | 'expirationDate'",
    })['~standard'],
  },
  response: { '~standard': GetCouponCollectionSchema['~standard'] },
})

export const postCouponCollectionsHandler = defineHandler({
  json: {
    '~standard': type({
      defaultCoupon: type('string').describe('Default coupons collection name'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
      ),
      name: type('string').describe('Name of the coupons collection'),
      'remainingCouponsAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
      ),
      'remainingDaysAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string.uuid.v4').describe('The id of the created collection') })[
      '~standard'
    ],
  },
})

export const getCouponCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid.v4' })['~standard'] },
  response: { '~standard': GetCouponCollectionSchema['~standard'] },
})

export const patchCouponCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid.v4' })['~standard'] },
  json: {
    '~standard': type({
      'defaultCoupon?': type('string').describe(
        'A default coupon to be used in case there are no coupons left',
      ),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
      ),
      'remainingCouponsAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
      ),
      'remainingDaysAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      defaultCoupon: type('string').describe('The default coupon of the collection'),
      id: type('string.uuid.v4').describe('The id of the collection'),
      name: type('string').describe('The name of the collection'),
    })['~standard'],
  },
})

export const postCouponsHandler = defineHandler({
  json: {
    '~standard': type({
      collectionId: type('string.uuid.v4').describe(
        'The id of the coupon collection for which the coupons will be created',
      ),
      coupons: type(type(type('string').describe('Name of the coupon')).array())
        .and(type('1 <= unknown[] <= 10000'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    })['~standard'],
  },
})

export const postEcommerceActivateHandler = defineHandler({})

export const getEcommerceAttributionMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'periodFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'periodTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'emailCampaignId[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'smsCampaignId[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'automationWorkflowEmailId[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'automationWorkflowSmsId[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      results: type(ConversionSourceMetricsSchema)
        .array()
        .describe('List of conversion attribution metrics'),
      totals: type({
        averageBasket: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ordersCount: 'number',
        revenue: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }).describe('Attribution list aggregated totals'),
    })['~standard'],
  },
})

export const getEcommerceAttributionMetricsConversionSourceConversionSourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(ConversionSourceMetricsSchema).and(type({ newCustomersCount: 'number' }))[
        '~standard'
      ],
    },
  })

export const getEcommerceAttributionProductsConversionSourceConversionSourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        products: type(
          type({
            id: 'string',
            'imageUrl?': 'string',
            'name?': 'string',
            'ordersCount?': 'number.integer',
            'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'revenue?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'sku?': 'string',
            'url?': 'string',
          }),
        )
          .array()
          .describe('List of attributed products'),
      })['~standard'],
    },
  })

export const getEcommerceConfigDisplayCurrencyHandler = defineHandler({
  response: {
    '~standard': type({
      code: type('string').describe('ISO 4217 compliant display currency code'),
    })['~standard'],
  },
})

export const postEcommerceConfigDisplayCurrencyHandler = defineHandler({
  json: {
    '~standard': type({
      code: type('string').describe('ISO 4217 compliant display currency code'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      code: type('string').describe('ISO 4217 compliant display currency code'),
    })['~standard'],
  },
})

export const getOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'secondarySortByModifiedAt?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'modifiedSince?': 'string',
      'createdSince?': 'string',
    })['~standard'],
  },
})

export const postOrdersStatusHandler = defineHandler({
  json: { '~standard': OrderSchema['~standard'] },
})

export const postOrdersStatusBatchHandler = defineHandler({
  json: {
    '~standard': type({
      'historical?': type('boolean').describe(
        'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
      ),
      'notifyUrl?': type('string').describe(
        'Webhook URL to receive the status of the batch request',
      ),
      orders: type(OrderSchema).array().describe('array of order objects'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      batchId: type('number').describe('Batch ID of the request'),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of orders'),
    })['~standard'],
  },
})

export const postPaymentsRequestsHandler = defineHandler({
  json: {
    '~standard': type({
      cart: CartSchema,
      'configuration?': ConfigurationSchema,
      contactId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Brevo ID of the contact requested to pay.\n'),
      'description?': type('string').describe('Description of payment request.\n'),
      'notification?': NotificationSchema,
      reference: type('string').describe(
        'Reference of the payment request, it will appear on the payment page.\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
      'url?': type('string').describe('URL of the payment request created'),
    })['~standard'],
  },
})

export const getPaymentsRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      cart: CartSchema,
      'configuration?': ConfigurationSchema,
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Brevo ID of the contact requested to pay.\n'),
      notification: NotificationSchema,
      'numberOfRemindersSent?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('number of reminders sent.\n'),
      reference: type('string').describe(
        'Reference of the payment request, it will appear on the payment page.\n',
      ),
      status: type("'created' | 'sent' | 'reminderSent' | 'paid'").describe(
        'Status of the payment request.',
      ),
    })['~standard'],
  },
})

export const deletePaymentsRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'name?': 'string',
      'price[lte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[gte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[lt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[gt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[eq]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[ne]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[lte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[gte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[lt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[gt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[eq]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[ne]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'modifiedSince?': 'string',
      'createdSince?': 'string',
      'sortByField?': "'created_at' | 'name' | 'price' | 'id'",
      'isDeleted?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of products'),
      products: type(GetProductDetailsSchema).array(),
    })['~standard'],
  },
})

export const postProductsHandler = defineHandler({
  json: {
    '~standard': type({
      'brand?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Brand of the product'),
      'categories?': type('string[]').describe('Category ID-s of the product'),
      'deletedAt?': type('string').describe(
        "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Description of the product'),
      id: type('string').describe('Product ID for which you requested the details'),
      'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
      'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
      'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
        'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
      ),
      name: type('string').describe(
        '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
      ),
      'parentId?': type('string').describe('Parent product id of the product'),
      'price?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Price of the product'),
      'alternativePrice?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Alternative price of the product'),
      'sku?': type('string').describe('Product identifier from the shop'),
      'stock?': type('number').describe(
        "Current stock value of the product from the shop's database",
      ),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing product in the same request (updateEnabled = true)',
      ),
      'url?': type('string').describe('URL to the product'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('ID of the product when a new product is created'),
    })['~standard'],
  },
})

export const postProductsBatchHandler = defineHandler({
  json: {
    '~standard': type({
      products: type(
        type({
          'brand?': type('string')
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('Brand of the product'),
          'categories?': type('string[]').describe('Category ID-s of the product'),
          'deletedAt?': type('string').describe(
            "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'),
            )
            .describe('Description of the product'),
          id: type('string').describe('Product ID for which you requested the details'),
          'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
          'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
          'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
            'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
          ),
          name: type('string').describe(
            '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
          ),
          'parentId?': type('string').describe('Parent product id of the product'),
          'price?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Price of the product'),
          'alternativePrice?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Alternative price of the product'),
          'sku?': type('string').describe('Product identifier from the shop'),
          'stock?': type('number').describe(
            "Current stock value of the product from the shop's database",
          ),
          'url?': type('string').describe('URL to the product'),
        }),
      )
        .array()
        .describe('array of products objects'),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing products in the same request (updateEnabled = true)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'createdCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the new created products'),
      'updatedCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the existing products updated'),
    })['~standard'],
  },
})

export const getProductsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetProductDetailsSchema['~standard'] },
})

export const postProductsIdAlertsTypeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', type: "'back_in_stock'" })['~standard'] },
  json: {
    '~standard': type({
      'contactIdentifiers?': type({
        'email?': type('string.email').describe('Email address of the contact'),
        'ext_id?': type('string').describe('Contact ID in your system'),
        'sms?': type('string').describe('Sms of the contact'),
      }),
    })['~standard'],
  },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'contact_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'event_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': GetEventsListSchema['~standard'] },
})

export const postEventsHandler = defineHandler({
  json: {
    '~standard': type({
      'contact_properties?': type({ '[string]': 'string | number | boolean' }).describe(
        'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
      ),
      'event_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
      ),
      event_name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
        ),
      'event_properties?': type({
        '[string]': type(type(type(type('string').or('number')).or('boolean')).or(type({}))).or(
          'unknown[]',
        ),
      }).describe(
        'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
      ),
      identifiers: type({
        'contact_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
          ),
        'email_id?': type('string').describe('Email Id associated with the event'),
        'ext_id?': type('string').describe('ext_id associated with the event'),
        'landline_number_id?': type('string').describe('landline_number associated with the event'),
        'phone_id?': type('string').describe('SMS associated with the event'),
        'whatsapp_id?': type('string').describe('whatsapp associated with the event'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe(
          'Identifies the contact associated with the event. At least one identifier is required.',
        ),
      'object?': type({
        'identifiers?': type({
          'ext_id?': type('string').describe('External object ID'),
          'id?': type('string').describe('Internal object ID'),
        }).describe('Identifiers for the object.'),
        'type?': type('string').describe('Type of object (e.g., subscription, vehicle, etc.)'),
      }).describe(
        'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
      ),
    })['~standard'],
  },
})

export const postEventsBatchHandler = defineHandler({
  json: {
    '~standard': type({
      events: type(
        type({
          'contact_properties?': type({ '[string]': 'string | number.integer' }).describe(
            'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
          ),
          'event_date?': type('string').describe(
            'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
          ),
          event_name: type('string').describe(
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
          ),
          'event_properties?': type({
            '[string]': type(type(type('string').or('number.integer')).or(type({}))).or(
              'unknown[]',
            ),
          }).describe(
            'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
          ),
          identifiers: type({
            'contact_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
              ),
            'email_id?': type('string').describe('Email Id associated with the event'),
            'ext_id?': type('string').describe('ext_id associated with the event'),
            'landline_number_id?': type('string').describe(
              'landline_number associated with the event',
            ),
            'phone_id?': type('string').describe('SMS associated with the event'),
            'whatsapp_id?': type('string').describe('whatsapp associated with the event'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe(
              'Identifies the contact associated with the event. At least one identifier is required.',
            ),
          'object?': type({
            'identifiers?': type({
              'ext_id?': type('string').describe('External object ID'),
              'id?': type('string').describe('Internal object ID'),
            }).describe('Identifiers for the object.'),
            'type?': type('string').describe('Type of object (e.g., subscription, vehicle, etc.)'),
          }).describe(
            'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
          ),
        }),
      ).array(),
    })['~standard'],
  },
  response: {
    '~standard': type(BatchAcceptedResponseSchema).or(BatchEventsResponseSchema)['~standard'],
  },
})

export const getInboundEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'sender?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'events?': type(
        type({
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date when email was received on SMTP relay'),
          recipient: type('string.email').describe('Recipient’s email address'),
          sender: type('string.email').describe('Sender’s email address'),
          uuid: type('string.uuid').describe('UUID that can be used to fetch additional data'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getInboundEventsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'attachments?': type(
        type({
          'contentId?': type('string').describe(
            'value of the Content-ID header of the attachment.',
          ),
          'contentLength?': type('number.integer').describe('size of the attachment in bytes'),
          'contentType?': type('string').describe(
            'value of the Content-Type header of the attachment',
          ),
          'name?': type('string').describe(
            'filename specified in the Content-Disposition header of the attachment',
          ),
        }),
      )
        .array()
        .describe(
          'List of attachments of the email. This will be present only after the processing is done.',
        ),
      'deliveredAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Date when email was delivered successfully to the client’s webhook'),
      'logs?': type(
        type({
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date of the event'),
          'type?': type("'received' | 'processed' | 'webhookFailed' | 'webhookDelivered'").describe(
            'Type of the event',
          ),
        }),
      )
        .array()
        .describe(
          'List of events/logs that describe the lifecycle of the email on the Brevo platform',
        ),
      'messageId?': type('string').describe(
        'Value of the Message-ID header. This will be present only after the processing is done.',
      ),
      'receivedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date when email was received on SMTP relay'),
      'recipient?': type('string.email').describe('Recipient’s email address'),
      'sender?': type('string.email').describe('Sender’s email address'),
      'subject?': type('string').describe(
        'Value of the Subject header. This will be present only after the processing is done.',
      ),
    })['~standard'],
  },
})

export const getInboundAttachmentsDownloadTokenHandler = defineHandler({
  param: { '~standard': type({ downloadToken: 'string' })['~standard'] },
})

export const getLoyaltyBalanceProgramsPidActiveBalanceHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sortField?': "'createdAt'",
      'sort?': "'asc' | 'desc'",
      contactId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      balanceDefinitionId: 'string.uuid',
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Total number of active balances.'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Unique identifier of the loyalty program.',
      ),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the contact.'),
      'balanceDefinitionId?': type('string.uuid').describe(
        'Unique identifier of the balance definition.',
      ),
      'activeBalances?': type(
        type({
          'id?': type('string.uuid').describe('Unique identifier of the balance entry.'),
          'amount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Current balance amount.'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the balance was created.'),
          'expiresAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the balance expires (if applicable).'),
        }),
      )
        .array()
        .describe('List of active balances.'),
    }).describe('Active balance response for a specific contact and balance definition.')[
      '~standard'
    ],
  },
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sortField?': "'name' | 'created_at' | 'updated_at'",
      'sort?': "'asc' | 'desc'",
      'version?': "'active' | 'draft'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'items?': type(BalanceDefinitionSchema).array().describe('list of balance definitions'),
      }),
    ).or(ErrorModelSchema)['~standard'],
  },
})

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'balanceAvailabilityDurationModifier?': type(
        "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
      ).describe('Defines when the balance expires within the selected duration.'),
      'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for balance validity.',
      ),
      'balanceAvailabilityDurationValue?': type('number.integer').describe(
        'Number of time units before the balance expires.',
      ),
      'balanceExpirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
      ),
      'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
        'Defines whether partial credit is allowed when reaching max balance.',
      ),
      'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Defines rounding strategy for credit transactions.',
      ),
      'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Defines rounding strategy for debit transactions.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Short description of the balance definition.'),
      'imageRef?': type('string').describe('URL of an optional image reference.'),
      'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
      'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
      'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
      'meta?': type({
        'isInternal?': type('boolean').describe(
          'Indicates whether the balance definition is internal.',
        ),
        '+': 'delete',
      }).describe('Additional metadata for the balance definition.'),
      'minAmount?': type('number').describe('Minimum allowable balance amount.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the balance definition.'),
      unit: type
        .enumerated(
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
        )
        .describe('Unit of balance measurement.'),
    }).describe(
      'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
    )['~standard'],
  },
  response: { '~standard': BalanceDefinitionSchema['~standard'] },
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'version?': "'active' | 'draft'" })['~standard'] },
  response: { '~standard': BalanceDefinitionSchema['~standard'] },
})

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'balanceAvailabilityDurationModifier?': type(
        "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
      ).describe('Defines when the balance expires within the selected duration.'),
      'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for balance validity.',
      ),
      'balanceAvailabilityDurationValue?': type('number.integer').describe(
        'Number of time units before the balance expires.',
      ),
      'balanceExpirationDate?': type('string').describe(
        'Expiration date (`dd/mm` format) or empty if not applicable.',
      ),
      'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
        'Defines whether partial credit is allowed when reaching max balance.',
      ),
      'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Rounding strategy for credit transactions.',
      ),
      'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
        'Rounding strategy for debit transactions.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Short description of the balance definition.'),
      'imageRef?': type('string').describe('URL of an optional image reference.'),
      'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
      'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
      'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
      'meta?': type({
        'isInternal?': type('boolean').describe(
          'Indicates whether the balance definition is internal.',
        ),
        '+': 'delete',
      }).describe('Optional metadata for the balance definition.'),
      'minAmount?': type('number').describe('Minimum allowable balance amount.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the balance definition.'),
      unit: type
        .enumerated(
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
        )
        .describe('Unit of balance measurement.'),
    }).describe(
      'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
    )['~standard'],
  },
  response: { '~standard': BalanceDefinitionSchema['~standard'] },
})

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid' })['~standard'] },
})

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      constraintType: type("'transaction' | 'amount'").describe(
        'Defines whether the limit applies to transaction count or amount.',
      ),
      durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for which the limit is applicable.',
      ),
      durationValue: type('number.integer').describe('Number of time units for the balance limit.'),
      'slidingSchedule?': type('boolean').describe(
        'Determines if the limit resets on a rolling schedule.',
      ),
      transactionType: type("'credit' | 'debit'").describe(
        'Specifies whether the limit applies to credit or debit transactions.',
      ),
      value: type('number.integer').describe(
        'Maximum allowed value for the specified constraint type.',
      ),
    }).describe('Payload for setting transaction or amount-based limits on a balance.')[
      '~standard'
    ],
  },
  response: { '~standard': BalanceLimitSchema['~standard'] },
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler({
  param: {
    '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'version?': "'active' | 'draft'" })['~standard'] },
  response: { '~standard': BalanceLimitSchema['~standard'] },
})

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler({
  param: {
    '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      constraintType: type("'transaction' | 'amount'").describe(
        'Defines whether the limit applies to transaction count or amount.',
      ),
      durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
        'Unit of time for which the limit is applicable.',
      ),
      durationValue: type('number.integer').describe('Number of time units for the balance limit.'),
      'slidingSchedule?': type('boolean').describe(
        'Determines if the limit resets on a rolling schedule.',
      ),
      transactionType: type("'credit' | 'debit'").describe(
        'Specifies whether the limit applies to credit or debit transactions.',
      ),
      value: type('number.integer').describe(
        'Maximum allowed value for the specified constraint type.',
      ),
    }).describe(
      'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
    )['~standard'],
  },
  response: { '~standard': BalanceLimitSchema['~standard'] },
})

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler(
  {
    param: {
      '~standard': type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })[
        '~standard'
      ],
    },
  },
)

export const getLoyaltyBalanceProgramsPidContactBalancesHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sort?': "'asc' | 'desc'",
      'sortField?': "'updatedAt' | 'value'",
      balanceDefinitionId: 'string.uuid',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'balanceDefinitionId?': 'string',
      'balances?': type(
        type({
          'contactId?': 'number.integer',
          'loyaltySubscriptionId?': 'string',
          'updatedAt?': 'string',
          'value?': 'number',
        }),
      ).array(),
      'count?': 'number.integer',
      'loyaltyProgramId?': 'string',
    })['~standard'],
  },
})

export const postLoyaltyBalanceProgramsPidCreateOrderHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      amount: type('number').describe('Order amount (must be non-zero).'),
      balanceDefinitionId: type('string').describe(
        'Unique identifier (UUID) of the associated balance definition.',
      ),
      contactId: type('number.integer >= 1').describe(
        'Unique identifier of the contact placing the order (must be ≥ 1).',
      ),
      dueAt: type('string').describe('RFC3339 timestamp specifying when the order is due.'),
      'expiresAt?': type('string').describe(
        'Optional RFC3339 timestamp defining order expiration.',
      ),
      'meta?': type('unknown').describe('Optional metadata associated with the order.'),
      source: type("'engine' | 'user'").describe('Specifies the origin of the order.'),
    }).describe('Payload for creating an order linked to a balance definition.')['~standard'],
  },
  response: {
    '~standard': type({
      amount: type('number').describe('Order amount (must not be zero).'),
      'balanceDefinitionId?': type('string').describe(
        'Optional unique identifier (UUID) of the associated balance definition.',
      ),
      contactId: type('number.integer >= 1').describe(
        'Unique identifier of the contact placing the order (must be ≥ 1).',
      ),
      createdAt: type('string').describe(
        'RFC3339 timestamp indicating when the order was created.',
      ),
      dueAt: type('string').describe(
        'RFC3339 timestamp specifying when the order is due in the future.',
      ),
      'expiresAt?': type('string').describe(
        'Optional RFC3339 timestamp defining order expiration in the future.',
      ),
      'id?': type('string').describe('Unique identifier for the balance order.'),
      loyaltyProgramId: type('string').describe(
        'Unique identifier of the loyalty program associated with the order.',
      ),
      'meta?': type('unknown').describe('Optional metadata associated with the order.'),
      'processedAt?': type('string').describe(
        'Optional RFC3339 timestamp indicating when the order was processed.',
      ),
      'transactionid?': type('string').describe(
        'Optional reference to the associated transaction ID.',
      ),
      updatedAt: type('string').describe(
        'RFC3339 timestamp indicating the last update to the order.',
      ),
    }).describe(
      'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
    )['~standard'],
  },
})

export const getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler = defineHandler({
  param: { '~standard': type({ cid: 'string', pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'loyaltyProgramId?': type('string.uuid').describe(
        'Unique identifier of the loyalty program.',
      ),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the contact.'),
      'balance?': type(
        type({
          'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
          'value?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Aggregate balance value for this definition.'),
        }),
      )
        .array()
        .describe('Aggregate balance per balance definition.'),
    })['~standard'],
  },
})

export const postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', cid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      balanceDefinitionId: type('string').describe(
        'Unique identifier (UUID) of the balance definition associated with the new balance.',
      ),
    }).describe('Payload for creating a new balance linked to a specific balance definition.')[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'id?': type('string.uuid').describe('Unique identifier for the balance.'),
      'amount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The current amount available in the balance.'),
      'loyaltyProgramId?': type('string.uuid').describe('Loyalty program ID.'),
      'organizationId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Organization ID.'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contact ID.'),
      'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when the balance was created.'),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration timestamp of the balance.'),
      'consumedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when the balance was last consumed.'),
    })['~standard'],
  },
})

export const getLoyaltyBalanceProgramsPidTransactionHistoryHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sortField?': "'createdAt'",
      'sort?': "'asc' | 'desc'",
      contactId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      balanceDefinitionId: 'string.uuid',
      'status?': "'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'",
      'transactionType?': "'credit' | 'debit'",
      'loyaltySubscriptionId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'balanceDefinitionId?': type('string').describe(
        'Unique identifier of the associated balance definition.',
      ),
      'contactId?': type('number.integer').describe(
        'Unique identifier of the contact related to the transactions.',
      ),
      'count?': type('number.integer').describe('Total number of transactions in the history.'),
      'loyaltyProgramId?': type('string').describe(
        'Unique identifier of the associated loyalty program.',
      ),
      'transactionHistory?': type(
        type({
          'amount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The transaction amount.'),
          'transactionType?': type("'credit' | 'debit'").describe('The type of the transaction.'),
          'balanceExpirationDate?': type('string').describe(
            'Expiration date of the balance associated with this transaction.',
          ),
          'cancelledAt?': type('string').describe(
            'Timestamp when the transaction was canceled, if applicable.',
          ),
          'completedAt?': type('string').describe(
            'Timestamp when the transaction was successfully completed.',
          ),
          'createdAt?': type('string').describe('Timestamp when the transaction was initiated.'),
          'id?': type('string').describe('Unique identifier of the transaction.'),
          'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
          'rejectReason?': type('string').describe(
            'Reason for rejection, if the transaction was declined.',
          ),
          'rejectedAt?': type('string').describe('Timestamp when the transaction was rejected.'),
          'status?': type('string').describe(
            'Current status of the transaction (e.g., pending, completed, rejected).',
          ),
        }).describe(
          'Represents a record of a past transaction, including status and key timestamps.',
        ),
      )
        .array()
        .describe('List of past transactions associated with the balance.'),
    }).describe(
      'Response containing transaction history details for a specific balance and contact.',
    )['~standard'],
  },
})

export const postLoyaltyBalanceProgramsPidTransactionsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      amount: type('number').describe(
        'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
      ),
      'transactionType?': type("'credit' | 'debit'").describe(
        'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
      ),
      balanceDefinitionId: type('string.uuid').describe(
        'Unique identifier (UUID) of the associated balance definition.',
      ),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
        ),
      'LoyaltySubscriptionId?': type('string').describe(
        'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
      ),
      'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
      'ttl?': type('number.integer >= 10').describe(
        'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
      ),
      'eventTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
      ),
      'autoComplete?': type('boolean').describe(
        'Whether the transaction should be automatically completed.',
      ),
      'balanceExpiryInMinutes?': type('number.integer >= 1').describe(
        'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
      ),
    }).describe(
      'Payload for creating a transaction, specifying balance details and optional expiration.',
    )['~standard'],
  },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const postLoyaltyBalanceProgramsPidTransactionsTidCancelHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', tid: 'string.uuid' })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const postLoyaltyBalanceProgramsPidTransactionsTidCompleteHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', tid: 'string.uuid' })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getLoyaltyConfigProgramsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort_field?': "'name' | 'created_at' | 'updated_at'",
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'items?': type(LoyaltyProgramSchema).array().describe('Loyalty Program list'),
    })['~standard'],
  },
})

export const postLoyaltyConfigProgramsHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Optional description of the loyalty program (max 256 chars).'),
      'documentId?': type('string').describe('Optional unique document ID.'),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Optional metadata related to the loyalty program.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Required name of the loyalty program (max 128 chars).'),
    })['~standard'],
  },
  response: { '~standard': LoyaltyProgramSchema['~standard'] },
})

export const getLoyaltyConfigProgramsPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  response: { '~standard': LoyaltyProgramSchema['~standard'] },
})

export const putLoyaltyConfigProgramsPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('Loyalty Program description'),
      'meta?': type({}).describe('Loyalty Program meta data'),
      name: type('string').describe('Loyalty Program name'),
    })['~standard'],
  },
  response: { '~standard': LoyaltyProgramSchema['~standard'] },
})

export const deleteLoyaltyConfigProgramsPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
})

export const patchLoyaltyConfigProgramsPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('Loyalty Program description'),
      'meta?': type({}).describe('Loyalty Program meta data'),
      'name?': type('string').describe('Loyalty Program name'),
    })['~standard'],
  },
  response: { '~standard': LoyaltyProgramSchema['~standard'] },
})

export const getLoyaltyConfigProgramsPidAccountInfoHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'contactId?': 'string',
      'params?': 'string',
      'loyaltySubscriptionId?': 'string',
      'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'balance?': type({
        'balances?': type(
          type({
            'balanceDefinitionId?': type('string').describe(
              'Unique identifier for the balance definition).',
            ),
            'balanceDefinitionName?': type('string').describe('Name of the balance definition.'),
            'value?': type('number').describe('The amount of the balance.'),
          }),
        )
          .array()
          .describe('List of balance details associated with the contact.'),
        'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
        'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
      }).describe('Balance details for the subscription.'),
      'loyaltyProgramName?': type('string').describe('Name of the loyalty program.'),
      'members?': type(
        type({
          'createdAt?': type('string').describe('Timestamp when the member was created.'),
          'memberContactId?': type('number.integer').describe('Unique identifier of the member.'),
          'updatedAt?': type('string').describe('Timestamp when the member was last updated.'),
        }),
      )
        .array()
        .describe('List of members associated with the subscription.'),
      'membership?': type({
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription was created.'),
        'loyaltySubscriptionId?': type('string').describe(
          'Unique identifier of the loyalty subscription.',
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the subscription was last updated.'),
      }).describe(
        'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
      ),
      'reward?': type(
        type({
          'code?': type('string').describe('Reward code assigned to the contact.'),
          'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
          'createdAt?': type('string').describe('Timestamp when the reward was created.'),
          'expirationDate?': type('string').describe('Expiration date of the reward.'),
          'id?': type('string').describe('Unique identifier of the reward.'),
          'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
          'meta?': type({ '[string]': 'unknown' }).describe(
            'Additional metadata related to the reward.',
          ),
          'publicDescription?': type('string').describe(
            'Customer-facing description of the reward, as configured on the reward definition.',
          ),
          'rewardId?': type('string').describe('Unique identifier of the reward definition.'),
          'rewardName?': type('string').describe(
            'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
          ),
          'unit?': type
            .enumerated(
              'PERCENT',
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
            )
            .describe(
              "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
            ),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward was last updated.'),
          'validFrom?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date from which the voucher becomes valid.'),
          'value?': type('number').describe(
            "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
          ),
        }),
      )
        .array()
        .describe('List of rewards associated with the subscription.'),
      'tier?': type(
        type({
          'contactId?': type('number.integer').describe('Unique identifier of the contact.'),
          'createdAt?': type('string').describe('Timestamp when the tier was assigned.'),
          'groupId?': type('string').describe(
            'Unique identifier of the group associated with the tier.',
          ),
          'groupName?': type('string').describe('Name of the group associated with the tier.'),
          'loyaltyProgramId?': type('string').describe('Unique identifier of the loyalty program.'),
          'meta?': type({ '[string]': 'unknown' }).describe(
            'Additional metadata related to the tier.',
          ),
          'tierId?': type('string').describe('Unique identifier of the tier.'),
          'tierName?': type('string').describe('Name of the tier.'),
          'updatedAt?': type('string').describe('Timestamp when the tier was last updated'),
        }),
      )
        .array()
        .describe('List of tier assignments for the subscription.'),
    })['~standard'],
  },
})

export const deleteLoyaltyConfigProgramsPidContactCidHandler = defineHandler({
  param: {
    '~standard': type({
      pid: 'string.uuid',
      cid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postLoyaltyConfigProgramsPidPublishHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
})

export const postLoyaltyConfigProgramsPidSubscriptionMembersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'contactId?': type('number.integer').describe(
        'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
      ),
      'loyaltySubscriptionId?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Required if ContactId is not provided, max length 64'),
      memberContactIds: type('number.integer[]')
        .and(type('unknown[] >= 1'))
        .describe('Required, each item must be greater than or equal to 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'organizationId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the organization.'),
      'ownerContactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the subscription owner.'),
      'memberContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of unique member contact IDs.'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription member was created.'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription member was last updated.'),
    })['~standard'],
  },
})

export const deleteLoyaltyConfigProgramsPidSubscriptionMembersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ memberContactIds: 'string' })['~standard'] },
})

export const postLoyaltyConfigProgramsPidSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      contactId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Required contact ID; must be greater than 0.'),
      'loyaltySubscriptionId?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Optional subscription ID (max length 64).'),
      'creationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Optional metadata associated with the subscription.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'organizationId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the organization.'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Unique identifier of the loyalty program.',
      ),
      'versionId?': type('number.integer').describe('Version number of the subscription.'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier of the contact.'),
      'loyaltySubscriptionId?': type('string').describe('Unique identifier of the subscription.'),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Metadata associated with the subscription.',
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription was created.'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the subscription was last updated.'),
    })['~standard'],
  },
})

export const getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', cpid: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of codes'),
    })['~standard'],
  },
})

export const getLoyaltyOfferProgramsPidOffersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': 'string',
      'version?': "'active' | 'draft'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'items?': type(
        type({
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward was created'),
          'endDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward attribution ended'),
          'id?': type('string.uuid').describe('Unique identifier for the reward'),
          'loyaltyProgramId?': type('string.uuid').describe(
            'Loyalty Program to which current reward is associated',
          ),
          'name?': type('string').describe('Name of the reward'),
          'publicImage?': type('string').describe('Public image of the reward'),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward attribution started'),
          'state?': type('string').describe('State of the reward'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp for when this reward attribution was updated'),
        }),
      )
        .array()
        .describe('Items for the current reward'),
      'totalCount?': type('number.integer').describe(
        'Count of the associated parameter in current reward',
      ),
    })['~standard'],
  },
})

export const postLoyaltyOfferProgramsPidOffersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Internal name of the reward'),
      'publicDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Public facing description of the reward'),
      'publicImage?': type('string.url').describe('URL of the public image for the reward'),
      'publicName?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Public facing name of the reward'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string.uuid').describe('Unique identifier for the reward'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Loyalty program to which the reward belongs',
      ),
      'name?': type('string').describe('Name of the reward'),
      'publicDescription?': type('string').describe('Public description of the reward'),
      'publicImage?': type('string').describe('Public image URL of the reward'),
      'publicName?': type('string').describe('Public name of the reward'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the reward was created'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the reward was last updated'),
    })['~standard'],
  },
})

export const postLoyaltyOfferProgramsPidRewardsAttributeHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'code?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Code generated to attribute reward to a contact'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Contact to attribute the reward'),
      'expirationDate?': type('string').describe('Reward expiration date'),
      'loyaltySubscriptionId?': type('string').describe(
        'One of contactId or loyaltySubscriptionId is required',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Offer meta information (key/value object)',
      ),
      rewardId: type('string.uuid').describe('Reward id'),
      'value?': type('number >= 0.01 & number <= 99999999.99').describe(
        'Value of the selected reward config',
      ),
      'validFrom?': type('string').describe(
        "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'code?': type('string').describe('Generated code'),
      'consumedAt?': type('string').describe('Timestamp for when this reward was consumed'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the contact that attributed the reward'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp for when this reward was created'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration date of the reward'),
      'id?': type('string.uuid').describe('Unique identifier'),
      'loyaltyProgramId?': type('string').describe(
        'Loyalty Program Id to which attributed reward belongs',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe('Additional data to define the reward'),
      'rewardId?': type('string').describe('Unique identifier for the reward'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp for when this reward was updated'),
      'value?': type('number').describe('Value of the selected reward config'),
      'validFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date from which the voucher becomes valid'),
    })['~standard'],
  },
})

export const postLoyaltyOfferProgramsPidRewardsRedeemHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'attributedRewardId?': type('string.uuid').describe(
        'Unique identifier for the attributed reward',
      ),
      'code?': type('string').describe('Redemption code for the reward'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Unique identifier for the contact'),
      'loyaltySubscriptionId?': type('string').describe('Identifier for the loyalty subscription'),
      'meta?': type({ '[string]': 'unknown' }).describe(
        'Additional metadata associated with the redeem request',
      ),
      'order?': type({
        'amount?': type('number').describe('Total amount of the order'),
        'billing?': type({
          'address?': type('string').describe('Address of the user'),
          'city?': type('string').describe('City of the user'),
          'countryCode?': type('string').describe('Country code of the user'),
          'paymentMethod?': type('string').describe('Payment method opted by the user'),
          'phone?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Phone number of the user'),
          'postCode?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Postal Code of user's location"),
          'region?': type('string').describe('Region where user resides'),
        }).describe('Billing information for the order'),
        'contact_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the contact'),
        'coupons?': type('string[]').describe('List of coupon codes applied to the order'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the order was created'),
        'email?': type('string.email').describe('Email address associated with the order'),
        'id?': type('string').describe('Unique identifier for the order'),
        'identifiers?': type({
          'ext_id?': type('string').describe('External identifier for the order'),
          'loyalty_subscription_id?': type('string').describe(
            'Identifier for the loyalty subscription',
          ),
        }).describe('Additional identifiers for the order'),
        'products?': type(
          type({
            'category?': type('string[]').describe('List of categories the product belongs to'),
            'price?': type('number').describe('Price of the product'),
            'productId?': type('string').describe('Unique identifier for the product'),
            'quantity?': type('number').describe('Quantity of the product'),
            'variantId?': type('string').describe('Identifier for the product variant'),
          }),
        )
          .array()
          .describe('List of products in the order'),
        'status?': type('string').describe('Current status of the order'),
        'storeId?': type('string').describe('Identifier for the store where the order was placed'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the order was last updated'),
      }).describe('Order details for the redemption'),
      'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
      'ttl?': type('number.integer >= 1').describe(
        'Time to live in seconds for the redemption request',
      ),
      'autoComplete?': type('boolean').describe(
        'Whether the redemption should be automatically completed',
      ),
    })['~standard'],
  },
  response: { '~standard': RedeemSchema['~standard'] },
})

export const postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', tid: 'string' })['~standard'] },
  response: { '~standard': RedeemSchema['~standard'] },
})

export const deleteLoyaltyOfferProgramsPidRewardsRevokeHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'attributedRewardIds?': 'string' })['~standard'] },
})

export const postLoyaltyOfferProgramsPidRewardsValidateHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'attributedRewardId?': type('string.uuid').describe(
        'Unique identifier for the attributed reward',
      ),
      'code?': type('string').describe('Validation code for the reward'),
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Unique identifier for the contact'),
      'loyaltySubscriptionId?': type('string').describe('Identifier for the loyalty subscription'),
      'pointOfSellId?': type('string').describe('Identifier for the point of sale'),
      'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'authorize?': type('boolean').describe('Boolean value to authorize a reward or not'),
    })['~standard'],
  },
})

export const getLoyaltyOfferProgramsPidRewardsRidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', rid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'version?': "'active' | 'draft'" })['~standard'] },
  response: {
    '~standard': type({
      'attributionPerConsumer?': type('number.integer').describe(
        'Maximum number of times a consumer can be attributed this reward',
      ),
      'balanceDefinitionId?': type('string.uuid').describe(
        'Unique identifier for the balance definition',
      ),
      'code?': type('string').describe('Unique code for the reward'),
      'codeCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Total number of codes generated'),
      'codeGeneratorId?': type('string.uuid').describe('Unique identifier for the code generator'),
      'codePoolId?': type('string.uuid').describe('Unique identifier for the code pool'),
      'config?': type('string').describe('Configuration settings for the reward'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the reward was created'),
      'disabledAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Disabled date of the reward'),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End date of the reward validity'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration date of the reward'),
      'expirationModifier?': type("'startOfPeriod' | 'endOfPeriod' | 'noModification'").describe(
        'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
      ),
      'expirationUnit?': type('string').describe(
        "Unit of time for the rewards's availability (e.g., day/week/month/year).",
      ),
      'expirationValue?': type('number.integer').describe(
        'Number of days/weeks/month/year for reward expiry',
      ),
      'generator?': type({
        'createdAt?': type('string').describe('Timestamp when the reward was created'),
        'description?': type('string').describe('Public facing description of the reward'),
        'id?': type('string.uuid').describe('Unique identifier for the reward'),
        'name?': type('string').describe('Name of the reward'),
        'pattern?': type('string').describe('Generated pattern'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the reward was created'),
      }).describe('object'),
      'id?': type('string.uuid').describe('Unique identifier for the reward'),
      'limits?': type(
        type({
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward limit was created'),
          'durationUnit?': type('string').describe(
            "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
          ),
          'durationValue?': type('number.integer').describe(
            'Number of days/weeks/month/year for reward limit',
          ),
          'limitValue?': type('number.integer').describe('Value of the limit'),
          'rewardLimitId?': type('string').describe('Unique identifier for the reward limit'),
          'slidingSchedule?': type('boolean').describe(
            'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
          ),
          'type?': type('string').describe('Type of reward'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the reward limit was created'),
        }),
      )
        .array()
        .describe('Attribution / Redeem Limits for the reward'),
      'loyaltyProgramId?': type('string.uuid').describe(
        'Id of the loyalty program to which the current reward belongs to',
      ),
      'meta?': type({ '[string]': 'unknown' }).describe('Additional data for reward definition'),
      'name?': type('string').describe('Name of the reward'),
      'products?': type(
        type({
          'createdAt?': type('string').describe('Timestamp when the product was created'),
          'imageRef?': type('string').describe('URL of the product image'),
          'productId?': type('string').describe('Unique identifier for the product'),
          'value?': type('string').describe('string'),
        }),
      )
        .array()
        .describe('Selected products for reward definition'),
      'publicDescription?': type('string').describe('Public description for the reward'),
      'publicImage?': type('string').describe('Public Image for the reward'),
      'publicName?': type('string').describe('Public name for the reward'),
      'redeemPerConsumer?': type('number.integer').describe(
        'Defines the redeem limit for the consumer',
      ),
      'redeemRules?': type('string[]').describe('Rules defined to redeem a reward'),
      'rewardConfigs?': type({
        'attribution?': type('string').describe('Attribution config of the reward'),
        'code?': type('string').describe('Code config of the reward'),
        'value?': type('string').describe('Value config of the reward'),
      }).describe('object'),
      'rule?': type({
        'condition?': RuleConditionResponseSchema.describe('Selected rule condition'),
        'createdAt?': type('string').describe('Timestamp when the rule was created'),
        'description?': type('string').describe('Description of the rule'),
        'event?': type({
          'name?': type('string').describe('Name of the event'),
          'source?': type('string').describe('Source of the event'),
        }).describe('Selected event in the rule'),
        'isInternal?': type('boolean').describe(
          "Metric to identify if it's an internal rule or not",
        ),
        'loyaltyProgramId?': type('string').describe(
          'Loyalty Program id to which current rule is associated',
        ),
        'loyaltyVersionId?': type('number.integer').describe(
          'Loyalty Version id to which current rule is associated',
        ),
        'meta?': type('unknown').describe('Additional data to define the rule'),
        'name?': type('string').describe('Rule name'),
        'results?': type(
          type({
            'action?': type('string').describe('Action for the defined rule'),
            'parameters?': type(
              type({
                'name?': type('string').describe('Name of the rule'),
                'value?': ValueResponseSchema.describe(
                  'Selected value of the parameter to define the rule',
                ),
              }),
            )
              .array()
              .describe('Parameters to define the reward'),
            'service?': type('string').describe('Selected service to define the reward'),
          }),
        )
          .array()
          .describe('Results of the rule definition'),
        'ruleId?': type('string').describe('Unique identifier for the rule'),
        'ruleType?': type('string').describe('Type of the rule'),
        'updatedAt?': type('string').describe('Timestamp when the rule was updated'),
      }).describe('Rule to define the reward'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start date of attribution of the reward'),
      'subtractBalanceDefinitionId?': type('string').describe(
        'Id of the selected balance while redeeming / attributing a reward',
      ),
      'subtractBalanceStrategy?': type('string').describe(
        'Strategy of the Balance while redeeming / attributing a reward',
      ),
      'subtractBalanceValue?': type('number.integer').describe(
        'Amount of balance to be selected while redeeming / attributing a reward',
      ),
      'subtractTotalBalance?': type('boolean').describe(
        'Value to indicate to subtract full balance or not',
      ),
      'totalAttribution?': type('number.integer').describe(
        'Defines the limit to which a consumer can attribute a reward',
      ),
      'totalRedeem?': type('number.integer').describe(
        'Defines the limit to which a consumer can redeem a reward',
      ),
      'triggerId?': type('string').describe('Id of the Rule to be updated for that reward'),
      'unit?': type('string').describe('Selected unit of the balance'),
      'updatedAt?': type('string').describe('Timestamp for when this reward was last updated.'),
      'value?': type('number').describe('Value of metric in selected config for reward definition'),
      'valueType?': type('string').describe('Type of config selected for reward definition'),
    })['~standard'],
  },
})

export const getLoyaltyOfferProgramsPidVouchersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'asc' | 'desc'",
      'sortField?': "'updatedAt' | 'createdAt'",
      contactId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'metadata_key_value?': 'string',
      'rewardId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'contactId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contact id associated with the current reward'),
      'contactRewards?': type(
        type({
          'code?': type('string').describe('Generated code'),
          'consumedAt?': type('string').describe('Timestamp when the reward limit was consumed'),
          'createdAt?': type('string').describe('Timestamp when the reward limit was created'),
          'expirationDate?': type('string').describe('Reward expiration date'),
          'id?': type('string').describe('Unique identifier for the contact'),
          'meta?': type({ '[string]': 'unknown' }).describe('Additional data for the reward'),
          'rewardId?': type('string').describe('Unique identifier for the reward'),
          'unit?': type('string').describe('Unit of the balance selected in the reward definition'),
          'updatedAt?': type('string').describe('Timestamp when the reward limit was updated'),
          'value?': type('number').describe('Value of the selected reward config'),
          'validFrom?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date from which the voucher becomes valid'),
        }),
      )
        .array()
        .describe('List of all the rewards for current contact'),
      'count?': type('number.integer').describe(
        'Count of the rewards associated with the current contact',
      ),
      'loyaltyProgramId?': type('string').describe('Loyalty Program Id for the contact'),
      'loyaltySubscriptionId?': type('string').describe('Loyalty Subscription Id for the contact'),
    })['~standard'],
  },
})

export const postLoyaltyTierProgramsPidContactsCidTiersTidHandler = defineHandler({
  param: {
    '~standard': type({ pid: 'string.uuid', cid: 'string.uuid', tid: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'contactId?': type('number.integer').describe('Contact to which the tier is assigned'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'groupId?': type('string.uuid').describe('Group Id to which the tier is associated'),
      'id?': type('string.uuid').describe('Unique identifier for the assigned tier'),
      'loyaltyProgramId?': type('string.uuid').describe('Associated loyalty program Id'),
      'meta?': type({ '[string]': 'unknown' }).describe('object'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getLoyaltyTierProgramsPidTierGroupsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'version?': "'active' | 'draft'" })['~standard'] },
  response: { '~standard': type({ 'items?': type(TierGroupSchema).array() })['~standard'] },
})

export const postLoyaltyTierProgramsPidTierGroupsHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'downgradeStrategy?': type(
        "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
      ).describe(
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      ),
      name: type('string').describe('Name of the tier group'),
      'meta?': type({
        'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
        '+': 'delete',
      }).describe('Additional metadata for the tier group.'),
      'tierOrder?': type('string[]').describe('Order of the tiers in the group in ascending order'),
      'upgradeStrategy?': type(
        "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
      ).describe(
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      ),
      'upgradeSchedule?': type({
        'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
        'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Duration unit for the schedule.',
        ),
        'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
          'Modifier for the duration.',
        ),
        'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
      }).describe(
        'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
      ),
      'downgradeSchedule?': type({
        'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
        'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Duration unit for the schedule.',
        ),
        'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
          'Modifier for the duration.',
        ),
        'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
      }).describe(
        'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
      ),
    })['~standard'],
  },
  response: { '~standard': TierGroupSchema['~standard'] },
})

export const getLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', gid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'version?': "'active' | 'draft'" })['~standard'] },
  response: { '~standard': TierGroupSchema['~standard'] },
})

export const putLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', gid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      downgradeStrategy: type(
        "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
      ).describe(
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      ),
      name: type('string').describe('Name of the tier group'),
      'meta?': type({
        'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
        '+': 'delete',
      }).describe('Additional metadata for the tier group.'),
      tierOrder: type('string.uuid[]').describe(
        'Order of the tiers in the group in ascending order',
      ),
      upgradeStrategy: type("'real_time' | 'membership_anniversary' | 'tier_anniversary'").describe(
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      ),
    })['~standard'],
  },
  response: { '~standard': TierGroupSchema['~standard'] },
})

export const deleteLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', gid: 'string.uuid' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postLoyaltyTierProgramsPidTierGroupsGidTiersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', gid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      accessConditions: type(
        type({
          'balanceDefinitionId?': type('string.uuid').describe(
            'Balance definition identifier for accessing the tier',
          ),
          'minimumValue?': type('number.integer').describe(
            'Minimum value required to access the tier',
          ),
        }),
      ).array(),
      'imageRef?': type('string').describe('Image of the tier'),
      name: type('string').describe('Name of the tier to be created'),
      'tierRewards?': type(
        type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': TierSchema['~standard'] },
})

export const getLoyaltyTierProgramsPidTiersHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'version?': "'active' | 'draft'" })['~standard'] },
  response: { '~standard': type({ 'items?': type(TierSchema).array() })['~standard'] },
})

export const putLoyaltyTierProgramsPidTiersTidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', tid: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      accessConditions: type(
        type({
          'balanceDefinitionId?': type('string.uuid').describe(
            'Balance definition identifier for accessing the tier',
          ),
          'minimumValue?': type('number.integer').describe(
            'Minimum value required to access the tier',
          ),
        }),
      ).array(),
      'imageRef?': type('string').describe('Image of the tier'),
      name: type('string').describe('Name of the tier to be created'),
      tierRewards: type(
        type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': TierSchema['~standard'] },
})

export const deleteLoyaltyTierProgramsPidTiersTidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string.uuid', tid: 'string.uuid' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getWalletPassesPassIdInstallUrlContactIdHandler = defineHandler({
  param: { '~standard': type({ passId: 'string.uuid', contactId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'byExtId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WalletPassInstallUrlSchema['~standard'] },
})

export const postWalletPassesInstallationIdRedeemHandler = defineHandler({
  param: { '~standard': type({ installationId: 'string.uuid' })['~standard'] },
  json: { '~standard': WalletPassRedeemRequestSchema['~standard'] },
  response: { '~standard': WalletPassRedeemResponseSchema['~standard'] },
})

export const getAutomationCatalogHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': type.enumerated(
        'contacts',
        'messaging',
        'forms',
        'ecommerce',
        'email',
        'whatsapp',
        'webhooks',
        'automations',
        'conversations',
        'wallet',
        'deals',
        'meetings',
        'quote',
        'loyalty',
        'phone',
        'website',
        'payment',
        'push',
        'product',
        'custom',
        'conditions',
        'crm',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'triggers?': type(
        type({
          'type?': type('string').describe('The trigger type, as used in `triggers[].type`'),
          'category?': type('string').describe(
            'Category of the type, as accepted by the `category` parameter',
          ),
          'description?': 'string',
          'event_names?': type('string[]').describe(
            'custom_event only. The custom events the account already receives; `event_name` must be one of them.',
          ),
          'readiness?': type('string').describe(
            'no_event_yet for order_created or cart_updated when eCommerce is active but the account has not received such an event yet; the automation starts with the first one. Absent otherwise.',
          ),
        }),
      )
        .array()
        .describe('Trigger types this account can use'),
      'unavailable_triggers?': type(
        type({
          'type?': type('string').describe('The trigger type'),
          'category?': type('string').describe(
            'Category of the type, as accepted by the `category` parameter',
          ),
          'requires?': type('string').describe('What is missing, for example ecommerce_activation'),
          'message?': type('string').describe(
            'What must be set up in Brevo before the trigger can be used.',
          ),
        }),
      )
        .array()
        .describe(
          'Triggers this account cannot use yet, with what they need. Always present (empty when none).',
        ),
      'steps?': type(
        type({
          'type?': type('string').describe('The step type, as used in `steps[].type`'),
          'category?': type('string').describe(
            'Category of the type, as accepted by the `category` parameter',
          ),
          'description?': 'string',
          'unavailable_fields?': type('string[]').describe(
            'Fields of this step that are not enabled for this account and are refused with `not_available`, for example ["auth", "headers"] on call_webhook when webhook authentication is not enabled. Absent when every field is available.',
          ),
        }),
      )
        .array()
        .describe('Step types this account can use'),
    }).describe(
      'The trigger types and step types this account can use, each with its name and a short description.',
    )['~standard'],
  },
})

export const getAutomationCatalogTypeSchemaHandler = defineHandler({
  param: { '~standard': type({ type: type('string').and(/^[a-z][a-z0-9_]{0,63}$/) })['~standard'] },
  response: {
    '~standard': type({
      'title?': type('string').describe('The type name'),
      'description?': type('string').describe('What the trigger or step does'),
      'x-kind?': type("'trigger' | 'step'").describe('trigger or step'),
      'type?': type('string').describe('Always object'),
      'properties?': type('unknown').describe(
        'The fields of the trigger or step object, as JSON Schema',
      ),
      'required?': type('string[]').describe('Fields that must be sent'),
      'additionalProperties?': type('boolean').describe(
        'Always false. Unknown fields are refused.',
      ),
    }).describe(
      'JSON Schema of one trigger object (for `triggers[]`) or one step object (for `steps[]`), with `title` (the type), `description`, `x-kind` (`trigger` or `step`), `properties`, `required` and `additionalProperties: false`. A field with `x-lookup` takes an ID from another resource; the value names that lookup (see the operation description).\n',
    )['~standard'],
  },
})

export const getAutomationWorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'status?': "'active' | 'pause' | 'inactive'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'triggerTypes?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total_workflows_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of automations that match the filters, whatever `limit` and `offset`'),
      'workflows?': type(
        type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'ID of the automation, for `GET /automation/workflows/{workflowId}` and `PUT /automation/workflows/{workflowId}`',
            ),
          'name?': type('string').describe('Name of the automation, as shown in Brevo'),
          'status?': type('string').describe(
            'active, pause, or inactive (a draft or a stopped automation)',
          ),
        }),
      )
        .array()
        .describe('The matching automations, newest first'),
    })['~standard'],
  },
})

export const postAutomationWorkflowsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
      'description?': type('string').describe('Optional internal description of the automation'),
      'reentry?': type({
        'allowed?': type('boolean').describe(
          'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
        ),
        'delay?': type('string').describe(
          'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
        ),
      }).describe(
        'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
      ),
      triggers: type(
        type(
          type({
            type: type(
              "'added_to_lists' | 'order_created' | 'cart_updated' | 'custom_event' | 'contact_match_one_segment' | 'anniversary' | 'page_visited' | 'removed_from_lists' | 'manual_trigger'",
            ).describe('Trigger type, as listed by `GET /automation/catalog`'),
            'lists?': type(
              type({
                id: type('number.integer >= 1').describe('List ID'),
                name: type('string').describe(
                  "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                ),
              }),
            )
              .array()
              .describe(
                'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
              ),
            'event_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe(
                'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
              ),
            'segment?': type({
              id: type('number.integer >= 1').describe('Segment ID'),
              name: type('string').describe('Segment name'),
            }).describe(
              'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
            ),
            'schedule?': type('unknown').describe(
              'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
            ),
            'attribute?': type('string').describe(
              "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
            ),
            'when?': type("'same_day' | 'before_the_date' | 'after_the_date'").describe(
              'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
            ),
            'offset?': type({
              duration: type('number.integer >= 1').describe(
                'How many units before or after the date',
              ),
              unit: type("'day' | 'week' | 'month'").describe('Unit of duration'),
            }).describe(
              'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 3'))
        .describe(
          'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
        ),
      steps: type(
        type(
          type({
            id: type('string')
              .and(/^[A-Za-z0-9_-]{1,32}$/)
              .describe(
                'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
              ),
            type: type(
              "'send_email' | 'time_delay' | 'add_to_list' | 'remove_from_list' | 'update_contact_attribute' | 'call_webhook' | 'send_sms' | 'delete_contact' | 'blocklist_contact' | 'start_another_workflow' | 'go_to_step' | 'percentage_split'",
            ).describe('Step type, as listed by `GET /automation/catalog`'),
            next: type('string | null').describe(
              'The id of the step that runs after this one, or null for the last step. Always send it.',
            ),
            'send_email?': type('unknown').describe(
              'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
            ),
            'time_delay?': type('unknown').describe(
              'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
            ),
            'add_to_list?': type('unknown').describe(
              'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            ),
            'remove_from_list?': type('unknown').describe(
              'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            ),
            'update_contact_attribute?': type('unknown').describe(
              'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
            ),
            'call_webhook?': type('unknown').describe(
              'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
            ),
            'send_sms?': type('unknown').describe(
              'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
            ),
            'delete_contact?': type('unknown').describe(
              'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
            ),
            'blocklist_contact?': type('unknown').describe(
              'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
            ),
            'start_another_workflow?': type('unknown').describe(
              'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
            ),
            'go_to_step?': type('unknown').describe(
              'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
            ),
            'percentage_split?': type('unknown').describe(
              'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the new automation. The draft is listed in Brevo under Automations.'),
      'status?': type('string').describe(
        'Status of the new automation. Always a draft (inactive) until it is activated.',
      ),
      'warnings?': type(
        type({
          'path?': type('string').describe(
            'Where the problem is, for example steps[1].send_email.template_id or triggers[0]',
          ),
          'code?': type('string').describe(
            'template_inactive, template_no_sender, reentry_recommended, event_data_unavailable, list_name_replaced, segment_name_replaced, unicode_needed or us_compliance_off',
          ),
          'message?': type('string').describe('What the warning means and how to resolve it'),
          'template_id?': type('number.integer').describe(
            'The template concerned (template warnings only)',
          ),
        }),
      )
        .array()
        .describe(
          "Problems that do not block the draft but should be resolved before activating it, the same as validate returns, for example an email template that is inactive or has no sender, a recurring trigger without re-entry, or a list name replaced by the account's.",
        ),
      'definition?': AutomationWorkflowDefinitionSchema.describe(
        'The new workflow, as `GET /automation/workflows/{workflowId}` returns it, with `editor_url`',
      ),
    })['~standard'],
  },
})

export const postAutomationWorkflowsValidateHandler = defineHandler({
  query: {
    '~standard': type({
      'workflow_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
      'description?': type('string').describe('Optional internal description of the automation'),
      'reentry?': type({
        'allowed?': type('boolean').describe(
          'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
        ),
        'delay?': type('string').describe(
          'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
        ),
      }).describe(
        'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
      ),
      triggers: type(
        type(
          type({
            'id?': type('number.integer | string').describe(
              'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
            ),
            type: type(
              "'added_to_lists' | 'order_created' | 'cart_updated' | 'custom_event' | 'contact_match_one_segment' | 'anniversary' | 'page_visited' | 'removed_from_lists' | 'manual_trigger'",
            ).describe('Trigger type, as listed by `GET /automation/catalog`'),
            'lists?': type(
              type({
                id: type('number.integer >= 1').describe('List ID'),
                name: type('string').describe(
                  "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                ),
              }),
            )
              .array()
              .describe(
                'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
              ),
            'event_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe(
                'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
              ),
            'segment?': type({
              id: type('number.integer >= 1').describe('Segment ID'),
              name: type('string').describe('Segment name'),
            }).describe(
              'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
            ),
            'schedule?': type('unknown').describe(
              'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
            ),
            'attribute?': type('string').describe(
              "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
            ),
            'when?': type("'same_day' | 'before_the_date' | 'after_the_date'").describe(
              'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
            ),
            'offset?': type({
              duration: type('number.integer >= 1').describe(
                'How many units before or after the date',
              ),
              unit: type("'day' | 'week' | 'month'").describe('Unit of duration'),
            }).describe(
              'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 3'))
        .describe(
          'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
        ),
      steps: type(
        type(
          type({
            id: type('number.integer | string').describe(
              'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
            ),
            type: type(
              "'send_email' | 'time_delay' | 'add_to_list' | 'remove_from_list' | 'update_contact_attribute' | 'call_webhook' | 'send_sms' | 'delete_contact' | 'blocklist_contact' | 'start_another_workflow' | 'go_to_step' | 'percentage_split'",
            ).describe('Step type, as listed by `GET /automation/catalog`'),
            next: type('number.integer | null | string | null').describe(
              'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
            ),
            'send_email?': type('unknown').describe(
              'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
            ),
            'time_delay?': type('unknown').describe(
              'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
            ),
            'add_to_list?': type('unknown').describe(
              'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            ),
            'remove_from_list?': type('unknown').describe(
              'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            ),
            'update_contact_attribute?': type('unknown').describe(
              'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
            ),
            'call_webhook?': type('unknown').describe(
              'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
            ),
            'send_sms?': type('unknown').describe(
              'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
            ),
            'delete_contact?': type('unknown').describe(
              'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
            ),
            'blocklist_contact?': type('unknown').describe(
              'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
            ),
            'start_another_workflow?': type('unknown').describe(
              'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
            ),
            'go_to_step?': type('unknown').describe(
              'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
            ),
            'percentage_split?': type('unknown').describe(
              'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
        ),
      'version?': type('string').describe(
        'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
      ),
      'confirm_contact_exit?': type('boolean').describe(
        'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'valid?': type('boolean').describe(
        'True when `POST /automation/workflows` would accept this body',
      ),
      'errors?': type(type({ 'path?': 'string', 'code?': 'string', 'message?': 'string' }))
        .array()
        .describe(
          'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` (required, invalid_value, invalid_graph, unknown_field (a key the request does not have; `version` or `confirm_contact_exit` without `workflow_id` means an update body: validate it with `workflow_id`), unknown_step, unsupported_type, restricted_by_plan, not_available, event_not_found, template_not_found; with `workflow_id` also version_required, version_conflict, unsupported_workflow, unknown_step_id, unknown_trigger_id, unsupported_setting and contacts_would_exit) and a `message`. Empty when valid.\n',
        ),
      'warnings?': type(
        type({
          'path?': 'string',
          'code?': 'string',
          'message?': 'string',
          'template_id?': 'number.integer',
        }),
      )
        .array()
        .describe(
          "Problems that do not block the draft but should be resolved before activating it, each with `path`, `code` and `message`: template_inactive and template_no_sender (with `template_id`; a template made with `POST /smtp/templates` sends from the sender of its `senderId`, so pass an active sender from `GET /senders` when you make one), reentry_recommended (path triggers[i]) for an order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger when `reentry` is not allowed, because each contact will then run the workflow at most once, ever; list_name_replaced and segment_name_replaced (a list or segment name differs from the account's; the account's name is stored); unicode_needed (SMS content with characters outside the GSM 7-bit alphabet and unicode false); us_compliance_off (organisation_prefix or unsubscribe_instructions sent with manage_us_compliance false; they are not stored); event_data_unavailable (a call_webhook include_event_data, or SMS content with `{{ params.* }}` and no event_data, when not every trigger is an event: the event variables stay empty).\n",
        ),
      'definition?': AutomationWorkflowDefinitionSchema.describe(
        'When valid, the automation as it would be created or, with `workflow_id`, as it would be after the edit. Its `version` is only a preview of the version after the edit; never send it as `version` (send `current_version`).',
      ),
      'changes?': type('unknown').describe(
        'With `workflow_id` only. What the edit would do, as `PUT /automation/workflows/{workflowId}` returns it (workflow name_changed, description_changed and reentry_changed; triggers and steps kept, changed, added, replaced, removed, moved, where moved is a subset of kept; templates copied and kept)',
      ),
      'impact?': type('unknown').describe(
        'With `workflow_id` only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts waiting on steps the edit removes from an active or paused automation; they would leave it',
      ),
      'current_version?': type('string').describe(
        "With `workflow_id`, always (valid or not). The automation's stored version, the one to send as `version` to `PUT /automation/workflows/{workflowId}`; when it differs from the `version` you sent, the answer has a version_conflict error.",
      ),
      'unsupported?': type('unknown[]').describe(
        'With `workflow_id`, on an unsupported_workflow error only. The parts the public API cannot express, each `{kind (trigger, step, condition or workflow, as for more than 3 entry triggers), id, type, reason}`; the automation can only be edited in the Brevo editor.',
      ),
    })['~standard'],
  },
})

export const getAutomationWorkflowsWorkflowIdHandler = defineHandler({
  param: {
    '~standard': type({
      workflowId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'request'" })['~standard'] },
  response: {
    '~standard': type(AutomationWorkflowDefinitionSchema).or(AutomationWorkflowEditableSchema)[
      '~standard'
    ],
  },
})

export const putAutomationWorkflowsWorkflowIdHandler = defineHandler({
  param: {
    '~standard': type({
      workflowId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
      'description?': type('string').describe(
        'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
      ),
      'reentry?': type({
        'allowed?': type('boolean').describe(
          'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
        ),
        'delay?': type('string').describe(
          'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
        ),
      }).describe(
        'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
      ),
      triggers: type(
        type(
          type({
            'id?': type('number.integer | string').describe(
              'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
            ),
            type: type(
              "'added_to_lists' | 'order_created' | 'cart_updated' | 'custom_event' | 'contact_match_one_segment' | 'anniversary' | 'page_visited' | 'removed_from_lists' | 'manual_trigger'",
            ).describe('Trigger type, as listed by `GET /automation/catalog`'),
            'lists?': type(
              type({
                id: type('number.integer >= 1').describe('List ID'),
                name: type('string').describe(
                  "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                ),
              }),
            )
              .array()
              .describe(
                'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
              ),
            'event_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe(
                'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
              ),
            'segment?': type({
              id: type('number.integer >= 1').describe('Segment ID'),
              name: type('string').describe('Segment name'),
            }).describe(
              'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
            ),
            'schedule?': type('unknown').describe(
              'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
            ),
            'attribute?': type('string').describe(
              "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
            ),
            'when?': type("'same_day' | 'before_the_date' | 'after_the_date'").describe(
              'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
            ),
            'offset?': type({
              duration: type('number.integer >= 1').describe(
                'How many units before or after the date',
              ),
              unit: type("'day' | 'week' | 'month'").describe('Unit of duration'),
            }).describe(
              'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 3'))
        .describe(
          'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
        ),
      steps: type(
        type(
          type({
            id: type('number.integer | string').describe(
              'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
            ),
            type: type(
              "'send_email' | 'time_delay' | 'add_to_list' | 'remove_from_list' | 'update_contact_attribute' | 'call_webhook' | 'send_sms' | 'delete_contact' | 'blocklist_contact' | 'start_another_workflow' | 'go_to_step' | 'percentage_split'",
            ).describe('Step type, as listed by `GET /automation/catalog`'),
            next: type('number.integer | null | string | null').describe(
              'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
            ),
            'send_email?': type('unknown').describe(
              'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
            ),
            'time_delay?': type('unknown').describe(
              'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
            ),
            'add_to_list?': type('unknown').describe(
              'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            ),
            'remove_from_list?': type('unknown').describe(
              'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            ),
            'update_contact_attribute?': type('unknown').describe(
              'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
            ),
            'call_webhook?': type('unknown').describe(
              'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
            ),
            'send_sms?': type('unknown').describe(
              'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
            ),
            'delete_contact?': type('unknown').describe(
              'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
            ),
            'blocklist_contact?': type('unknown').describe(
              'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
            ),
            'start_another_workflow?': type('unknown').describe(
              'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
            ),
            'go_to_step?': type('unknown').describe(
              'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
            ),
            'percentage_split?': type('unknown').describe(
              'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
            ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
        ),
      version: type('string').describe(
        'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
      ),
      'confirm_contact_exit?': type('boolean').describe(
        'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the automation'),
      'status?': type('string').describe('Status of the automation, unchanged by the edit'),
      'version?': type('string').describe(
        'The new version, the one `GET /automation/workflows/{workflowId}` now returns; send it with the next edit',
      ),
      'warnings?': type(
        type({
          'path?': 'string',
          'code?': 'string',
          'message?': 'string',
          'template_id?': 'number.integer',
        }),
      )
        .array()
        .describe(
          'Problems that do not block, each with `path`, `code`, `message` and, for template warnings, `template_id`. The codes of validation with `workflow_id`, plus: `template_already_copied` (a step kept its copy of a template, so later edits of the source are not used); `contacts_may_exit` (steps of an active or paused workflow were removed, returned even when no contact was waiting on them); `restricted_by_plan`, `not_available`, `event_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `workflow_not_found` and `workflow_step_not_found` on a trigger or step the edit kept unchanged (create would refuse them); and `propagation_incomplete` (the change is saved but may take up to an hour to reach running contacts; sending the same edit again repairs it).',
        ),
      'changes?': type('unknown').describe(
        'What the edit did: `workflow` `{"name_changed", "description_changed", "reentry_changed"}`; `triggers` and `steps` each `{"kept", "changed", "added" [{ref, id, type}], "replaced" [{old_id, old_type, id, type}], "removed", "moved"}` (`moved` is a subset of `kept`: kept nodes now at another place in the chain); and `templates` `{"copied" [{step_id, source_template_id, template_id}], "kept" [{step_id, template_id}]}`',
      ),
      'impact?': type('unknown').describe(
        '`{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts that were waiting on removed steps of an active or paused automation',
      ),
      'definition?': AutomationWorkflowDefinitionSchema.describe(
        'The workflow after the edit, as `GET /automation/workflows/{workflowId}` returns it',
      ),
    })['~standard'],
  },
})

export const getAutomationWorkflowsWorkflowIdMetricsHandler = defineHandler({
  param: {
    '~standard': type({
      workflowId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'date_range?': "'last_7_days' | 'last_30_days' | 'last_90_days'",
      'from_date?': 'string',
      'to_date?': 'string',
      'include?': "'steps'",
    })['~standard'],
  },
  response: { '~standard': AutomationWorkflowMetricsSchema['~standard'] },
})

export const putAutomationWorkflowsWorkflowIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      workflowId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      status: type("'active' | 'pause' | 'inactive'").describe(
        'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('boolean').describe('True when the status changed'),
      'reason?': type('string').describe('Why the status was not changed, when it was not'),
    })['~standard'],
  },
})

export const getEmailCampaignsHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': "'classic' | 'trigger'",
      'status?':
        "'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess' | 'inReview' | 'cancelling' | 'cancelled'",
      'statistics?': "'globalStats' | 'linksStats' | 'statsByDomain'",
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'excludeHtmlContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'excludePdfAttachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'campaigns?': type(
        type(GetExtendedCampaignOverviewSchema).and(
          type({
            recipients: GetCampaignRecipientsSchema,
            'shareLink?': type('string.url').describe(
              'Link to share the campaign on social medias',
            ),
            statistics: GetExtendedCampaignStatsSchema,
          }),
        ),
      ).array(),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of Email campaigns retrieved'),
    })['~standard'],
  },
})

export const postEmailCampaignsHandler = defineHandler({
  json: {
    '~standard': type({
      'abTesting?': type('boolean').describe(
        'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
      ),
      'attachmentUrl?': type('string.url').describe(
        'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
      ),
      'emailExpirationDate?': type({
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3600n || ctx.mustBe('at most 3600'))
          .describe(
            'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
          ),
        'unit?': type("'days' | 'weeks' | 'months'").describe('unit of the duration'),
      }).describe(
        'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
      ),
      'footer?': type('string').describe('Footer of the email campaign'),
      'header?': type('string').describe('Header of the email campaign'),
      'htmlContent?': type('string').describe(
        '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
      ),
      'htmlUrl?': type('string.url').describe(
        '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
      ),
      'increaseRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
        .describe(
          '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        ),
      'initialQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        ),
      'inlineImageActivation?': type('boolean').describe(
        'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
      ),
      'ipWarmupEnable?': type('boolean').describe(
        '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
      ),
      'mirrorActive?': type('boolean').describe('Use true to enable the mirror link'),
      name: type('string').describe('Name of the campaign'),
      'params?': type({ '[string]': 'unknown' }).describe(
        'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
      ),
      'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List ids to exclude from the campaign'),
        'exclusionSegmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Segment ids which have to be excluded from a campaign.\n'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          ),
        'segmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          ),
      }).describe('Segment ids and List ids to include/exclude from campaign'),
      'replyTo?': type('string.email').describe(
        'Email on which the campaign recipients will be able to reply to',
      ),
      'scheduledAt?': type('string').describe(
        'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
      ),
      'sendAtBestTime?': type('boolean').describe(
        'Set this to true if you want to send your campaign at best time.',
      ),
      sender: type({
        'email?': type('string.email').describe(
          'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
          ),
        'name?': type('string').describe('Sender Name'),
      }).describe(
        'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
      ),
      'splitRule?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50'))
        .describe(
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        ),
      'subject?': type('string').describe(
        'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
      ),
      'subjectA?': type('string').describe(
        'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'subjectB?': type('string').describe(
        'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'tag?': type('string').describe('Tag of the campaign'),
      'templateId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
        ),
      'toField?': type('string').describe(
        'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      ),
      'unsubscriptionPageId?': type('string').describe(
        'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
      ),
      'updateFormId?': type('string').describe(
        '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
      ),
      'utmCampaign?': type('string').describe(
        'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
      ),
      'utmContent?': type('string').describe(
        'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'utmId?': type('string').describe(
        "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
      ),
      'utmMedium?': type('string').describe(
        "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
      ),
      'utmSource?': type('string').describe(
        "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
      ),
      'utmTerm?': type('string').describe(
        'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'winnerCriteria?': type("'open' | 'click'").describe(
        'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
      ),
      'winnerDelay?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 168n || ctx.mustBe('at most 168'))
        .describe(
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const postEmailCampaignsImagesHandler = defineHandler({
  json: {
    '~standard': type({
      imageUrl: type('string').describe(
        'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
      ),
      'name?': type('string').describe(
        'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'url?': type('string').describe('URL of the image uploaded') })[
      '~standard'
    ],
  },
})

export const getEmailCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'statistics?':
        "'globalStats' | 'linksStats' | 'statsByDomain' | 'statsByDevice' | 'statsByBrowser'",
      'excludeHtmlContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    })['~standard'],
  },
  response: {
    '~standard': type(GetExtendedCampaignOverviewSchema).and(
      type({ recipients: GetCampaignRecipientsSchema, statistics: GetExtendedCampaignStatsSchema }),
    )['~standard'],
  },
})

export const putEmailCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'abTesting?': type('boolean').describe(
        'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
      ),
      'attachmentUrl?': type('string.url').describe(
        "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
      ),
      'emailExpirationDate?': type({
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3600n || ctx.mustBe('at most 3600'))
          .describe(
            'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
          ),
        'unit?': type("'days' | 'weeks' | 'months'").describe('unit of the duration'),
      }).describe(
        'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
      ),
      'footer?': type('string').describe('Footer of the email campaign'),
      'header?': type('string').describe('Header of the email campaign'),
      'htmlContent?': type('string').describe(
        'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
      ),
      'htmlUrl?': type('string.url').describe(
        'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
      ),
      'increaseRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
        .describe(
          'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        ),
      'initialQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        ),
      'inlineImageActivation?': type('boolean').describe(
        'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
      ),
      'ipWarmupEnable?': type('boolean').describe(
        '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
      ),
      'mirrorActive?': type('boolean').describe(
        'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
      ),
      'name?': type('string').describe('Name of the campaign'),
      'params?': type({ '[string]': 'unknown' }).describe(
        'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
      ),
      'previewText?': type('string').describe('Preview text or preheader of the email campaign'),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List ids which have to be excluded from a campaign'),
        'exclusionSegmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Segment ids which have to be excluded from a campaign.\n'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
          ),
        'segmentIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
          ),
      }).describe('Segment ids and List ids to include/exclude from campaign'),
      'recurring?': type('boolean').describe(
        '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
      ),
      'replyTo?': type('string.email').describe(
        'Email on which campaign recipients will be able to reply to',
      ),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
      ),
      'sendAtBestTime?': type('boolean').describe(
        'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
      ),
      'sender?': type({
        'email?': type('string.email').describe(
          'Sender email from which the campaign emails are sent',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
          ),
        'name?': type('string').describe('Sender Name from which the campaign emails are sent'),
      }).describe(
        'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      ),
      'splitRule?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50'))
        .describe(
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        ),
      'subject?': type('string').describe('Subject of the campaign'),
      'subjectA?': type('string').describe(
        'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'subjectB?': type('string').describe(
        'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
      ),
      'tag?': type('string').describe('Tag of the campaign'),
      'toField?': type('string').describe(
        'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      ),
      'unsubscriptionPageId?': type('string').describe(
        'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
      ),
      'updateFormId?': type('string').describe(
        '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
      ),
      'utmCampaign?': type('string').describe(
        'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
      ),
      'utmContent?': type('string').describe(
        'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'utmId?': type('string').describe(
        "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
      ),
      'utmMedium?': type('string').describe(
        "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
      ),
      'utmSource?': type('string').describe(
        "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
      ),
      'utmTerm?': type('string').describe(
        'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
      ),
      'winnerCriteria?': type("'open' | 'click'").describe(
        'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
      ),
      'winnerDelay?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 168n || ctx.mustBe('at most 168'))
        .describe(
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        ),
    })['~standard'],
  },
})

export const deleteEmailCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getEmailCampaignsCampaignIdAbTestCampaignResultHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'clickRate?': type('string').describe('Click rate for current winning version'),
      'clickedLinks?': type({
        'Version A': AbTestVersionClicksSchema,
        'Version B': AbTestVersionClicksSchema,
      }),
      'openRate?': type('string').describe('Open rate for current winning version'),
      'statistics?': type({
        clicks: AbTestVersionStatsSchema,
        complaints: AbTestVersionStatsSchema,
        hardBounces: AbTestVersionStatsSchema,
        openers: AbTestVersionStatsSchema,
        softBounces: AbTestVersionStatsSchema,
        unsubscribed: AbTestVersionStatsSchema,
      }),
      'winningCriteria?': type("'Open' | 'Click'").describe(
        'Criteria chosen for winning version (Open/Click)',
      ),
      'winningSubjectLine?': type('string').describe('Subject Line of current winning version'),
      'winningVersion?': type("'notAvailable' | 'pending' | 'tie' | 'A' | 'B'").describe(
        'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
      ),
      'winningVersionRate?': type('string').describe('Open/Click rate for the winner version'),
    })['~standard'],
  },
})

export const postEmailCampaignsCampaignIdExportRecipientsHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'notifyURL?': type('string.url').describe(
        'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
      recipientsType: type(
        "'all' | 'nonClickers' | 'nonOpeners' | 'clickers' | 'openers' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
      ).describe('Type of recipients to export for a campaign'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    })['~standard'],
  },
})

export const postEmailCampaignsCampaignIdSendNowHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postEmailCampaignsCampaignIdSendReportHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SendReportSchema['~standard'] },
})

export const postEmailCampaignsCampaignIdSendTestHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SendTestEmailSchema['~standard'] },
})

export const getEmailCampaignsCampaignIdSharedUrlHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      sharedUrl: type('string.url').describe(
        'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
      ),
    })['~standard'],
  },
})

export const putEmailCampaignsCampaignIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateCampaignStatusSchema['~standard'] },
})

export const getSmsCampaignsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'",
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'campaigns?': type(
        type(GetSmsCampaignOverviewSchema).and(
          type({ recipients: GetCampaignRecipientsSchema, statistics: GetSmsCampaignStatsSchema }),
        ),
      ).array(),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of SMS campaigns retrieved'),
    })['~standard'],
  },
})

export const postSmsCampaignsHandler = defineHandler({
  json: {
    '~standard': type({
      content: type('string').describe(
        'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
      ),
      name: type('string').describe('Name of the campaign'),
      'organisationPrefix?': type('string').describe(
        'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
      ),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to exclude from the campaign'),
        )
          .array()
          .describe('List ids which have to be excluded from a campaign'),
        listIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to send the campaign to'),
        )
          .array()
          .describe(
            'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          ),
      }),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
      ),
      sender: type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe(
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        ),
      'unicodeEnabled?': type('boolean').describe(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      'unsubscribeInstruction?': type('string').describe(
        'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const getSmsCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(GetSmsCampaignOverviewSchema).and(
      type({
        recipients: type({
          'exclusionLists?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the exclusion list'),
              'name?': type('string').describe('Name of the exclusion list'),
            }),
          ).array(),
          'lists?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the list'),
              'name?': type('string').describe('Name of the list'),
            }),
          ).array(),
        }).describe(
          'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
        ),
        statistics: GetSmsCampaignStatsSchema,
        'tags?': type(type('string').describe('Tag name'))
          .array()
          .describe(
            'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
          ),
      }),
    )['~standard'],
  },
})

export const putSmsCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'content?': type('string').describe(
        'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
      ),
      'name?': type('string').describe('Name of the campaign'),
      'organisationPrefix?': type('string').describe(
        'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
      ),
      'recipients?': type({
        'exclusionListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to exclude from the campaign'),
        )
          .array()
          .describe('List ids which have to be excluded from a campaign'),
        listIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List Id to send the campaign to'),
        )
          .array()
          .describe(
            'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          ),
      }),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
      ),
      'sender?': type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe(
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        ),
      'unicodeEnabled?': type('boolean').describe(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      'unsubscribeInstruction?': type('string').describe(
        'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
      ),
    })['~standard'],
  },
})

export const deleteSmsCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postSmsCampaignsCampaignIdExportRecipientsHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'notifyURL?': type('string.url').describe(
        'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
      recipientsType: type(
        "'all' | 'delivered' | 'answered' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
      ).describe('Filter the recipients based on how they interacted with the campaign'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    })['~standard'],
  },
})

export const postSmsCampaignsCampaignIdSendNowHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postSmsCampaignsCampaignIdSendReportHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SendReportSchema['~standard'] },
})

export const postSmsCampaignsCampaignIdSendTestHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'phoneNumber?': type('string').describe(
        'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
      ),
    })['~standard'],
  },
})

export const putSmsCampaignsCampaignIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateCampaignStatusSchema['~standard'] },
})

export const getWhatsappCampaignsHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'campaigns?': type(
        type({
          campaignName: type('string').describe('Name of the WhatsApp Campaign'),
          campaignStatus: type(
            "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
          ).describe('Status of the Whatsapp Campaign'),
          createdAt: type('string').describe(
            'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'errorReason?': type('string').describe(
            'Error Reason associated with the WhatsApp campaign sending',
          ),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the WhatsApp Campaign'),
          'invalidatedContacts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Count of invalidated contacts'),
          modifiedAt: type('string').describe(
            'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'readPercentage?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Read percentage of the the whatsapp campaign created'),
          scheduledAt: type('string').describe(
            'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
          ),
          'stats?': WhatsappCampStatsSchema,
          templateId: type('string').describe('Id of the WhatsApp template'),
        }),
      ).array(),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of WhatsApp campaigns retrieved'),
    })['~standard'],
  },
})

export const postWhatsappCampaignsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Name of the WhatsApp campaign creation'),
      recipients: type({
        'excludedListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List ids to exclude from the campaign'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          ),
        'segments?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          ),
      }).describe('Segment ids and List ids to include/exclude from campaign'),
      scheduledAt: type('string').describe(
        'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
      ),
      templateId: type('number.integer').describe(
        'Id of the WhatsApp template in **approved** state',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const getWhatsappCampaignsConfigHandler = defineHandler({
  response: {
    '~standard': type({
      'businessStatus?': type('string').describe(
        'Verification status information of the Business account',
      ),
      'phoneNumberNameStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
        'Status of the name associated with WhatsApp Phone number',
      ),
      'phoneNumberQuality?': type("'GREEN' | 'YELLOW' | 'RED'").describe(
        'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
      ),
      'sendingLimit?': type('string').describe('Sending limit of the WhatsApp account'),
      'whatsappBusinessAccountId?': type('string').describe('Id of the WhatsApp business account'),
      'whatsappBusinessAccountStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
        'Status information related to WhatsApp Api account',
      ),
    })['~standard'],
  },
})

export const postWhatsappCampaignsTemplateHandler = defineHandler({
  json: {
    '~standard': type({
      bodyText: type('string').describe(
        'Body of the template. **Maximum allowed characters are 1024**',
      ),
      category: type("'MARKETING' | 'UTILITY'").describe('Category of the template'),
      'headerText?': type('string').describe(
        'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
      ),
      language: type('string').describe(
        'Language of the template. For Example :\n**en** for English\n',
      ),
      'mediaUrl?': type('string').describe(
        'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
      ),
      name: type('string').describe('Name of the template'),
      'source?': type("'Automation' | 'Conversations'").describe('source of the template'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const getWhatsappCampaignsTemplateListHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'source?': "'Automation' | 'Conversations'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of whatsApp templates retrieved'),
      'templates?': type(
        type({
          category: type('string').describe('category of the template'),
          createdAt: type('string').describe(
            'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'errorReason?': type('string').describe('Error reason in the template creation'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the whatsApp template'),
          language: type('string').describe('Language in which template exists'),
          modifiedAt: type('string').describe(
            'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          name: type('string').describe('Name of the whatsApp template'),
          status: type('string').describe('Status of the whatsApp template'),
          type: type('string').describe('Type of the whatsApp template'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postWhatsappCampaignsTemplateApprovalTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      campaignName: type('string').describe('Name of the WhatsApp Campaign'),
      campaignStatus: type(
        "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
      ).describe('Status of the WhatsApp Campaign'),
      createdAt: type('string').describe(
        'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the WhatsApp Campaign'),
      modifiedAt: type('string').describe(
        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      'scheduledAt?': type('string').describe(
        'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
      ),
      recipients: type({
        'excludedLists?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of excluded list IDs'),
        'includedLists?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of included list IDs'),
        'segments?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of segment IDs'),
        'type?': type('string').describe('Type of recipients (list or segment)'),
      }).describe('Recipients of the WhatsApp Campaign'),
      senderNumber: type('string').describe('Sender of the WhatsApp Campaign'),
      'stats?': WhatsappCampStatsSchema,
      template: type({
        'body_variables?': type(VariablesItemsSchema)
          .array()
          .describe('array of variables item variables'),
        'button_type?': 'string',
        'category?': type('string').describe('description of the template'),
        'components?': type(type({ 'text?': 'string', 'type?': 'string' }))
          .array()
          .describe('array of component item objects'),
        'contains_button?': 'boolean',
        'display_header?': 'boolean',
        'header_type?': type('string').describe('type of header'),
        'header_variables?': type(VariablesItemsSchema)
          .array()
          .describe('array of variables item object'),
        'hide_footer?': 'boolean',
        'language?': type('string').describe('language of the template'),
        'name?': type('string').describe('name of the template'),
      }),
    })['~standard'],
  },
})

export const putWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'campaignName?': type('string').describe('Name of the campaign'),
      'campaignStatus?': type("'scheduled' | 'suspended'").describe('Status of the campaign'),
      'recipients?': type({
        'excludedListIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List ids to exclude from the campaign'),
        'listIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          ),
        'segments?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          ),
      }).describe('Segment ids and List ids to include/exclude from campaign'),
      'rescheduleFor?': type('string').describe(
        'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
      ),
    })['~standard'],
  },
})

export const deleteWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getCompaniesHandler = defineHandler({
  query: {
    '~standard': type({
      'filters[attributes.name]?': 'string',
      'linkedContactsIds?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'linkedDealsIds?': 'string',
      'modifiedSince?': 'string',
      'createdSince?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'sortBy?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'items?': type(CompanySchema).array().describe('List of companies'),
    }).describe('List of companies')['~standard'],
  },
})

export const postCompaniesHandler = defineHandler({
  json: {
    '~standard': type({
      'attributes?': type({}).describe('Attributes for company creation'),
      'countryCode?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Country code if phone_number is passed in attributes.'),
      'linkedContactsIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids to be linked with company'),
      'linkedDealsIds?': type('string[]').describe('Deal ids to be linked with company'),
      name: type('string').describe('Name of company'),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string').describe('Unique company id') }).describe(
      'Created company id',
    )['~standard'],
  },
})

export const postCompaniesImportHandler = defineHandler({
  form: {
    '~standard': type({
      'file?': type('File').describe(
        'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
      ),
      'mapping?': type({}).describe(
        'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'processId?': type('number.integer').describe('The ID of the import process'),
    })['~standard'],
  },
})

export const patchCompaniesLinkUnlinkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'linkContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids for contacts to be linked with company'),
      'linkDealsIds?': type('string[]').describe('Deal ids for deals to be linked with company'),
      'unlinkContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids for contacts to be unlinked from company'),
      'unlinkDealsIds?': type('string[]').describe(
        'Deal ids for deals to be unlinked from company',
      ),
    })['~standard'],
  },
})

export const getCompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CompanySchema['~standard'] },
})

export const deleteCompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'attributes?': type({}).describe('Attributes for company update'),
      'countryCode?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Country code if phone_number is passed in attributes.'),
      'linkedContactsIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe(
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        ),
      'linkedDealsIds?': type('string[]').describe(
        'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
      ),
      'name?': type('string').describe('Name of company'),
    })['~standard'],
  },
  response: { '~standard': CompanySchema['~standard'] },
})

export const postCrmAttributesHandler = defineHandler({
  json: {
    '~standard': type({
      attributeType: type(
        "'text' | 'user' | 'number' | 'single-select' | 'date' | 'boolean' | 'multi-choice'",
      ).describe('The type of attribute (must be one of the defined enums)'),
      'description?': type('string').describe('A description of the attribute'),
      label: type('string').describe(
        'The label for the attribute (max 50 characters, cannot be empty)',
      ),
      objectType: type("'companies' | 'deals'").describe(
        'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
      ),
      'optionsLabels?': type('string[]').describe(
        'Options for multi-choice or single-select attributes',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string').describe('Unique ID of the created attribute') })[
      '~standard'
    ],
  },
})

export const deleteCrmAttributesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCrmAttributesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'label?': type('string').describe('Attribute display label'),
      'optionsLabels?': type(
        type({
          key: type('string').describe('Internal option identifier'),
          value: type('string').describe('Display label for the option'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('Updated labels for selectable options'),
      'objectType?': type("'companies' | 'deals'").describe(
        'The type of object the attribute belongs to, it cannot be updated after creation',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const getCrmAttributesCompaniesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'internalName?': type('string').describe('Internal name of the attribute'),
        'attributeTypeName?': type('string').describe('Type of the attribute'),
        'label?': type('string').describe('Display label of the attribute'),
        'attributeOptions?': type(type({ 'key?': 'string', 'value?': 'string' }))
          .array()
          .describe('Options for single-select or multi-choice attributes'),
        'isRequired?': type('boolean').describe('Whether this attribute is required'),
        'isValueReadonly?': type('boolean').describe('Whether this attribute value is read-only'),
      }).describe('Company attribute details'),
    )
      .array()
      .describe('List of company attributes')['~standard'],
  },
})

export const getCrmAttributesDealsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'internalName?': type('string').describe('Internal name of the attribute'),
        'attributeTypeName?': type('string').describe('Type of the attribute'),
        'label?': type('string').describe('Display label of the attribute'),
        'attributeOptions?': type(type({ 'key?': 'string', 'value?': 'string' }))
          .array()
          .describe('Options for single-select or multi-choice attributes'),
        'isRequired?': type('boolean').describe('Whether this attribute is required'),
        'isValueReadonly?': type('boolean').describe('Whether this attribute value is read-only'),
      }).describe('Deal attribute details'),
    )
      .array()
      .describe('List of deal attributes')['~standard'],
  },
})

export const getCrmDealsHandler = defineHandler({
  query: {
    '~standard': type({
      'filters[attributes.deal_name]?': 'string',
      'filters[attributes.deal_owner]?': 'string',
      'filters[attributes.deal_stage]?': 'string',
      'filters[attributes.pipeline]?': 'string',
      'filters[linkedCompaniesIds]?': 'string',
      'filters[linkedContactsIds]?': 'string',
      'modifiedSince?': 'string',
      'createdSince?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'sortBy?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'items?': type(DealSchema).array().describe('List of deals') }).describe(
      'List of Deals',
    )['~standard'],
  },
})

export const postCrmDealsHandler = defineHandler({
  json: {
    '~standard': type({
      'attributes?': type({}).describe(
        'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
      ),
      'linkedCompaniesIds?': type('string[]').describe('Company ids to be linked with deal'),
      'linkedContactsIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids to be linked with deal'),
      name: type('string').describe('Name of deal'),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string').describe('Unique deal id') }).describe(
      'Created deal id',
    )['~standard'],
  },
})

export const postCrmDealsImportHandler = defineHandler({
  form: {
    '~standard': type({
      'file?': type('File').describe(
        'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
      ),
      'mapping?': type({}).describe(
        'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'processId?': type('number.integer').describe('The ID of the import process'),
    })['~standard'],
  },
})

export const patchCrmDealsLinkUnlinkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'linkCompanyIds?': type('string[]').describe('Company ids to be linked with deal'),
      'linkContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids for contacts to be linked with deal'),
      'unlinkCompanyIds?': type('string[]').describe('Company ids to be unlinked from deal'),
      'unlinkContactIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Contact ids for contacts to be unlinked from deal'),
    })['~standard'],
  },
})

export const getCrmDealsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DealSchema['~standard'] },
})

export const deleteCrmDealsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCrmDealsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'attributes?': type({}).describe(
        'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
      ),
      'linkedCompaniesIds?': type('string[]').describe(
        'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
      ),
      'linkedContactsIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe(
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        ),
      'name?': type('string').describe('Name of deal'),
    })['~standard'],
  },
})

export const getCrmFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'entity?': "'companies' | 'deals' | 'contacts'",
      'entityIds?': 'string',
      'dateFrom?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dateTo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': type(FileDataSchema).array().describe('List of files')['~standard'] },
})

export const postCrmFilesHandler = defineHandler({
  form: {
    '~standard': type({
      'companyId?': 'string',
      'contactId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'dealId?': 'string',
      file: type('File').describe('File data to create a file.'),
    })['~standard'],
  },
  response: { '~standard': FileDataSchema['~standard'] },
})

export const getCrmFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'fileUrl?': type('string').describe('A unique link to download the requested file.'),
    }).describe('Downloadable file link')['~standard'],
  },
})

export const deleteCrmFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getCrmFilesIdDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': FileDataSchema['~standard'] },
})

export const getCrmNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'entity?': "'companies' | 'deals' | 'contacts'",
      'entityIds?': 'string',
      'dateFrom?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dateTo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': type(NoteSchema).array().describe('List of notes')['~standard'] },
})

export const postCrmNotesHandler = defineHandler({
  json: { '~standard': NoteDataSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': type('string').describe('Unique note Id') }).describe(
      'Created Note ID',
    )['~standard'],
  },
})

export const getCrmNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NoteSchema['~standard'] },
})

export const deleteCrmNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCrmNotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': NoteDataSchema['~standard'] },
})

export const getCrmPipelineDetailsHandler = defineHandler({
  response: { '~standard': PipelineSchema['~standard'] },
})

export const getCrmPipelineDetailsAllHandler = defineHandler({
  response: { '~standard': PipelinesSchema['~standard'] },
})

export const getCrmPipelineDetailsPipelineIDHandler = defineHandler({
  param: { '~standard': type({ pipelineID: 'string' })['~standard'] },
  response: { '~standard': PipelinesSchema['~standard'] },
})

export const getCrmTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[type]?': 'string',
      'filter[status]?': "'done' | 'undone'",
      'filter[date]?': "'overdue' | 'today' | 'tomorrow' | 'week' | 'range'",
      'filter[assignTo]?': 'string',
      'filter[contacts]?': 'string',
      'filter[deals]?': 'string',
      'filter[companies]?': 'string',
      'dateFrom?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dateTo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'sortBy?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'items?': type(TaskSchema).array().describe('List of tasks') }).describe(
      'List of tasks',
    )['~standard'],
  },
})

export const postCrmTasksHandler = defineHandler({
  json: {
    '~standard': type({
      'assignToId?': type('string').describe(
        'To assign a task to a user you can use either the account email or ID.',
      ),
      'companiesIds?': type('string[]').describe('Companies ids for companies a task is linked to'),
      'contactsIds?': type('number.integer[]').describe(
        'Contact ids for contacts linked to this task',
      ),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Task due date and time'),
      'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
      'done?': type('boolean').describe('Task marked as done'),
      'duration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Duration of task in milliseconds [1 minute = 60000 ms]'),
      name: type('string').describe('Name of task'),
      'notes?': type('string').describe('Notes added to a task'),
      'reminder?': TaskReminderSchema,
      taskTypeId: type('string').describe('Id for type of task e.g Call / Email / Meeting etc.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string').describe('Unique task id') }).describe('Task Details')[
      '~standard'
    ],
  },
})

export const getCrmTasksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TaskSchema['~standard'] },
})

export const deleteCrmTasksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchCrmTasksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'assignToId?': type('string').describe(
        'To assign a task to a user you can use either the account email or ID.',
      ),
      'companiesIds?': type('string[]').describe('Companies ids for companies a task is linked to'),
      'contactsIds?': type('number.integer[]').describe(
        'Contact ids for contacts linked to this task',
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Task date/time'),
      'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
      'done?': type('boolean').describe('Task marked as done'),
      'duration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Duration of task in milliseconds [1 minute = 60000 ms]'),
      'name?': type('string').describe('Name of task'),
      'notes?': type('string').describe('Notes added to a task'),
      'reminder?': TaskReminderSchema,
      'taskTypeId?': type('string').describe('Id for type of task e.g Call / Email / Meeting etc.'),
    })['~standard'],
  },
})

export const getCrmTasktypesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'id?': type('string').describe('Id of task type'),
        'title?': type('string').describe('Title of task type'),
      }),
    )
      .array()
      .describe('List of task types')['~standard'],
  },
})

export const postWhatsappSendMessageHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        contactNumbers: type(
          type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
        )
          .array()
          .describe('List of phone numbers of the contacts'),
        'params?': type({}).describe(
          'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
        ),
        senderNumber: type('string').describe(
          'WhatsApp Number with country code. Example, 85264318721',
        ),
        templateId: type('number.integer').describe('ID of the template to send'),
      }),
    ).or(
      type({
        contactNumbers: type(
          type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
        )
          .array()
          .describe('List of phone numbers of the contacts'),
        senderNumber: type('string').describe(
          'WhatsApp Number with country code. Example, 85264318721',
        ),
        text: type('string').describe(
          'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({ messageId: type('string.uuid.v4').describe('messageId of sent message') })[
      '~standard'
    ],
  },
})

export const getWhatsappStatisticsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startDate?': 'string',
      'endDate?': 'string',
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'contactNumber?': 'string',
      'event?': "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'events?': type(
        type({
          'body?': type('string').describe(
            'Text of the reply (will be there only in case of `reply` event with text)',
          ),
          contactNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
          date: type('string').describe('UTC date-time on which the event has been generated'),
          event: type(
            "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
          ).describe('Event which occurred'),
          'mediaUrl?': type('string.url').describe(
            'Url of the media reply (will be there only in case of `reply` event with media)',
          ),
          messageId: type('string').describe('Message ID which generated the event'),
          'reason?': type('string').describe(
            'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
          ),
          senderNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSmtpBlockedContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'senders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'contacts?': type(
        type({
          blockedAt: type('string').describe(
            'Date when the contact was blocked or unsubscribed on',
          ),
          email: type('string.email').describe(
            'Email address of the blocked or unsubscribed contact',
          ),
          reason: type({
            'code?': type(
              "'unsubscribedViaMA' | 'unsubscribedViaEmail' | 'adminBlocked' | 'unsubscribedViaApi' | 'hardBounce' | 'contactFlaggedAsSpam'",
            ).describe(
              'Reason code for blocking / unsubscribing (This code is safe for comparison)',
            ),
            'message?': type('string').describe(
              'Reason for blocking / unsubscribing (This string is not safe for comparison)',
            ),
          }).describe('Reason for blocking / unsubscribing'),
          senderEmail: type('string.email').describe(
            'Sender email address of the blocked or unsubscribed contact',
          ),
        }),
      ).array(),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Count of blocked or unsubscribed contact'),
    })['~standard'],
  },
})

export const deleteSmtpBlockedContactsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
})

export const getSmtpBlockedDomainsHandler = defineHandler({
  response: {
    '~standard': type({
      domains: type(type('string').describe('name of blocked domain'))
        .array()
        .describe('List of all blocked domains'),
    })['~standard'],
  },
})

export const postSmtpBlockedDomainsHandler = defineHandler({
  json: {
    '~standard': type({ domain: type('string').describe('name of the domain to be blocked') })[
      '~standard'
    ],
  },
})

export const deleteSmtpBlockedDomainsDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
})

export const postSmtpDeleteHardbouncesHandler = defineHandler({
  json: {
    '~standard': type({
      'contactEmail?': type('string.email').describe('Target a specific email address'),
      'endDate?': type('string').describe(
        'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
      ),
      'startDate?': type('string').describe(
        'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
      ),
    })['~standard'],
  },
})

export const postSmtpEmailHandler = defineHandler({
  json: {
    '~standard': type({
      'attachment?': type(
        type({
          'content?': type('string')
            .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
            .describe('Base64-encoded attachment data'),
          'name?': type('string').describe(
            'Attachment filename. Required when `content` is provided.\n',
          ),
          'url?': type('string.url').describe(
            'Absolute URL of the attachment. Local file paths are not supported.\n',
          ),
        }),
      )
        .array()
        .describe(
          'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
        ),
      'batchId?': type('string').describe(
        'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
      ),
      'bcc?': type(
        type({
          'contactPixelTrackingConsent?': type('boolean').describe(
            'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
          ),
          email: type('string.email').describe('BCC recipient email address'),
          'name?': type('string').describe(
            'Display name of the BCC recipient. Maximum length is 70 characters.\n',
          ),
          'removeTrackingPixel?': type('boolean').describe(
            'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
          ),
        }),
      )
        .array()
        .describe(
          'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
        ),
      'cc?': type(
        type({
          'contactPixelTrackingConsent?': type('boolean').describe(
            'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
          ),
          email: type('string.email').describe('CC recipient email address'),
          'name?': type('string').describe(
            'Display name of the CC recipient. Maximum length is 70 characters.\n',
          ),
          'removeTrackingPixel?': type('boolean').describe(
            'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
          ),
        }),
      )
        .array()
        .describe(
          'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
        ),
      'headers?': type({ '[string]': 'unknown' }).describe(
        'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
      ),
      'htmlContent?': type('string').describe(
        'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
      ),
      'messageVersions?': type(
        type({
          'bcc?': type(
            type({
              'contactPixelTrackingConsent?': type('boolean').describe(
                'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              ),
              email: type('string.email').describe('BCC recipient email address'),
              'name?': type('string').describe(
                'Display name of the BCC recipient. Maximum length is 70 characters.\n',
              ),
              'removeTrackingPixel?': type('boolean').describe(
                'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
              ),
            }),
          )
            .array()
            .describe(
              'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            ),
          'cc?': type(
            type({
              'contactPixelTrackingConsent?': type('boolean').describe(
                'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              ),
              email: type('string.email').describe('CC recipient email address'),
              'name?': type('string').describe(
                'Display name of the CC recipient. Maximum length is 70 characters.\n',
              ),
              'removeTrackingPixel?': type('boolean').describe(
                'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
              ),
            }),
          )
            .array()
            .describe(
              'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            ),
          'htmlContent?': type('string').describe(
            'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
          ),
          'params?': type({ '[string]': 'unknown' }).describe(
            'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
          ),
          'replyTo?': type({
            email: type('string.email').describe('Email address in reply to'),
            'name?': type('string').describe(
              'Display name for the reply-to address. Maximum length is 70 characters.\n',
            ),
          }).describe(
            'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
          ),
          'subject?': type('string').describe('Email subject line for this message version\n'),
          'textContent?': type('string').describe(
            'Plain text body content of the email. Ignored when `templateId` is provided.\n',
          ),
          to: type(
            type({
              'contactPixelTrackingConsent?': type('boolean').describe(
                'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              ),
              email: type('string.email').describe('Email address of the recipient'),
              'name?': type('string').describe(
                'Display name of the recipient. Maximum length is 70 characters.\n',
              ),
              'removeTrackingPixel?': type('boolean').describe(
                'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
              ),
            }),
          )
            .array()
            .describe(
              'Array of recipient objects. Each object contains an email address and an optional display name.\n',
            ),
        }),
      )
        .array()
        .describe(
          'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
        ),
      'params?': type({ '[string]': 'unknown' }).describe(
        'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
      ),
      'replyTo?': type({
        email: type('string.email').describe('Email address in reply to'),
        'name?': type('string').describe(
          'Display name for the reply-to address. Maximum length is 70 characters.\n',
        ),
      }).describe(
        'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
      ),
      'scheduledAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
      ),
      'sender?': type({
        'email?': type('string.email').describe(
          'Sender email address. Required when `id` is not provided.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
          ),
        'name?': type('string').describe(
          'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
        ),
      }).describe(
        'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
      ),
      'subject?': type('string').describe(
        'Email subject line. Required when `templateId` is not provided.\n',
      ),
      'tags?': type('string[]').describe('Array of tags for categorizing and filtering emails'),
      'templateId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Template identifier'),
      'textContent?': type('string').describe(
        'Plain text body content of the email. Ignored when `templateId` is provided.\n',
      ),
      'to?': type(
        type({
          'contactPixelTrackingConsent?': type('boolean').describe(
            'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
          ),
          email: type('string.email').describe('Email address of the recipient'),
          'name?': type('string').describe(
            'Display name of the recipient. Maximum length is 70 characters.\n',
          ),
          'removeTrackingPixel?': type('boolean').describe(
            'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
          ),
        }),
      )
        .array()
        .describe(
          'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'messageId?': type('string').describe('Message ID of the transactional email sent'),
        'messageIds?': type(
          type('string').describe('Message ID for each version of the transactional email sent'),
        ).array(),
      }),
    ).or(
      type({
        'batchId?': type('string').describe(
          'Batch identifier for the scheduled transactional email',
        ),
        'messageId?': type('string').describe('Message ID of the transactional email scheduled'),
        'messageIds?': type(
          type('string').describe(
            'Message ID for each version of the transactional email scheduled',
          ),
        ).array(),
      }),
    )['~standard'],
  },
})

export const deleteSmtpEmailIdentifierHandler = defineHandler({
  param: { '~standard': type({ identifier: 'string' })['~standard'] },
})

export const getSmtpEmailStatusIdentifierHandler = defineHandler({
  param: { '~standard': type({ identifier: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort?': "'asc' | 'desc'",
      'status?': "'processed' | 'inProgress' | 'queued'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'batches?': type(
          type({
            createdAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Datetime on which the batch was scheduled'),
            scheduledAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Datetime for which the batch was scheduled'),
            status: type("'inProgress' | 'queued' | 'processed' | 'error'").describe(
              'Current status of the scheduled batch',
            ),
          }),
        ).array(),
        'count?': type('number.integer').describe('Total number of batches'),
      }),
    ).or(
      type({
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Datetime on which the email was scheduled'),
        scheduledAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Datetime for which the email was scheduled'),
        status: type("'inProgress' | 'queued' | 'processed' | 'error'").describe(
          'Current status of the scheduled email',
        ),
      }),
    )['~standard'],
  },
})

export const getSmtpEmailsHandler = defineHandler({
  query: {
    '~standard': type({
      'email?': 'string',
      'templateId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'messageId?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'sort?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Total number of transactional emails available on your account according to the passed filter',
        ),
      'transactionalEmails?': type(
        type({
          date: type('string').describe('Date on which transactional email was sent'),
          email: type('string.email').describe(
            'Email address to which transactional email has been sent',
          ),
          'from?': type('string.email').describe(
            'Email address of the sender from which the email was sent',
          ),
          messageId: type('string').describe('Message Id of the sent email'),
          subject: type('string').describe('Subject of the sent email'),
          'tags?': type('string[]').describe('Tags used for your email'),
          'templateId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the template'),
          uuid: type('string').describe('Unique id of the email sent to a particular contact'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSmtpEmailsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'attachmentCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Count of the attachments that were sent in the email'),
      'body?': type('string').describe(
        'Actual content of the transactional email that has been sent',
      ),
      date: type('string').describe('Date on which transactional email was sent'),
      email: type('string.email').describe(
        'Email address to which transactional email has been sent',
      ),
      events: type(
        type({
          name: type('string').describe('Name of the event that occurred on the sent email'),
          time: type('string').describe('Time at which the event occurred'),
        }),
      )
        .array()
        .describe('Series of events which occurred on the transactional email'),
      subject: type('string').describe('Subject of the sent email'),
      'templateId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the template'),
    })['~standard'],
  },
})

export const deleteSmtpLogIdentifierHandler = defineHandler({
  param: { '~standard': type({ identifier: 'string' })['~standard'] },
  query: { '~standard': type({ 'from_date?': 'string', 'to_date?': 'string' })['~standard'] },
})

export const getSmtpStatisticsAggregatedReportHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
      'tag?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'blocked?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of blocked contact emails for the timeframe'),
      'clicks?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of clicks for the timeframe'),
      'delivered?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of delivered emails for the timeframe'),
      'hardBounces?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of hardbounces for the timeframe'),
      'invalid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of invalid emails for the timeframe'),
      'opens?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of openings for the timeframe'),
      'range?': type('string').describe('Time frame of the report'),
      'requests?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of requests for the timeframe'),
      'softBounces?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of softbounces for the timeframe'),
      'spamReports?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of complaint (spam report) for the timeframe'),
      'uniqueClicks?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of unique clicks for the timeframe'),
      'uniqueOpens?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of unique openings for the timeframe'),
      'unsubscribed?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of unsubscribed emails for the timeframe'),
    })['~standard'],
  },
})

export const getSmtpStatisticsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startDate?': 'string',
      'endDate?': 'string',
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
      'email?': 'string.email',
      'event?':
        "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'spam' | 'requests' | 'opened' | 'clicks' | 'invalid' | 'deferred' | 'blocked' | 'unsubscribed' | 'error' | 'loadedByProxy'",
      'tags?': 'string',
      'messageId?': 'string',
      'templateId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'events?': type(
        type({
          date: type('string').describe('UTC date-time on which the event has been generated'),
          email: type('string.email').describe('Email address which generates the event'),
          event: type(
            "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'spam' | 'requests' | 'opened' | 'clicks' | 'invalid' | 'deferred' | 'blocked' | 'unsubscribed' | 'error' | 'loadedByProxy'",
          ).describe('Event which occurred'),
          'from?': type('string.email').describe('Sender email from which the emails are sent'),
          'ip?': type('string').describe(
            'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
          ),
          'link?': type('string').describe(
            'The link which is sent to the user (only available if the event is requests or opened or clicks)',
          ),
          messageId: type('string').describe('Message ID which generated the event'),
          'reason?': type('string').describe(
            'Reason of bounce (only available if the event is hardbounce or softbounce)',
          ),
          'subject?': type('string').describe('Subject of the event'),
          'tag?': type('string').describe('Tag of the email which generated the event'),
          'templateId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the template (only available if the email is template based)'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getSmtpStatisticsReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startDate?': 'string',
      'endDate?': 'string',
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
      'tag?': 'string',
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'reports?': type(
        type({
          blocked: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of blocked emails for the date'),
          clicks: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of clicks for the date'),
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the statistics'),
          delivered: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of delivered emails for the date'),
          hardBounces: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of hardbounces for the date'),
          invalid: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of invalid emails for the date'),
          opens: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of openings for the date'),
          requests: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of requests for the date'),
          softBounces: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of softbounces for the date'),
          spamReports: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of complaints (spam reports) for the date'),
          uniqueClicks: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of unique clicks for the date'),
          uniqueOpens: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of unique openings for the date'),
          unsubscribed: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of unsubscribed emails for the date'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSmtpTemplatePreviewHandler = defineHandler({
  json: { '~standard': type('unknown | unknown')['~standard'] },
  response: {
    '~standard': type({
      'fromEmail?': type('string').describe('Sender email address'),
      'fromName?': type('string').describe('Sender Name'),
      'html?': type('string').describe('Html content of the template'),
      'previewText?': type('string').describe('Preview text of the template'),
      'subject?': type('string').describe('subject of the template'),
      'usedFeedNames?': type(type('string').describe('feeds alias used in the template')).array(),
    })['~standard'],
  },
})

export const getSmtpTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'templateStatus?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
      'editorType?': "'richTextEditor'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Count of transactional email templates'),
      'templates?': type(GetSmtpTemplateOverviewSchema).array(),
    })['~standard'],
  },
})

export const postSmtpTemplatesHandler = defineHandler({
  json: {
    '~standard': type({
      'attachmentUrl?': type('string.url').describe(
        "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
      ),
      'htmlContent?': type('string').describe(
        'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
      ),
      'htmlUrl?': type('string.url').describe(
        'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
      ),
      'isActive?': type('boolean').describe(
        'Status of template. isActive = true means template is active and isActive = false means template is inactive',
      ),
      'replyTo?': type('string.email').describe(
        'Email on which campaign recipients will be able to reply to',
      ),
      sender: type({
        'email?': type('string.email').describe('Email of the sender'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
          ),
        'name?': type('string').describe(
          'Name of the sender. **If not passed, will be set to default**\n',
        ),
      }).describe(
        'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      ),
      subject: type('string').describe('Subject of the template'),
      'tag?': type('string').describe('Tag of the template'),
      templateName: type('string').describe('Name of the template'),
      'toField?': type('string').describe(
        'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    })['~standard'],
  },
})

export const getSmtpTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          type('string'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': GetSmtpTemplateOverviewSchema['~standard'] },
})

export const putSmtpTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          type('string'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'attachmentUrl?': type('string.url').describe(
        'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
      ),
      'htmlContent?': type('string').describe(
        '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
      ),
      'htmlUrl?': type('string.url').describe(
        '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
      ),
      'isActive?': type('boolean').describe(
        'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
      ),
      'replyTo?': type('string.email').describe(
        'Email on which campaign recipients will be able to reply to',
      ),
      'sender?': type({
        'email?': type('string.email').describe('Email of the sender'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
          ),
        'name?': type('string').describe('Name of the sender'),
      }).describe(
        'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      ),
      'subject?': type('string').describe('Subject of the email'),
      'tag?': type('string').describe('Tag of the template'),
      'templateName?': type('string').describe('Name of the template'),
      'toField?': type('string').describe(
        'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
      ),
    })['~standard'],
  },
})

export const deleteSmtpTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postSmtpTemplatesTemplateIdSendTestHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SendTestEmailSchema['~standard'] },
})

export const postTransactionalSMSSendHandler = defineHandler({
  json: { '~standard': SendTransacSmsSchema['~standard'] },
  response: {
    '~standard': type({
      messageId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postTransactionalSMSSmsHandler = defineHandler({
  json: { '~standard': SendTransacSmsSchema['~standard'] },
  response: {
    '~standard': type({
      messageId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      reference: 'string',
      'remainingCredits?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Remaining SMS credits of the user'),
      'smsCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe("Count of SMS's to send multiple text messages"),
      'usedCredits?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('SMS credits used per text message'),
    })['~standard'],
  },
})

export const getTransactionalSMSStatisticsAggregatedReportHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tag?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'accepted?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of accepted SMS for the timeframe'),
      'blocked?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of blocked contact for the timeframe'),
      'delivered?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of delivered SMS for the timeframe'),
      'hardBounces?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of hardbounces for the timeframe'),
      'range?': type('string').describe('Time frame of the report'),
      'rejected?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of rejected SMS for the timeframe'),
      'replied?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of answered SMS for the timeframe'),
      'requests?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of requests for the timeframe'),
      'skipped?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of skipped SMS for the timeframe'),
      'softBounces?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of softbounces for the timeframe'),
      'unsubscribed?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of unsubscription for the timeframe'),
    })['~standard'],
  },
})

export const getTransactionalSMSStatisticsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'startDate?': 'string',
      'endDate?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'phoneNumber?': 'string',
      'event?':
        "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'sent' | 'accepted' | 'unsubscription' | 'replies' | 'blocked' | 'rejected' | 'skipped'",
      'tags?': 'string',
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'events?': type(
        type({
          'date?': type('string').describe('UTC date-time on which the event has been generated'),
          'event?': type(
            "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'sent' | 'accepted' | 'unsubscription' | 'replies' | 'blocked' | 'rejected' | 'skipped'",
          ).describe('Event which occurred'),
          'messageId?': type('string').describe('Message ID which generated the event'),
          'phoneNumber?': type('string').describe('Phone number which has generated the event'),
          'reason?': type('string').describe(
            'Reason of bounce (only available if the event is hardbounce or softbounce)',
          ),
          'reply?': 'string',
          'tag?': type('string').describe('Tag of the SMS which generated the event'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTransactionalSMSStatisticsReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'startDate?': 'string',
      'endDate?': 'string',
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tag?': 'string',
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'reports?': type(
        type({
          'accepted?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of accepted SMS for the date'),
          'blocked?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of blocked contact for the date'),
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date for which statistics are retrieved'),
          'delivered?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of delivered SMS for the date'),
          'hardBounces?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of hardbounces for the date'),
          'rejected?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of rejected SMS for the date'),
          'replied?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of answered SMS for the date'),
          'requests?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of requests for the date'),
          'skipped?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of skipped SMS for the date'),
          'softBounces?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of softbounces for the date'),
          'unsubscribed?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of unsubscription for the date'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTransactionalSMSTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Count of transactional sms templates'),
      'templates?': type(
        type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the template'),
          'name?': type('string').describe('Name of the template'),
          'short_url_enabled?': type('boolean').describe('URL shortening is enabled'),
          'message?': type('string').describe('message content for the sms'),
          'compliance?': type({
            'compliance_toggle?': type('boolean').describe('US compliance is enabled.'),
            'organisation_prefix?': type('string').describe(
              'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
            ),
            'stop_keyword?': type('string').describe(
              'Instructions to unsubscribe from future communications. Must include STOP keyword.',
            ),
          }).describe('Manage US compliance'),
          'encryption?': type('boolean').describe('Enable Unicode encryption.'),
          'unicode_sms?': type('boolean').describe('Support unicode characters in the sms.'),
          'media_file?': type('string').describe('file name of the media.'),
          'media_file_size?': type('string').describe('file size in bytes.'),
          'media_url?': type('string').describe('URL of the image.'),
          'createdAt?': type('string').describe(
            'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
          'updatedAt?': type('string').describe(
            'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})
