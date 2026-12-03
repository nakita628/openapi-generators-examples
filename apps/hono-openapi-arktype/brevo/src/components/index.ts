import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorModelSchema = type({
  'code?': type('string').describe('Error code displayed in case of a failure'),
  message: type('string').describe('Readable message associated to the failure'),
}).configure({ ref: 'errorModel' })

export type ErrorModel = typeof ErrorModelSchema.infer

export const GetSsoTokenSchema = type({
  token: type('string').describe('Session token, it will remain valid for 15 days.'),
}).configure({ ref: 'getSsoToken' })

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
}).configure({ ref: 'customRoleRequest' })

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
}).configure({ ref: 'inviteuser' })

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
}).configure({ ref: 'getWebhook' })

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
})
  .describe("A contact's membership status in a single consent group.")
  .configure({ ref: 'ConsentGroupItem' })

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
}).configure({ ref: 'getContactDetails' })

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
}).configure({ ref: 'getContacts' })

export type GetContacts = typeof GetContactsSchema.infer

export const ContactErrorModelSchema = type({
  code: type(
    "'invalid_parameter' | 'missing_parameter' | 'document_not_found' | 'account_in_process' | 'duplicate_parameter' | 'method_not_allowed' | 'out_of_range'",
  ).describe('Error code displayed in case of a failure'),
  message: type('string').describe('Readable message associated to the failure'),
  'metadata?': type({}).describe('Additional information about the error'),
}).configure({ ref: 'contactErrorModel' })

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
}).configure({ ref: 'getFolder' })

export type GetFolder = typeof GetFolderSchema.infer

export const CreateUpdateFolderSchema = type({
  'name?': type('string').describe('Name of the folder'),
}).configure({ ref: 'createUpdateFolder' })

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
}).configure({ ref: 'getList' })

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
}).configure({ ref: 'getCampaignStats' })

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
}).configure({ ref: 'postContactInfo' })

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
})
  .describe('A consent group representing a category of contact opt-in/opt-out preferences.')
  .configure({ ref: 'ConsentGroup' })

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
})
  .describe('Paginated list of consent groups.')
  .configure({ ref: 'ConsentGroupsListResponse' })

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
})
  .describe('Request body for creating a consent group.')
  .configure({ ref: 'CreateConsentGroupRequest' })

export type CreateConsentGroupRequest = typeof CreateConsentGroupRequestSchema.infer

export const UpdateConsentGroupRequestSchema = type({
  'name?': type('string').describe('New name for the consent group (max 255 characters)'),
  'description?': type('string').describe('New description (max 500 characters)'),
  'signupMode?': type("'manual' | 'automatic'").describe('New signup mode'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('Request body for updating a consent group. At least one field must be provided.')
  .configure({ ref: 'UpdateConsentGroupRequest' })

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
})
  .describe('a Conversations message')
  .configure({ ref: 'ConversationsMessage' })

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
}).configure({ ref: 'getCategoryDetails' })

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
}).configure({ ref: 'getCouponCollection' })

export type GetCouponCollection = typeof GetCouponCollectionSchema.infer

export const ConversionSourceMetricsSchema = type({
  averageBasket: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  conversionSource:
    "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
  id: 'number',
  ordersCount: 'number',
  revenue: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'ConversionSourceMetrics' })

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
}).configure({ ref: 'order' })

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
})
  .describe('Specify the payment currency and amount.\n')
  .configure({ ref: 'cart' })

export type Cart = typeof CartSchema.infer

export const ConfigurationSchema = type({
  customSuccessUrl: type('string.url').describe('Absolute URL of the custom success page.\n'),
})
  .describe(
    'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
  )
  .configure({ ref: 'configuration' })

export type Configuration = typeof ConfigurationSchema.infer

export const NotificationSchema = type({
  channel: type("'email'").describe('Channel used to send the notifications.\n'),
  text: type('string').describe(
    'Use this field if you want to give more context to your contact about the payment request.\n',
  ),
})
  .describe(
    'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
  )
  .configure({ ref: 'notification' })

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
}).configure({ ref: 'getProductDetails' })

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
})
  .describe('Response containing a list of events and the total count for pagination')
  .configure({ ref: 'getEventsList' })

export type GetEventsList = typeof GetEventsListSchema.infer

export const BatchAcceptedResponseSchema = type({
  message: type('string').describe('Confirmation message indicating the batch was accepted'),
  count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of events queued for processing',
  ),
})
  .describe('Response returned when all events in the batch are accepted for async processing')
  .configure({ ref: 'batchAcceptedResponse' })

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
})
  .describe('Response returned when a batch of events is processed')
  .configure({ ref: 'batchEventsResponse' })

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
}).configure({ ref: 'balanceDefinition' })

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
}).configure({ ref: 'balanceLimit' })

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
})
  .describe('Represents a transaction involving a balance, including status and timestamps.')
  .configure({ ref: 'transaction' })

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
}).configure({ ref: 'loyaltyProgram' })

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
}).configure({ ref: 'redeem' })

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
})
  .export()
  .NodeResponseSchema.configure({ ref: 'nodeResponse' })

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
})
  .export()
  .ValueResponseSchema.configure({ ref: 'valueResponse' })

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
})
  .export()
  .RuleConditionResponseSchema.configure({ ref: 'ruleConditionResponse' })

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
}).configure({ ref: 'tierGroup' })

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
}).configure({ ref: 'tier' })

export type Tier = typeof TierSchema.infer

export const WalletPassInstallUrlSchema = type({
  url: type('string.url').describe(
    'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
  ),
}).configure({ ref: 'walletPassInstallUrl' })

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
}).configure({ ref: 'walletPassRedeemRequest' })

export type WalletPassRedeemRequest = typeof WalletPassRedeemRequestSchema.infer

export const WalletPassRedeemResponseSchema = type({
  message: type('string').describe('Human-readable confirmation message.'),
  success: type('boolean').describe('Indicates whether the scan/redemption was recorded.'),
}).configure({ ref: 'walletPassRedeemResponse' })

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
})
  .describe('An automation workflow as `GET /automation/workflows/{workflowId}` returns it')
  .configure({ ref: 'automationWorkflowDefinition' })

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
})
  .describe('An automation workflow as an editable body, returned with `format=request`')
  .configure({ ref: 'automationWorkflowEditable' })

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
})
  .describe(
    'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
  )
  .configure({ ref: 'automationChannelMetrics' })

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
}).configure({ ref: 'automationWorkflowMetrics' })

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
)
  .and(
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
  .configure({ ref: 'getExtendedCampaignOverview' })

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
}).configure({ ref: 'getCampaignRecipients' })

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
}).configure({ ref: 'getDeviceBrowserStats' })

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
}).configure({ ref: 'getExtendedCampaignStats' })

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
  .configure({ ref: 'abTestVersionClicks' })

export type AbTestVersionClicks = typeof AbTestVersionClicksSchema.infer

export const AbTestVersionStatsSchema = type({
  'Version A': type('string').describe('percentage of an event for version A'),
  'Version B': type('string').describe('percentage of an event for version B'),
})
  .describe('Percentage of a particular event for both versions')
  .configure({ ref: 'abTestVersionStats' })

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
}).configure({ ref: 'sendReport' })

export type SendReport = typeof SendReportSchema.infer

export const SendTestEmailSchema = type({
  'emailTo?': type(type('string.email').describe('Email addres of the recipient'))
    .array()
    .describe(
      'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
    ),
}).configure({ ref: 'sendTestEmail' })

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
}).configure({ ref: 'postSendFailed' })

export type PostSendFailed = typeof PostSendFailedSchema.infer

export const UpdateCampaignStatusSchema = type({
  'status?': type(
    "'suspended' | 'archive' | 'darchive' | 'sent' | 'queued' | 'replicate' | 'replicateTemplate' | 'cancel' | 'draft'",
  ).describe(
    'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
  ),
})
  .describe('Status of the campaign')
  .configure({ ref: 'updateCampaignStatus' })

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
}).configure({ ref: 'getSmsCampaignOverview' })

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
}).configure({ ref: 'getSmsCampaignStats' })

export type GetSmsCampaignStats = typeof GetSmsCampaignStatsSchema.infer

export const WhatsappCampStatsSchema = type({
  delivered: 'number.integer',
  notSent: 'number.integer',
  read: 'number.integer',
  sent: 'number.integer',
  unsubscribe: 'number.integer',
}).configure({ ref: 'WhatsappCampStats' })

export type WhatsappCampStats = typeof WhatsappCampStatsSchema.infer

export const VariablesItemsSchema = type({
  'datatype?': 'string',
  'default?': 'string',
  'name?': 'string',
}).configure({ ref: 'variablesItems' })

export type VariablesItems = typeof VariablesItemsSchema.infer

export const CompanySchema = type({
  'attributes?': type({}).describe('Company attributes with values'),
  'id?': type('string').describe('Unique company id'),
  'linkedContactsIds?': type('number.integer[]').describe(
    'Contact ids for contacts linked to this company',
  ),
  'linkedDealsIds?': type('string[]').describe('Deal ids for deals linked to this company'),
})
  .describe('Company Details')
  .configure({ ref: 'Company' })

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
})
  .describe('Deal Details')
  .configure({ ref: 'Deal' })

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
})
  .describe('File data that is uploaded')
  .configure({ ref: 'FileData' })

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
})
  .describe('Note Details')
  .configure({ ref: 'Note' })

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
})
  .describe('Note data to be saved')
  .configure({ ref: 'NoteData' })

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
})
  .describe('Pipeline details with stages')
  .configure({ ref: 'Pipeline' })

export type Pipeline = typeof PipelineSchema.infer

export const PipelinesSchema = type(PipelineSchema)
  .array()
  .describe('List of pipeline')
  .configure({ ref: 'Pipelines' })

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
})
  .describe('Task Details')
  .configure({ ref: 'Task' })

export type Task = typeof TaskSchema.infer

export const TaskReminderSchema = type({
  types: type("'email' | 'push'").array().describe('Type of task reminder e.g email, push'),
  unit: type("'minutes' | 'hours' | 'weeks' | 'days'").describe(
    'Unit of time before reminder is to be sent',
  ),
  value: type('number.integer').describe('Value of time unit before reminder is to be sent'),
})
  .describe('Task reminder date/time for a task')
  .configure({ ref: 'TaskReminder' })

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
}).configure({ ref: 'getSmtpTemplateOverview' })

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
)
  .and(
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
  .configure({ ref: 'sendTransacSms' })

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
      schema: resolver(
        type({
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
      ),
    },
  },
  description: 'bad request',
}
export const CustomRoleErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          code: type('string').describe('Error code.'),
          message: type('string').describe('Readable message associated to the failure.'),
          'role_id?': type('string').describe(
            'Existing role with the same permissions (`role_duplicate_privileges` only).',
          ),
        }),
      ),
    },
  },
  description: 'Error',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
  description: 'successfully created',
}
export const CreatedProcessIdResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
  description: 'process id created',
}
export const BatchEventsAcceptedResponse = {
  description: 'Batch accepted - all events have been added to the processing queue',
  content: {
    'application/json': {
      schema: resolver(BatchAcceptedResponseSchema),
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
      schema: resolver(BatchEventsResponseSchema),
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
      schema: resolver(BatchEventsResponseSchema),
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
