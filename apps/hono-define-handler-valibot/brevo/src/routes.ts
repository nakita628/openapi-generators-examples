import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorModelSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('Error code displayed in case of a failure'),
      v.metadata({ examples: ['method_not_allowed'] }),
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description('Readable message associated to the failure'),
    v.metadata({ examples: ['POST Method is not allowed on this path'] }),
  ),
})

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const GetSsoTokenSchema = v.object({
  token: v.pipe(
    v.string(),
    v.description('Session token, it will remain valid for 15 days.'),
    v.metadata({ examples: ['ede520dxxxxxxxxxxxx76d631fba2'] }),
  ),
})

export type GetSsoToken = v.InferOutput<typeof GetSsoTokenSchema>

export const CustomRoleRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('Name of the role. Must be unique in the organization.'),
    v.metadata({ examples: ['Campaign manager'] }),
  ),
  all_features_access: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Grant every feature available to the organization. When `true`, `privileges` is ignored.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  privileges: v.optional(
    v.pipe(
      v.array(
        v.object({
          feature: v.pipe(v.string(), v.metadata({ examples: ['email_campaigns'] })),
          permissions: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['create_edit_delete'] })),
          ),
        }),
      ),
      v.description(
        'Feature permissions of the role. Required when `all_features_access` is `false`. Features and permissions are the same as for inviting a user.',
      ),
    ),
  ),
})

export type CustomRoleRequest = v.InferOutput<typeof CustomRoleRequestSchema>

export const InviteuserSchema = v.object({
  all_features_access: v.pipe(
    v.union([v.literal(true), v.literal(false)]),
    v.description('All access to the features'),
    v.metadata({ examples: [true] }),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('Email address for the organization'),
    v.metadata({ examples: ['inviteuser@example.com'] }),
  ),
  privileges: v.array(
    v.pipe(
      v.partial(
        v.object({
          feature: v.pipe(
            v.picklist([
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
            ]),
            v.description('Feature name'),
            v.metadata({ examples: ['email_campaigns'] }),
          ),
          permissions: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.metadata({ examples: ["'create_edit_delete', 'send_schedule_suspend'"] }),
              ),
            ),
            v.description('Permissions for a given feature'),
          ),
        }),
      ),
      v.description('Privileges given to the user'),
      v.metadata({
        examples: [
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
  ),
})

export type Inviteuser = v.InferOutput<typeof InviteuserSchema>

export const GetWebhookSchema = v.object({
  auth: v.optional(
    v.pipe(
      v.object({}),
      v.description('Authentication header to be send with the webhook requests'),
      v.metadata({ examples: [{ token: 'test-auth-token1234', type: 'bearer' }] }),
    ),
  ),
  batched: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Batching configuration of the webhook, we send batched webhooks if its\ntrue'),
      v.metadata({ examples: [true] }),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description('Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2016-12-01T12:50:00Z'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description('Description of the webhook'),
    v.metadata({ examples: ['Webhook triggered on campaign openings'] }),
  ),
  events: v.array(
    v.pipe(
      v.string(),
      v.description('Events which will trigger the webhook when they occure'),
      v.metadata({ examples: ['opens,clicks'] }),
    ),
  ),
  headers: v.optional(
    v.array(
      v.pipe(
        v.object({}),
        v.description('Headers send with the requests to the webhook'),
        v.metadata({ examples: [{ key: 'cf-secret', value: 'test-header-value' }] }),
      ),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the webhook'),
    v.metadata({ examples: [654] }),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T13:15:00Z'] }),
  ),
  type: v.pipe(
    v.picklist(['marketing', 'transactional', 'inbound']),
    v.description('Type of webhook (marketing, transactional, or inbound)'),
    v.metadata({ examples: ['marketing'] }),
  ),
  domain: v.optional(
    v.pipe(
      v.string(),
      v.description('Inbound domain of the webhook, only returned for inbound type webhooks'),
      v.metadata({ examples: ['example.com'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('URL of the webhook'),
    v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
  ),
})

export type GetWebhook = v.InferOutput<typeof GetWebhookSchema>

export const ConsentGroupItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the consent group'),
      v.metadata({ examples: [42] }),
    ),
    status: v.pipe(
      v.picklist(['subscribed', 'unsubscribed']),
      v.description("The contact's subscription status within this consent group"),
      v.metadata({ examples: ['subscribed'] }),
    ),
  }),
  v.description("A contact's membership status in a single consent group."),
)

export type ConsentGroupItem = v.InferOutput<typeof ConsentGroupItemSchema>

export const GetContactDetailsSchema = v.object({
  attributes: v.pipe(
    v.partial(v.object({})),
    v.description('Set of attributes of the contact'),
    v.metadata({ examples: [{ email: 'joe@example.com', name: 'Joe' }] }),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description('Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email address of the contact for which you requested the details'),
      v.metadata({ examples: ['john.smith@example.com'] }),
    ),
  ),
  emailBlacklisted: v.pipe(
    v.boolean(),
    v.description('Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)'),
    v.metadata({ examples: [false] }),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the contact for which you requested the details'),
    v.metadata({ examples: [32] }),
  ),
  listIds: v.array(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('List(s) in which the contact is included'),
    ),
  ),
  listUnsubscribed: v.optional(
    v.array(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'List(s) in which the contact is included (only available if unsubscription per list is activated for the account)',
        ),
      ),
    ),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  smsBlacklisted: v.pipe(
    v.boolean(),
    v.description('Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted)'),
    v.metadata({ examples: [true] }),
  ),
  whatsappBlacklisted: v.pipe(
    v.boolean(),
    v.description(
      'Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted)',
    ),
    v.metadata({ examples: [false] }),
  ),
  consentGroups: v.optional(
    v.pipe(
      v.array(ConsentGroupItemSchema),
      v.description(
        'Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account.',
      ),
    ),
  ),
})

export type GetContactDetails = v.InferOutput<typeof GetContactDetailsSchema>

export const GetContactsSchema = v.object({
  contacts: v.array(GetContactDetailsSchema),
  count: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of contacts'),
    v.metadata({ examples: [17655] }),
  ),
})

export type GetContacts = v.InferOutput<typeof GetContactsSchema>

export const ContactErrorModelSchema = v.object({
  code: v.pipe(
    v.picklist([
      'invalid_parameter',
      'missing_parameter',
      'document_not_found',
      'account_in_process',
      'duplicate_parameter',
      'method_not_allowed',
      'out_of_range',
    ]),
    v.description('Error code displayed in case of a failure'),
    v.metadata({ examples: ['duplicate_parameter'] }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Readable message associated to the failure'),
    v.metadata({ examples: ['email is already associated with another Contact'] }),
  ),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description('Additional information about the error'),
      v.metadata({ examples: [{ duplicate_identifiers: ['email'] }] }),
    ),
  ),
})

export type ContactErrorModel = v.InferOutput<typeof ContactErrorModelSchema>

export const GetFolderSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the folder'),
    v.metadata({ examples: [2] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the folder'),
    v.metadata({ examples: ['Magento Customers'] }),
  ),
  totalBlacklisted: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of blacklisted contacts in the folder'),
    v.metadata({ examples: [32] }),
  ),
  totalSubscribers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of contacts in the folder'),
    v.metadata({ examples: [19777] }),
  ),
  uniqueSubscribers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unique contacts in the folder'),
    v.metadata({ examples: [16222] }),
  ),
})

export type GetFolder = v.InferOutput<typeof GetFolderSchema>

export const CreateUpdateFolderSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the folder'),
      v.metadata({ examples: ['Wordpress Contacts'] }),
    ),
  }),
)

export type CreateUpdateFolder = v.InferOutput<typeof CreateUpdateFolderSchema>

export const GetListSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the list'),
    v.metadata({ examples: [23] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the list'),
    v.metadata({ examples: ['Magento Customers - EN'] }),
  ),
  totalBlacklisted: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of blacklisted contacts in the list'),
    v.metadata({ examples: [13] }),
  ),
  totalSubscribers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of contacts in the list'),
    v.metadata({ examples: [1776] }),
  ),
  uniqueSubscribers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unique contacts in the list'),
    v.metadata({ examples: [1789] }),
  ),
})

export type GetList = v.InferOutput<typeof GetListSchema>

export const GetCampaignStatsSchema = v.object({
  appleMppOpens: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Numbers of times your email has been opened automatically through Apple MPP.'),
    v.metadata({ examples: [10] }),
  ),
  clickers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of total clicks for the campaign'),
    v.metadata({ examples: [2665] }),
  ),
  complaints: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of complaints (Spam reports) for the campaign'),
    v.metadata({ examples: [1] }),
  ),
  deferred: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of deferred emails for the campaign'),
      v.metadata({ examples: [30] }),
    ),
  ),
  delivered: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of delivered emails for the campaign'),
    v.metadata({ examples: [19765] }),
  ),
  estimatedViews: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails',
      ),
      v.metadata({ examples: [560] }),
    ),
  ),
  hardBounces: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of hard bounces for the campaign'),
    v.metadata({ examples: [87] }),
  ),
  listId: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'List Id of email campaign (only in case of get email campaign(s)(not for global stats))',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  opensRate: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description(
      'Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens.',
    ),
    v.metadata({ examples: [29.54] }),
  ),
  returnBounce: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of non-delivered campaigns for a particular campaign id.'),
      v.metadata({ examples: [5] }),
    ),
  ),
  sent: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of sent emails for the campaign'),
    v.metadata({ examples: [19887] }),
  ),
  softBounces: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of softbounce for the campaign'),
    v.metadata({ examples: [100] }),
  ),
  trackableViews: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Recipients without any privacy protection option enabled in their email email client',
    ),
    v.metadata({ examples: [5661] }),
  ),
  trackableViewsRate: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Rate of recipients without any privacy protection option enabled in their email client',
      ),
      v.metadata({ examples: [23.45] }),
    ),
  ),
  uniqueClicks: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unique clicks for the campaign'),
    v.metadata({ examples: [2300] }),
  ),
  uniqueViews: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unique openings for the campaign'),
    v.metadata({ examples: [7779] }),
  ),
  unsubscriptions: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unsubscription for the campaign'),
    v.metadata({ examples: [2] }),
  ),
  viewed: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of openings for the campaign'),
    v.metadata({ examples: [8999] }),
  ),
})

export type GetCampaignStats = v.InferOutput<typeof GetCampaignStatsSchema>

export const PostContactInfoSchema = v.object({
  contacts: v.partial(
    v.object({
      failure: v.union([
        v.array(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              "Email addresses which can not be imported/removed, could be already in/out list and/or doesn't exist",
            ),
            v.metadata({ examples: ['jeff32@example.com, jim56@example.com'] }),
          ),
        ),
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              "IDs which can not be imported/removed, could be already in/out list and/or doesn't exist",
            ),
            v.metadata({ examples: ['5, 6'] }),
          ),
        ),
      ]),
      processId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Id of the process created to remove contacts from list when user opts for "all" option.',
        ),
        v.metadata({ examples: [78] }),
      ),
      success: v.union([
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email addresses which are successfully imported/removed'),
            ),
          ),
          v.metadata({ examples: ['jeff32@example.com, jim56@example.com'] }),
        ),
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('IDs which are successfully imported/removed'),
            ),
          ),
          v.metadata({ examples: ['1, 2'] }),
        ),
      ]),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Displays the count of total number of contacts removed from list when user opts for "all" option.',
        ),
        v.metadata({ examples: [27] }),
      ),
    }),
  ),
})

export type PostContactInfo = v.InferOutput<typeof PostContactInfoSchema>

export const ConsentGroupSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the consent group'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Display name of the consent group'),
      v.metadata({ examples: ['Newsletter EU'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the consent group'),
        v.metadata({ examples: ['Consent group for EU newsletter subscribers'] }),
      ),
    ),
    signupMode: v.pipe(
      v.picklist(['manual', 'automatic']),
      v.description(
        'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
      ),
      v.metadata({ examples: ['manual'] }),
    ),
    contactsCount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of contacts currently in this consent group'),
      v.metadata({ examples: [1234] }),
    ),
    isDefault: v.pipe(
      v.boolean(),
      v.description('Whether this is a system-created default consent group'),
      v.metadata({ examples: [false] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
      v.metadata({ examples: ['2024-01-15T10:00:00Z'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      v.metadata({ examples: ['2024-06-01T08:30:00Z'] }),
    ),
  }),
  v.description('A consent group representing a category of contact opt-in/opt-out preferences.'),
)

export type ConsentGroup = v.InferOutput<typeof ConsentGroupSchema>

export const ConsentGroupsListResponseSchema = v.pipe(
  v.object({
    consentGroups: v.pipe(
      v.array(ConsentGroupSchema),
      v.description('List of consent groups matching the filter'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of consent groups matching the filter'),
      v.metadata({ examples: [5] }),
    ),
    limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum number of results returned'),
      v.metadata({ examples: [10] }),
    ),
    offset: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of results skipped'),
      v.metadata({ examples: [0] }),
    ),
  }),
  v.description('Paginated list of consent groups.'),
)

export type ConsentGroupsListResponse = v.InferOutput<typeof ConsentGroupsListResponseSchema>

export const CreateConsentGroupRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Unique name for the consent group (max 255 characters)'),
      v.metadata({ examples: ['Newsletter EU'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description (max 500 characters)'),
        v.metadata({ examples: ['Consent group for EU newsletter subscribers'] }),
      ),
    ),
    signupMode: v.pipe(
      v.picklist(['manual', 'automatic']),
      v.description(
        'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
      ),
      v.metadata({ examples: ['manual'] }),
    ),
    listIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time.',
        ),
      ),
    ),
  }),
  v.description('Request body for creating a consent group.'),
)

export type CreateConsentGroupRequest = v.InferOutput<typeof CreateConsentGroupRequestSchema>

export const UpdateConsentGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.string(),
          v.description('New name for the consent group (max 255 characters)'),
        ),
        description: v.pipe(v.string(), v.description('New description (max 500 characters)')),
        signupMode: v.pipe(v.picklist(['manual', 'automatic']), v.description('New signup mode')),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('Request body for updating a consent group. At least one field must be provided.'),
)

export type UpdateConsentGroupRequest = v.InferOutput<typeof UpdateConsentGroupRequestSchema>

export const ConversationsMessageSchema = v.pipe(
  v.partial(
    v.object({
      agentId: v.pipe(
        v.string(),
        v.description(
          'ID of the agent on whose behalf the message was sent (only in messages sent by an agent).',
        ),
        v.metadata({ examples: ['d9nKoegKSjmCtyK78'] }),
      ),
      agentName: v.pipe(
        v.string(),
        v.description(
          'Agent’s name as displayed to the visitor. Only in the messages sent by an agent.',
        ),
        v.metadata({ examples: ['Liz'] }),
      ),
      agentUserpic: v.pipe(
        v.string(),
        v.description('Only set if the agent has uploaded a profile picture.'),
        v.metadata({ examples: ['https://www.brevo.com/'] }),
      ),
      attachments: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the file.')),
              link: v.pipe(v.string(), v.description('The URL of the file.')),
              mimeType: v.pipe(v.string(), v.description('The MIME type of the file.')),
              isImage: v.pipe(v.boolean(), v.description('`true` for images.')),
              isSticker: v.pipe(v.boolean(), v.description('`true` for sticker files.')),
              isInline: v.pipe(v.boolean(), v.description('`true` for inline files.')),
              inlineId: v.pipe(v.string(), v.description('The ID of the inline file.')),
              size: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The size of the file in bytes.'),
              ),
              imageInfo: v.pipe(
                v.partial(
                  v.object({
                    width: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('Width of the image in pixels.'),
                    ),
                    height: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('Height of the image in pixels.'),
                    ),
                    previewLink: v.pipe(v.string(), v.description('URL of the image preview.')),
                  }),
                ),
                v.description('Image information (only present for image files).'),
              ),
              isAllowedFileType: v.pipe(
                v.boolean(),
                v.description('Whether the file extension is allowed for download.'),
              ),
            }),
          ),
        ),
        v.description('An array of file attachments.'),
      ),
      bcc: v.pipe(
        v.array(v.partial(v.object({ email: v.string(), name: v.string() }))),
        v.description(
          'An array containing details of the blind carbon copy (BCC) recipients (applicable only to messages in email threads).',
        ),
      ),
      cc: v.pipe(
        v.array(v.partial(v.object({ email: v.string(), name: v.string() }))),
        v.description(
          'An array containing details of the carbon copy (CC) recipients (applicable only to messages in email threads).',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('Timestamp in milliseconds.'),
        v.metadata({ examples: [1470222622433] }),
      ),
      file: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the file.'),
            v.metadata({ examples: ['conversations.png'] }),
          ),
          link: v.pipe(
            v.string(),
            v.description('URL of the file.'),
            v.metadata({
              examples: ['https://ucarecdn.com/cee5c10c-8302-45c1-b1fb-43860ca941a9/'],
            }),
          ),
          mimeType: v.pipe(v.string(), v.description('MIME type of the file.')),
          isImage: v.pipe(
            v.boolean(),
            v.description('Whether the file is an image.'),
            v.metadata({ examples: [true] }),
          ),
          isSticker: v.pipe(v.boolean(), v.description('Whether the file is a sticker.')),
          isInline: v.pipe(v.boolean(), v.description('Whether the file is inline.')),
          inlineId: v.pipe(v.string(), v.description('The ID of the inline file.')),
          size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('Size in bytes.'),
            v.metadata({ examples: [15538] }),
          ),
          imageInfo: v.pipe(
            v.partial(
              v.object({
                width: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('Width of the image in pixels.'),
                  v.metadata({ examples: [1129] }),
                ),
                height: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('Height of the image in pixels.'),
                  v.metadata({ examples: [525] }),
                ),
                previewLink: v.pipe(
                  v.string(),
                  v.description('URL of the image preview.'),
                  v.metadata({
                    examples: [
                      'https://ucarecdn.com/03cd56cd-1de9-4f65-996d-08afdf27fa1b/-/preview/800x800/-/quality/better/',
                    ],
                  }),
                ),
              }),
            ),
            v.description('Image info, present when the file is an image.'),
          ),
          isAllowedFileType: v.pipe(
            v.boolean(),
            v.description('Whether the file extension is allowed for download.'),
          ),
        }),
      ),
      forwardedToSourceStatus: v.pipe(
        v.partial(v.object({ error: v.string(), isSuccess: v.boolean() })),
        v.description('Status of the message forwarding to the source.'),
      ),
      from: v.pipe(
        v.partial(v.object({ email: v.string(), name: v.string() })),
        v.description(
          'An object containing details about the email sender (applicable only to messages in email threads).',
        ),
      ),
      html: v.pipe(
        v.string(),
        v.description('The HTML content of the message.'),
        v.metadata({ examples: ['Good morning!<br>How can I help you?'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Message ID. It can be used for further manipulations with the message.'),
        v.metadata({ examples: ['eYBEm3gq3zc5ayE2g'] }),
      ),
      integrations: v.pipe(v.object({}), v.description('Integration details.')),
      isBot: v.pipe(
        v.boolean(),
        v.description('`true` for automated messages generated by an AI bot.'),
      ),
      isMissed: v.pipe(
        v.boolean(),
        v.description('`true` for missed and offline messages.'),
        v.metadata({ examples: [false] }),
      ),
      isMissedByVisitor: v.pipe(
        v.boolean(),
        v.description('`true` for unread agent’s messages in finished chats.'),
        v.metadata({ examples: [false] }),
      ),
      isPushed: v.pipe(
        v.boolean(),
        v.description('`true` for pushed messages'),
        v.metadata({ examples: [true] }),
      ),
      isTrigger: v.pipe(
        v.boolean(),
        v.description(
          '`true` for automatic messages from “Targeted chats & triggers” and API (https://developers.brevo.com/docs/javascript-api-reference#sendautomessage)',
        ),
        v.metadata({ examples: [false] }),
      ),
      rawUnsafeHtml: v.pipe(
        v.string(),
        v.description('Unescaped HTML content of the message (may include unsafe HTML).'),
        v.metadata({ examples: ['Good morning!<br>How can I help you?'] }),
      ),
      receivedFrom: v.pipe(
        v.string(),
        v.description(
          'In two-way integrations, messages sent via REST API can be marked with receivedFrom property and then filtered out when received in a webhook to avoid infinite loop.',
        ),
        v.metadata({ examples: ['SuperAwesomeHelpdesk'] }),
      ),
      replyTo: v.pipe(
        v.partial(v.object({ email: v.string(), name: v.string() })),
        v.description(
          'An object containing details of the reply-to email address (applicable only to messages in email threads).',
        ),
      ),
      sourceMessageId: v.pipe(
        v.string(),
        v.description('The ID of the message assigned by the integration source.'),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'The subject line of the email message (only for messages sent to email threads).',
        ),
        v.metadata({ examples: ['Invitation to a meeting'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('Message text or name of the attached file'),
        v.metadata({ examples: ['Good morning! How can I help you?'] }),
      ),
      to: v.pipe(
        v.array(v.partial(v.object({ email: v.string(), name: v.string() }))),
        v.description(
          'An array containing details of the recipients (applicable only to messages in email threads).',
        ),
      ),
      type: v.pipe(
        v.picklist(['agent', 'visitor']),
        v.description('`"agent"` for agents’ messages, `"visitor"` for visitors’ messages.'),
        v.metadata({ examples: ['agent'] }),
      ),
      isSentViaJsApi: v.pipe(
        v.boolean(),
        v.description('‘`true` if the message was sent via JavaScript API.’'),
      ),
      messageType: v.pipe(
        v.string(),
        v.description('The type of message content (e.g. for integration-specific message types).'),
      ),
      isForward: v.pipe(
        v.boolean(),
        v.description('‘`true` if the message is a forwarded message.’'),
      ),
      source: v.pipe(v.object({}), v.description('Source information for the message.')),
      visitorId: v.pipe(
        v.string(),
        v.description('visitor’s ID'),
        v.metadata({ examples: ['kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg'] }),
      ),
    }),
  ),
  v.description('a Conversations message'),
)

export type ConversationsMessage = v.InferOutput<typeof ConversationsMessageSchema>

export const GetCategoryDetailsSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.description('Creation UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('Category ID for which you requested the details'),
    v.metadata({ examples: ['C11'] }),
  ),
  isDeleted: v.pipe(
    v.boolean(),
    v.description("category deleted from the shop's database"),
    v.metadata({ examples: [true] }),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Last modification UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the category for which you requested the details'),
    v.metadata({ examples: ['Electronics'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('URL to the category'),
      v.metadata({ examples: ['http://mydomain.com/category/clothing'] }),
    ),
  ),
})

export type GetCategoryDetails = v.InferOutput<typeof GetCategoryDetailsSchema>

export const GetCouponCollectionSchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Datetime on which the collection was created.'),
    v.metadata({ examples: ['2023-01-06T05:03:47.053000000Z'] }),
  ),
  defaultCoupon: v.pipe(
    v.string(),
    v.description('The default coupon of the collection.'),
    v.metadata({ examples: ['10 OFF'] }),
  ),
  expirationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date for the coupon collection in RFC3339 format.'),
      v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
    v.description('The id of the collection.'),
    v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the collection.'),
    v.metadata({ examples: ['SummerPromotions'] }),
  ),
  remainingCoupons: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of coupons that have not been sent yet.'),
    v.metadata({ examples: [5000] }),
  ),
  remainingCouponsAlert: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If present, an email notification is going to be sent when the total number of available coupons falls below the defined threshold.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  remainingDaysAlert: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If present, an email notification is going to be sent the defined amount of days before to the expiration date.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  totalCoupons: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Total number of coupons in the collection.'),
    v.metadata({ examples: [10000] }),
  ),
})

export type GetCouponCollection = v.InferOutput<typeof GetCouponCollectionSchema>

export const ConversionSourceMetricsSchema = v.object({
  averageBasket: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  conversionSource: v.picklist([
    'email_campaign',
    'sms_campaign',
    'automation_workflow_email',
    'automation_workflow_sms',
  ]),
  id: v.number(),
  ordersCount: v.number(),
  revenue: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
})

export type ConversionSourceMetrics = v.InferOutput<typeof ConversionSourceMetricsSchema>

export const OrderSchema = v.object({
  amount: v.pipe(
    v.number(),
    v.description(
      'Total amount of the order, including all shipping expenses, tax and the price of items.',
    ),
    v.metadata({ examples: [308.42] }),
  ),
  billing: v.optional(
    v.pipe(
      v.partial(
        v.object({
          address: v.pipe(
            v.string(),
            v.description('Full billing address.'),
            v.metadata({ examples: ['15 Somewhere Road, Brynmenyn'] }),
          ),
          city: v.pipe(
            v.string(),
            v.description('Exact city of the address.'),
            v.metadata({ examples: ['Basel'] }),
          ),
          country: v.pipe(
            v.string(),
            v.description('Billing country name.'),
            v.metadata({ examples: ['Canada'] }),
          ),
          countryCode: v.pipe(
            v.string(),
            v.description('Billing country 2-letter ISO code.'),
            v.metadata({ examples: ['CA'] }),
          ),
          paymentMethod: v.pipe(
            v.string(),
            v.description('How the visitor will pay for the item(s), e.g. paypal, check, etc.'),
            v.metadata({ examples: ['PayPal'] }),
          ),
          phone: v.pipe(
            v.string(),
            v.description('Billing phone number.'),
            v.metadata({ examples: ['01559 032133'] }),
          ),
          postCode: v.pipe(
            v.string(),
            v.description('Postcode for delivery and billing.'),
            v.metadata({ examples: ['4052'] }),
          ),
          region: v.pipe(
            v.string(),
            v.description('Exact region (state/province) for delivery and billing.'),
            v.metadata({ examples: ['Northwestern Switzerland'] }),
          ),
        }),
      ),
      v.description('Billing details of an order.'),
    ),
  ),
  coupons: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Coupons applied to the order. Stored case insensitive.'),
      v.metadata({ examples: [['EASTER15OFF']] }),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description(
      'Event occurrence UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when order is actually created.',
    ),
    v.metadata({ examples: ['2021-07-29T20:59:23.383Z'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique ID of the order.'),
    v.metadata({ examples: ['14'] }),
  ),
  identifiers: v.optional(
    v.pipe(
      v.partial(
        v.object({
          email_id: v.pipe(
            v.string(),
            v.description('Email of the contact associated with the order'),
            v.metadata({ examples: ['example@brevo.com'] }),
          ),
          ext_id: v.pipe(
            v.string(),
            v.description('ext_id associated with the order'),
            v.metadata({ examples: ['ext_id_1'] }),
          ),
          loyalty_subscription_id: v.pipe(
            v.string(),
            v.description('loyalty_subscription_id associated with the order'),
            v.metadata({ examples: ['loyalty_id_1'] }),
          ),
          phone_id: v.pipe(
            v.string(),
            v.description('Phone number of the contact associated with the order'),
            v.metadata({ examples: ['01559 032133'] }),
          ),
        }),
      ),
      v.description('Identifies the contact associated with the order.'),
    ),
  ),
  metaInfo: v.optional(
    v.pipe(
      v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer()), v.boolean()])),
      v.description(
        'Meta data of order to store additional detail such as custom message, customer type, source.',
      ),
      v.metadata({
        examples: [
          {
            customer_loyalty_tier: 'Gold',
            gift_message: 'Happy Birthday!',
            order_source: 'Website',
          },
        ],
      }),
    ),
  ),
  products: v.array(
    v.pipe(
      v.object({
        price: v.pipe(
          v.number(),
          v.description('The price of a unit of product'),
          v.metadata({ examples: [99.99] }),
        ),
        productId: v.pipe(
          v.string(),
          v.description('ID of the product.'),
          v.metadata({ examples: ['P1'] }),
        ),
        variantId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product ID of the red color shirts.'),
            v.metadata({ examples: ['P100'] }),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**Required if quantityFloat is empty.**\n\nNumber of product units added to the cart (whole numbers only, e.g., 10)\n',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        quantityFloat: v.optional(
          v.pipe(
            v.number(),
            v.description(
              '**Required if quantity is empty.**\n\nNumber of product units added to the cart(supports decimals, e.g., 20.52)\n',
            ),
            v.metadata({ examples: [20.52] }),
          ),
        ),
      }),
      v.description('Details for the Products in an order.'),
    ),
  ),
  status: v.pipe(
    v.string(),
    v.description('State of the order.'),
    v.metadata({ examples: ['completed'] }),
  ),
  storeId: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of store where the order is placed'),
      v.metadata({ examples: ['ST-21'] }),
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.description(
      'Event updated UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when the status of the order is actually changed/updated.',
    ),
    v.metadata({ examples: ['2021-07-30T10:59:23.383Z'] }),
  ),
})

export type Order = v.InferOutput<typeof OrderSchema>

export const CartSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.literal('EUR'),
      v.description('Currency code for the payment amount.\n'),
      v.metadata({ examples: ['EUR'] }),
    ),
    specificAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Payment amount, in cents. e.g. if you want to request €12.00, then the amount in cents is 1200.\n',
      ),
      v.metadata({ examples: [1200] }),
    ),
  }),
  v.description('Specify the payment currency and amount.\n'),
)

export type Cart = v.InferOutput<typeof CartSchema>

export const ConfigurationSchema = v.pipe(
  v.object({
    customSuccessUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Absolute URL of the custom success page.\n'),
      v.metadata({ examples: ['https://my-company.com/payment-success'] }),
    ),
  }),
  v.description(
    'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
  ),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const NotificationSchema = v.pipe(
  v.object({
    channel: v.pipe(
      v.literal('email'),
      v.description('Channel used to send the notifications.\n'),
      v.metadata({ examples: ['email'] }),
    ),
    text: v.pipe(
      v.string(),
      v.description(
        'Use this field if you want to give more context to your contact about the payment request.\n',
      ),
      v.metadata({ examples: ['Please pay for your yoga class.'] }),
    ),
  }),
  v.description(
    'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
  ),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const GetProductDetailsSchema = v.object({
  brand: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Brand of the product'),
      v.metadata({ examples: ['Adidas'] }),
    ),
  ),
  categories: v.optional(
    v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description('Creation UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description('Description of the product'),
      v.metadata({ examples: ['Shoes for sports'] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('Product ID for which you requested the details'),
    v.metadata({ examples: ['P11'] }),
  ),
  imageUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('Absolute URL to the cover image of the product'),
      v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
    ),
  ),
  isDeleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Product deleted from the shop's database but not from Brevo"),
      v.metadata({ examples: [true] }),
    ),
  ),
  metaInfo: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Meta data of product such as description, vendor, producer, stock level, etc.',
      ),
      v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
    ),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Last modification UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the product for which you requested the details'),
    v.metadata({ examples: ['Iphone 11'] }),
  ),
  parentId: v.optional(v.pipe(v.string(), v.description('Parent product id of the product'))),
  price: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Price of the product'),
    ),
  ),
  alternativePrice: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Alternative price of the product'),
    ),
  ),
  s3Original: v.optional(v.pipe(v.string(), v.description('S3 url of original image'))),
  s3ThumbAnalytics: v.pipe(
    v.string(),
    v.description('S3 thumbnail url of original image in 120x120 dimension for analytics section'),
  ),
  s3ThumbEditor: v.pipe(
    v.string(),
    v.description('S3 thumbnail url of original image in 600x400 dimension for editor section'),
  ),
  sku: v.optional(v.pipe(v.string(), v.description('Product identifier from the shop'))),
  stock: v.optional(
    v.pipe(
      v.number(),
      v.description("Current stock value of the product from the shop's database"),
      v.metadata({ examples: [100] }),
    ),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('URL to the product'),
      v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
    ),
  ),
})

export type GetProductDetails = v.InferOutput<typeof GetProductDetailsSchema>

export const GetEventsListSchema = v.pipe(
  v.object({
    events: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              contact_id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Contact ID associated with the event'),
              ),
              event_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date and time of the event'),
              ),
              event_name: v.pipe(v.string(), v.description('Name of the event')),
              event_filter_id: v.pipe(v.string(), v.description('Filter ID of the event')),
              object_type: v.pipe(
                v.string(),
                v.description('Object type associated with the event'),
              ),
              event_properties: v.pipe(v.any(), v.description('Event-level custom properties')),
              contact_properties: v.pipe(
                v.any(),
                v.description('Contact-level properties at time of event'),
              ),
            }),
          ),
        ),
        v.description('List of matching events ordered by event_date descending'),
      ),
    ),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total count of events matching the filters (use for pagination)'),
    ),
  }),
  v.description('Response containing a list of events and the total count for pagination'),
)

export type GetEventsList = v.InferOutput<typeof GetEventsListSchema>

export const BatchAcceptedResponseSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Confirmation message indicating the batch was accepted'),
      v.metadata({
        examples: ['Batch accepted. Valid events have been added to the processing queue.'],
      }),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of events queued for processing'),
      v.metadata({ examples: [7] }),
    ),
  }),
  v.description('Response returned when all events in the batch are accepted for async processing'),
)

export type BatchAcceptedResponse = v.InferOutput<typeof BatchAcceptedResponseSchema>

export const BatchEventsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(v.string(), v.description('Status of the batch request')),
    total_events: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of events submitted in the batch'),
    ),
    successful_events: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of events that were successfully processed'),
    ),
    failed_events: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of events that failed to be processed'),
    ),
    errors: v.pipe(
      v.array(
        v.partial(
          v.object({
            eventIndex: v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('Index positions (0-based) of the events that caused the error'),
            ),
            message: v.pipe(v.string(), v.description('Description of the error')),
          }),
        ),
      ),
      v.description('List of errors for the failed events'),
    ),
  }),
  v.description('Response returned when a batch of events is processed'),
)

export type BatchEventsResponse = v.InferOutput<typeof BatchEventsResponseSchema>

export const BalanceDefinitionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the balance definition.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the balance definition.')),
    description: v.pipe(v.string(), v.description('Short description of the balance definition.')),
    imageRef: v.pipe(v.pipe(v.string(), v.url()), v.description('Optional image reference URL.')),
    meta: v.pipe(
      v.record(v.string(), v.any()),
      v.description('Additional metadata for the balance definition.'),
    ),
    unit: v.pipe(
      v.picklist([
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
      ]),
      v.description('Unit of balance measurement.'),
    ),
    minAmount: v.pipe(v.number(), v.description('Minimum allowable balance.')),
    maxAmount: v.pipe(v.number(), v.description('Maximum allowable balance.')),
    maxCreditAmountLimit: v.pipe(
      v.number(),
      v.description('Maximum credit allowed per operation.'),
    ),
    maxDebitAmountLimit: v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
    balanceOptionAmountOvertakingStrategy: v.pipe(
      v.picklist(['strict', 'partial']),
      v.description(
        'Partial enables partial credit of balance if maximum balance limit is reached. Strict enables rejection of a transaction if it will breach the max balance limit.',
      ),
    ),
    balanceOptionCreditRounding: v.pipe(
      v.picklist(['lower', 'upper', 'natural']),
      v.description('Rounding strategy for credit transactions.'),
    ),
    balanceOptionDebitRounding: v.pipe(
      v.picklist(['lower', 'upper', 'natural']),
      v.description('Rounding strategy for debit transactions.'),
    ),
    balanceAvailabilityDurationValue: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of time units before the balance expires.'),
    ),
    balanceAvailabilityDurationUnit: v.pipe(
      v.picklist(['day', 'week', 'month', 'year']),
      v.description('Unit of time for the balance availability duration.'),
    ),
    balanceAvailabilityDurationModifier: v.pipe(
      v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
      v.description(
        'Modifier for balance availability duration. startOfPeriod causes expiry at the start of the period, endOfPeriod at the end. noModification uses the exact duration from the credit date.',
      ),
    ),
    balanceExpirationDate: v.pipe(
      v.string(),
      v.description(
        'Fixed expiration date in dd/mm format. The balance expires when this date next appears in the calendar. Only one of balanceExpirationDate or balance availability duration fields can be used.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of balance definition creation.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the last update.'),
    ),
    deletedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of balance definition deletion (nullable).'),
    ),
  }),
)

export type BalanceDefinition = v.InferOutput<typeof BalanceDefinitionSchema>

export const BalanceLimitSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the balance limit.'),
    ),
    balanceDefinitionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Balance definition ID.'),
    ),
    transactionType: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description('Specifies whether the limit applies to credit or debit transactions.'),
    ),
    constraintType: v.pipe(
      v.picklist(['transaction', 'amount']),
      v.description('Defines the type of constraint (transaction count or amount).'),
    ),
    durationValue: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of time units the balance limit applies to.'),
    ),
    durationUnit: v.pipe(
      v.picklist(['hour', 'day', 'week', 'month', 'year']),
      v.description('Time unit for the balance limit.'),
    ),
    value: v.pipe(
      v.number(),
      v.description('The maximum allowed value for the defined constraint.'),
    ),
    slidingSchedule: v.pipe(
      v.boolean(),
      v.description('Indicates if the limit resets periodically based on a sliding schedule.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the balance limit was created.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the last update to the balance limit.'),
    ),
  }),
)

export type BalanceLimit = v.InferOutput<typeof BalanceLimitSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier (UUID) of the transaction.'),
      ),
      amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The transaction amount.'),
      ),
      balance: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          "The contact's total balance for this balance definition after the transaction was applied. Only returned when the transaction actually updated the balance (i.e. it was completed or auto-completed).",
        ),
      ),
      transactionType: v.pipe(
        v.picklist(['credit', 'debit']),
        v.description('The type of the transaction.'),
      ),
      meta: v.pipe(v.any(), v.description('Optional metadata associated with the transaction.')),
      status: v.pipe(
        v.picklist(['draft', 'completed', 'rejected', 'cancelled', 'expired']),
        v.description('The current status of the transaction.'),
      ),
      loyaltyProgramId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier (UUID) of the associated loyalty program.'),
      ),
      balanceDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier (UUID) of the associated balance definition.'),
      ),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the contact associated with the transaction.'),
      ),
      eventTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Optional timestamp indicating when the transaction event occurred (ISO 8601 format).',
        ),
      ),
      rejectReason: v.pipe(
        v.string(),
        v.description('Reason for rejection if the transaction was declined (nullable).'),
      ),
      rejectedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the transaction was rejected (nullable).'),
      ),
      expirationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiry date of the transaction (nullable).'),
      ),
      completedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the transaction was completed (nullable).'),
      ),
      cancelledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the transaction was canceled (nullable).'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the transaction was created.'),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the transaction was last updated.'),
      ),
    }),
  ),
  v.description('Represents a transaction involving a balance, including status and timestamps.'),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const LoyaltyProgramSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Loyalty Program unique identifier.'),
    ),
    name: v.pipe(v.string(), v.description('Loyalty Program name.')),
    description: v.pipe(v.string(), v.description('Loyalty Program description.')),
    meta: v.pipe(v.record(v.string(), v.any()), v.description('Loyalty Program metadata.')),
    state: v.pipe(
      v.picklist(['inactive', 'active', 'draft']),
      v.description('Current state of the loyalty program.'),
    ),
    subscriptionPoolId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Loyalty Program subscription pool ID.'),
    ),
    subscriptionGeneratorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Loyalty Program subscription generator ID.'),
    ),
    pattern: v.pipe(v.string(), v.description('Subscription code pattern.')),
    codeCount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of available subscription codes.'),
    ),
    documentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Associated document identifier.'),
    ),
    birthdayAttribute: v.pipe(
      v.string(),
      v.description('Contact attribute name used for birthday tracking.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the loyalty program was created.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the loyalty program was last modified.'),
    ),
  }),
)

export type LoyaltyProgram = v.InferOutput<typeof LoyaltyProgramSchema>

export const RedeemSchema = v.partial(
  v.object({
    cancelledAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the redemption was cancelled'),
    ),
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the redemption was completed'),
    ),
    contactId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the contact'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the redemption was created'),
    ),
    debitTransactionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the debit transaction'),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the redemption expires'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the redemption'),
    ),
    loyaltyProgramId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the loyalty program'),
    ),
    meta: v.pipe(
      v.record(v.string(), v.any()),
      v.description('Additional metadata associated with the redemption'),
    ),
    rejectReason: v.pipe(
      v.string(),
      v.description('Reason for rejection if the redemption was rejected'),
    ),
    rejectedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the redemption was rejected'),
    ),
    rewardAttributionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the reward attribution'),
    ),
    status: v.pipe(v.string(), v.description('Current status of the redemption')),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the redemption was last updated'),
    ),
  }),
)

export type Redeem = v.InferOutput<typeof RedeemSchema>

type NodeResponseType = {
  args?: NodeResponseType[] | undefined
  array?: NodeResponseType[] | undefined
  boolean?: boolean | undefined
  description?: string | undefined
  float?: number | undefined
  int?: number | undefined
  op?: string | undefined
  string?: string | undefined
}

export const NodeResponseSchema: v.GenericSchema<NodeResponseType> = v.partial(
  v.object({
    args: v.pipe(v.array(v.lazy(() => NodeResponseSchema)), v.description('array[object]')),
    array: v.pipe(
      v.array(v.lazy(() => NodeResponseSchema)),
      v.description('Array values for rule definition'),
    ),
    boolean: v.pipe(v.boolean(), v.description('Boolean values for rule definition')),
    description: v.pipe(v.string(), v.description('Description for rule definition')),
    float: v.pipe(v.number(), v.description('Float values for rule definition')),
    int: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('int64'),
    ),
    op: v.pipe(v.string(), v.description('Operator selected for rule definition')),
    string: v.pipe(v.string(), v.description('Boolean values for rule definition')),
  }),
)

export type NodeResponse = v.InferOutput<typeof NodeResponseSchema>

type ValueResponseType = {
  array?: ValueResponseType[] | undefined
  boolean?: boolean | undefined
  contactProperty?: string | undefined
  date?: string | undefined
  eventProperty?: string | undefined
  expression?: v.InferOutput<typeof NodeResponseSchema> | undefined
  number?: number | undefined
  string?: string | undefined
}

export const ValueResponseSchema: v.GenericSchema<ValueResponseType> = v.partial(
  v.object({
    array: v.pipe(
      v.array(v.lazy(() => ValueResponseSchema)),
      v.description('Array values to define the rule'),
    ),
    boolean: v.pipe(v.boolean(), v.description('Boolean values for rule definition')),
    contactProperty: v.pipe(v.string(), v.description('string')),
    date: v.pipe(v.string(), v.description('Selected date for rule definition')),
    eventProperty: v.pipe(v.string(), v.description('Selected event property for rule definition')),
    expression: v.pipe(NodeResponseSchema, v.description('Created expression for rule definition')),
    number: v.pipe(v.number(), v.description('Boolean values for rule definition')),
    string: v.pipe(v.string(), v.description('String values for rule definition')),
  }),
)

export type ValueResponse = v.InferOutput<typeof ValueResponseSchema>

type RuleConditionResponseType = {
  and?: RuleConditionResponseType[] | undefined
  lhs?: v.InferOutput<typeof ValueResponseSchema> | undefined
  op?: string | undefined
  or?: RuleConditionResponseType[] | undefined
  rhs?: v.InferOutput<typeof ValueResponseSchema> | undefined
}

export const RuleConditionResponseSchema: v.GenericSchema<RuleConditionResponseType> = v.partial(
  v.object({
    and: v.pipe(
      v.array(v.lazy(() => RuleConditionResponseSchema)),
      v.description('Metric to indicate AND between rules'),
    ),
    lhs: v.pipe(ValueResponseSchema, v.description('Condition of the rule')),
    op: v.pipe(v.string(), v.description('Selected operator for the rule')),
    or: v.pipe(
      v.array(v.lazy(() => RuleConditionResponseSchema)),
      v.description('Metric to indicate OR between rules'),
    ),
    rhs: v.pipe(ValueResponseSchema, v.description('Action of the rule')),
  }),
)

export type RuleConditionResponse = v.InferOutput<typeof RuleConditionResponseSchema>

export const TierGroupSchema = v.object({
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the tier group was created'),
    ),
  ),
  downgradeStrategy: v.pipe(
    v.optional(
      v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
      'real_time',
    ),
    v.description(
      'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Tier group unique identifier'),
    ),
  ),
  loyaltyProgramId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Associated loyalty program Id'),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Tier group name'))),
  tierOrder: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Order of the tiers in the group in ascending order'),
      v.metadata({ examples: [[]] }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the tier group was last updated'),
    ),
  ),
  upgradeStrategy: v.pipe(
    v.optional(
      v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
      'real_time',
    ),
    v.description(
      'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
    ),
  ),
  upgradeSchedule: v.optional(
    v.pipe(
      v.partial(
        v.object({
          strategy: v.pipe(v.string(), v.description('Schedule strategy type.')),
          durationValue: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Duration value for the schedule.'),
          ),
          durationUnit: v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description('Duration unit for the schedule.'),
          ),
          durationModifier: v.pipe(
            v.picklist(['start_of_period', 'end_of_period']),
            v.description('Modifier for the duration.'),
          ),
          scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
        }),
      ),
      v.description('Schedule configuration for tier upgrades.'),
    ),
  ),
  downgradeSchedule: v.optional(
    v.pipe(
      v.partial(
        v.object({
          strategy: v.pipe(v.string(), v.description('Schedule strategy type.')),
          durationValue: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Duration value for the schedule.'),
          ),
          durationUnit: v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description('Duration unit for the schedule.'),
          ),
          durationModifier: v.pipe(
            v.picklist(['start_of_period', 'end_of_period']),
            v.description('Modifier for the duration.'),
          ),
          scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
        }),
      ),
      v.description('Schedule configuration for tier downgrades.'),
    ),
  ),
})

export type TierGroup = v.InferOutput<typeof TierGroupSchema>

export const TierSchema = v.partial(
  v.object({
    accessConditions: v.pipe(
      v.array(
        v.partial(
          v.object({
            balanceDefinitionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Balance definition identifier'),
            ),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            minimumValue: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Minimum value required to access this tier'),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
      v.description('Conditions required to access this tier'),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Associated group Id'),
    ),
    imageRef: v.pipe(v.string(), v.description('Tier image reference')),
    loyaltyProgramId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Associated loyalty program Id'),
    ),
    name: v.pipe(v.string(), v.description('Tier name')),
    tierId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Tier id'),
    ),
    tierRewards: v.pipe(
      v.array(
        v.partial(
          v.object({
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            rewardId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Reward to be attributed on tier assignment'),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
      v.description('Rewards associated with this tier'),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Tier = v.InferOutput<typeof TierSchema>

export const WalletPassInstallUrlSchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description(
      'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
    ),
    v.metadata({ examples: ['https://wallet.brevo.com/pass/eyJhbGciOiJ...'] }),
  ),
})

export type WalletPassInstallUrl = v.InferOutput<typeof WalletPassInstallUrlSchema>

export const WalletPassRedeemRequestSchema = v.partial(
  v.object({
    amountSpent: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
      ),
      v.metadata({ examples: [45.99] }),
    ),
    customData: v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
      ),
      v.metadata({ examples: [{ register_id: 'POS-12', cashier: 'Alice' }] }),
    ),
    eventTag: v.pipe(
      v.string(),
      v.description(
        'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
      ),
      v.metadata({ examples: ['Summer2026'] }),
    ),
    location: v.pipe(
      v.string(),
      v.description(
        'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
      ),
      v.metadata({ examples: ['Mall of America, Minneapolis'] }),
    ),
  }),
)

export type WalletPassRedeemRequest = v.InferOutput<typeof WalletPassRedeemRequestSchema>

export const WalletPassRedeemResponseSchema = v.object({
  message: v.pipe(
    v.string(),
    v.description('Human-readable confirmation message.'),
    v.metadata({ examples: ['Installation redeemed successfully'] }),
  ),
  success: v.pipe(
    v.boolean(),
    v.description('Indicates whether the scan/redemption was recorded.'),
    v.metadata({ examples: [true] }),
  ),
})

export type WalletPassRedeemResponse = v.InferOutput<typeof WalletPassRedeemResponseSchema>

export const AutomationWorkflowDefinitionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the automation'),
    ),
    name: v.pipe(v.string(), v.description('Name of the automation')),
    description: v.optional(
      v.pipe(v.string(), v.description('Internal description of the automation, when it has one')),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'Identifies the current content of the automation; `PUT /automation/workflows/{workflowId}` needs it',
      ),
    ),
    status: v.pipe(
      v.picklist(['active', 'pause', 'inactive']),
      v.description('active, pause, or inactive (a draft or a stopped automation)'),
    ),
    editor: v.optional(v.pipe(v.string(), v.description('Editor the automation was built with'))),
    editor_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Link that opens the automation in the Brevo automation editor; left out when not available',
        ),
      ),
    ),
    triggers: v.pipe(
      v.array(
        v.partial(
          v.looseObject({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Trigger id. Send it back as the trigger's `id` in `PUT /automation/workflows/{workflowId}` to keep the trigger.",
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'Trigger type; `custom_event` for a custom event, whatever editor made it',
              ),
            ),
            source: v.pipe(
              v.string(),
              v.description('Where the event comes from, for example custom'),
            ),
            reentry: v.pipe(
              v.partial(
                v.object({
                  allowed: v.pipe(
                    v.boolean(),
                    v.description('False: each contact runs the workflow at most once, ever'),
                  ),
                  delay: v.pipe(
                    v.string(),
                    v.description(
                      'Minimum time before a contact can enter again, ISO 8601; left out when none',
                    ),
                  ),
                }),
              ),
              v.description(
                'Whether a contact can enter the automation again. The same for every trigger of the workflow.',
              ),
            ),
            event_name: v.pipe(
              v.string(),
              v.description("custom_event only. The custom event's name."),
            ),
            lists: v.pipe(
              v.array(v.any()),
              v.description('Lists that start the automation, each `{"id", "name"}`'),
            ),
            segment: v.pipe(v.any(), v.description('The segment `{"id", "name"}`')),
            schedule: v.pipe(
              v.any(),
              v.description(
                'When the trigger runs, as written to `POST /automation/workflows` (day_of_week is ISO, 1=Monday ... 7=Sunday)',
              ),
            ),
            attribute: v.pipe(v.string(), v.description('anniversary only. The date attribute.')),
            when: v.pipe(
              v.string(),
              v.description('anniversary only. same_day, before_the_date or after_the_date.'),
            ),
            offset: v.pipe(v.any(), v.description('anniversary only. `{"duration", "unit"}`.')),
            incomplete: v.pipe(
              v.boolean(),
              v.description(
                'True when the trigger was saved in the editor without its required choice (a custom event with no event, a list trigger with no list). It starts nothing, and the workflow cannot be edited through the API until it is completed in the editor.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Entry triggers, each with `id`, `type`, `source` and `reentry` `{"allowed", "delay"}`, plus the trigger\'s settings with the same names as in `POST /automation/workflows`, when they are stored: `lists` [`{"id", "name"}`], `segment` `{"id", "name"}`, `schedule` `{"time", "timezone", "interval", "day_of_week", ...}`, `attribute`, `when` and `offset` `{"duration", "unit"}` for anniversary, `event_name` for a custom event. A custom event trigger has type `custom_event`, whatever editor made it. A setting that is not stored is left out.\n',
      ),
    ),
    steps: v.pipe(
      v.array(
        v.looseObject({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Step id assigned by Brevo')),
          type: v.pipe(
            v.string(),
            v.description(
              'Step type. Besides the types `POST /automation/workflows` accepts, the read view returns the types set in the Brevo editor: wait_until_event, conditional_split, smart_split, send_whatsapp, send_push, notify_by_email, send_one_to_one_email, assign_user, update_company_attribute, create_task, create_deal, duplicate_deal, update_deal_attribute, and `other` for any other type. More types may be added.',
            ),
          ),
          next: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Id of the step that runs after this one; null at the end of a path, and for a step that branches',
            ),
          ),
        }),
      ),
      v.description(
        'Steps in path order, each with `id`, `type` and `next` (the following step id, or null). A delay reads back as `wait` `{"mode", "duration"}`; an email, SMS, WhatsApp or push message as `message` `{"channel", "template_id"}`, and an email `message` also has `template_name` and `subject`, the name and subject of the template the step sends (its copy; left out when the template is missing), and `source_template_id` when known. Conditions and splits carry their branches, and their own `next` is null. A `percentage_split` reads back both as `split.variants` and as a `percentage_split` object, in the shape create and update take. The settings of a step are in the object named after its type, with the same names as in `POST /automation/workflows`, when they are stored: `add_to_list` and `remove_from_list` `{"lists"}`, `update_contact_attribute` `{"attribute", "action", "type", "value", "index", "date_mode", "operation"}`, `call_webhook` `{"url", "include_contact_attributes", "include_event_data"}`, `send_sms` `{"sender", "content" or "template_id", "sms_type", "send_window", "event_data", ...}`, `send_email` `{"tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` next to its `message`, `blocklist_contact` `{"scope", "senders"}`, `delete_contact` `{}`, `start_another_workflow` `{"workflow_id", "step_id", "workflow_name", "step_name"}` and `go_to_step` `{"step"}`. Webhook auth and headers are never returned, and a webhook `url` reads back as its origin only (`https://host`): its path and query can hold a secret. A setting that is not stored is left out.\n',
      ),
    ),
  }),
  v.description('An automation workflow as `GET /automation/workflows/{workflowId}` returns it'),
)

export type AutomationWorkflowDefinition = v.InferOutput<typeof AutomationWorkflowDefinitionSchema>

export const AutomationWorkflowEditableSchema = v.pipe(
  v.object({
    version: v.pipe(
      v.string(),
      v.description("The workflow's current version, also inside `request`"),
    ),
    request: v.pipe(
      v.any(),
      v.description(
        "The body of `PUT /automation/workflows/{workflowId}`, with `version`, ready to edit. It keeps each send_email step's source `template_id`, so sending it back unchanged keeps the step's copy of the template.",
      ),
    ),
    templates: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            template_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The template the step sends (its copy)'),
            ),
            name: v.pipe(v.string(), v.description('Left out when the template is missing')),
            subject: v.pipe(v.string(), v.description('Left out when the template is missing')),
            source_template_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The template it was copied from, when known'),
            ),
          }),
        ),
      ),
      v.description('For each send_email step, keyed by its id in `request`: the email it sends'),
    ),
    unsupported: v.pipe(
      v.array(
        v.partial(
          v.object({
            kind: v.pipe(v.string(), v.description('trigger, step, condition or workflow')),
            id: v.pipe(v.number(), v.integer()),
            type: v.string(),
            reason: v.string(),
          }),
        ),
      ),
      v.description(
        'Parts of the workflow the API cannot express. When not empty, the workflow can only be edited in the Brevo automation editor.',
      ),
    ),
    preserved: v.pipe(
      v.partial(
        v.object({
          conditions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  kind: v.picklist(['exit', 'reset']),
                  id: v.pipe(v.number(), v.integer()),
                  type: v.pipe(v.string(), v.description("The condition's stored event name")),
                }),
              ),
            ),
            v.description('Exit and reset conditions of the workflow'),
          ),
          settings: v.pipe(
            v.array(
              v.partial(
                v.object({
                  path: v.pipe(
                    v.string(),
                    v.description('Path of the trigger or step in `request`, for example steps[2]'),
                  ),
                  id: v.pipe(v.number(), v.integer()),
                  fields: v.array(v.string()),
                }),
              ),
            ),
            v.description(
              'For each trigger or step of `request`, the stored settings it does not show',
            ),
          ),
        }),
      ),
      v.description('Stored settings that `request` does not show and that an update keeps'),
    ),
  }),
  v.description('An automation workflow as an editable body, returned with `format=request`'),
)

export type AutomationWorkflowEditable = v.InferOutput<typeof AutomationWorkflowEditableSchema>

export const AutomationChannelMetricsSchema = v.pipe(
  v.partial(
    v.object({
      sent: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1480] })),
      delivered: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1461] })),
      deliverability_rate: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.9872] })),
      opens: v.nullable(v.pipe(v.number(), v.integer())),
      unique_opens: v.nullable(v.pipe(v.number(), v.integer())),
      open_rate: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.4127] })),
      clicks: v.nullable(v.pipe(v.number(), v.integer())),
      unique_clicks: v.nullable(v.pipe(v.number(), v.integer())),
      click_through_rate: v.nullable(v.number()),
      click_to_open_rate: v.nullable(v.number()),
      soft_bounces: v.nullable(v.pipe(v.number(), v.integer())),
      hard_bounces: v.nullable(v.pipe(v.number(), v.integer())),
      unsubscribes: v.nullable(v.pipe(v.number(), v.integer())),
      unsubscribe_rate: v.nullable(v.number()),
      spam_complaints: v.nullable(v.pipe(v.number(), v.integer())),
      spam_complaint_rate: v.nullable(v.number()),
      untrackable_contacts: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Contacts whose opens cannot be tracked (email only)'),
      ),
    }),
  ),
  v.description(
    'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
  ),
)

export type AutomationChannelMetrics = v.InferOutput<typeof AutomationChannelMetricsSchema>

export const AutomationWorkflowMetricsSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the automation workflow'),
      v.metadata({ examples: [1271] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the automation workflow'),
      v.metadata({ examples: ['Welcome series'] }),
    ),
    status: v.pipe(
      v.picklist(['active', 'pause', 'inactive']),
      v.description('Current status of the workflow'),
      v.metadata({ examples: ['active'] }),
    ),
    date_range: v.pipe(
      v.partial(
        v.object({
          period: v.pipe(
            v.string(),
            v.description(
              'The `date_range` preset used, `custom` for `from_date` and `to_date`, or `all_time` when neither was given',
            ),
            v.metadata({ examples: ['last_30_days'] }),
          ),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Start of the range, UTC (`YYYY-MM-DDThh:mm:ssZ`). For `all_time`, 15 minutes before the workflow was created.',
            ),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'End of the range, UTC. For a preset or `all_time`, when the request was served; for a `to_date` given as a date, 23:59:59 that day.',
            ),
          ),
        }),
      ),
      v.description('The date range the metrics cover'),
    ),
    throughput: v.pipe(
      v.partial(
        v.object({
          started: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Contacts that started the workflow'),
            v.metadata({ examples: [1520] }),
          ),
          finished: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Contacts that reached the end of the workflow'),
            v.metadata({ examples: [1302] }),
          ),
          suspended: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Contacts that left the workflow before its end'),
            v.metadata({ examples: [12] }),
          ),
          active_now: v.pipe(
            v.partial(
              v.object({
                count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [206] })),
                as_of: v.pipe(v.string(), v.description('When the count was taken')),
              }),
            ),
            v.description('Contacts in the workflow when the request was served'),
          ),
          entry_breakdown: v.pipe(
            v.partial(
              v.object({
                through_displayed_triggers: v.pipe(v.number(), v.integer()),
                through_deleted_triggers: v.pipe(v.number(), v.integer()),
              }),
            ),
            v.description(
              'Contacts that started the workflow through the triggers it has now, and through triggers that were deleted since',
            ),
          ),
        }),
      ),
      v.description('Contacts over the date range, except `active_now`, which is a snapshot'),
    ),
    conversions: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            currency: v.pipe(
              v.string(),
              v.description('Currency of `revenue`'),
              v.metadata({ examples: ['EUR'] }),
            ),
            events: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('ID of the conversion event'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the conversion event'),
                    v.metadata({ examples: ['Order completed'] }),
                  ),
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of conversions'),
                  ),
                  revenue: v.pipe(v.number(), v.description('Revenue of the conversions')),
                }),
              ),
            ),
          }),
        ),
      ),
      v.description(
        "Conversion events attributed to the workflow's message steps, each summed over the steps. `null` when the workflow has no conversion data, or conversion tracking is not enabled for the account.",
      ),
    ),
    channels: v.pipe(
      v.record(v.string(), AutomationChannelMetricsSchema),
      v.description(
        'Message metrics summed per channel, keyed by channel (`email`, `sms`, `whatsapp`, `push`). Only the channels the workflow sends through are present.',
      ),
    ),
    steps: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the step')),
            type: v.pipe(
              v.string(),
              v.description('Type of the step'),
              v.metadata({ examples: ['send_email'] }),
            ),
            channel: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Channel of a message step (`email`, `sms`, `whatsapp` or `push`), `null` otherwise',
              ),
            ),
            contacts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Contacts that went through the step over the date range'),
            ),
            metrics: v.pipe(
              v.nullable(AutomationChannelMetricsSchema),
              v.description('Message metrics of a message step, `null` otherwise'),
            ),
          }),
        ),
      ),
      v.description('Only with `include=steps`. Every step of the workflow, in order.'),
    ),
  }),
)

export type AutomationWorkflowMetrics = v.InferOutput<typeof AutomationWorkflowMetricsSchema>

export const GetExtendedCampaignOverviewSchema = v.intersect([
  v.object({
    attachmentFile: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Url of the attachment file. Only available if the campaign has an attachment.',
        ),
        v.metadata({ examples: ['http://mydomain.com/campaign/attachment/file.pdf'] }),
      ),
    ),
    abTesting: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of A/B Test for the campaign. abTesting = false means it is disabled, & abTesting = true means it is enabled.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the campaign'),
      v.metadata({ examples: [12] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the campaign'),
      v.metadata({ examples: ['EN - Sales Summer 2017'] }),
    ),
    previewText: v.optional(
      v.pipe(
        v.string(),
        v.description('Preview text or preheader of the email campaign'),
        v.metadata({ examples: ['Thanks for your order!'] }),
      ),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC date-time on which campaign is scheduled (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
        v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
      ),
    ),
    sendAtBestTime: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'It is true if you have chosen to send your campaign at best time, otherwise it is false',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    splitRule: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The size of your ab-test groups. Only available if `abTesting` flag of the campaign is `true`',
        ),
        v.metadata({ examples: [25] }),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'draft',
        'sent',
        'archive',
        'queued',
        'suspended',
        'in_process',
        'in_review',
        'cancelling',
        'cancelled',
      ]),
      v.description('Status of the campaign'),
      v.metadata({ examples: ['sent'] }),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject of the campaign. Only available if `abTesting` flag of the campaign is `false`',
        ),
        v.metadata({ examples: ['20% OFF for 2017 Summer Sales'] }),
      ),
    ),
    subjectA: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject A of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
        ),
        v.metadata({ examples: ['Discover the New Collection!'] }),
      ),
    ),
    subjectB: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject B of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
        ),
        v.metadata({ examples: ['Want to discover the New Collection?'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['classic', 'trigger']),
      v.description('Type of campaign'),
      v.metadata({ examples: ['classic'] }),
    ),
    winnerCriteria: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Criteria for the winning version. Only available if `abTesting` flag of the campaign is `true`',
        ),
        v.metadata({ examples: ['open'] }),
      ),
    ),
    winnerDelay: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The duration of the test in hours at the end of which the winning version will be sent. Only available if `abTesting` flag of the campaign is `true`',
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
  }),
  v.object({
    attachmentUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL of the attachment file associated with the campaign. Empty string if no attachment is present.',
        ),
        v.metadata({ examples: ['https://attachment.domain.com/file.pdf'] }),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Creation UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
      v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
    ),
    emailExpirationDate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            duration: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Duration of the email expiry'),
              v.metadata({ examples: [30] }),
            ),
            unit: v.pipe(
              v.picklist(['days', 'weeks', 'months']),
              v.description('Unit of the duration'),
              v.metadata({ examples: ['weeks'] }),
            ),
          }),
        ),
        v.description(
          'Expiration date configuration for the email campaign, if set. Contains the duration and unit of the email expiry.',
        ),
      ),
    ),
    footer: v.pipe(
      v.string(),
      v.description('Footer of the campaign'),
      v.metadata({ examples: ['[DEFAULT_FOOTER]'] }),
    ),
    header: v.pipe(
      v.string(),
      v.description('Header of the campaign'),
      v.metadata({ examples: ['[DEFAULT_HEADER]'] }),
    ),
    htmlContent: v.pipe(
      v.string(),
      v.description('HTML content of the campaign'),
      v.metadata({ examples: ['This is my HTML Content'] }),
    ),
    inlineImageActivation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    mirrorActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    modifiedAt: v.pipe(
      v.string(),
      v.description(
        'UTC date-time of last modification of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
    ),
    recurring: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'FOR TRIGGER ONLY ! Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    replyTo: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email defined as the "Reply to" of the campaign'),
      v.metadata({ examples: ['replyto@domain.com'] }),
    ),
    returnBounce: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total number of non-delivered campaigns for a particular campaign id.'),
        v.metadata({ examples: [5] }),
      ),
    ),
    sender: v.partial(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Sender email of the campaign'),
          v.metadata({ examples: ['marketing@mycompany.com'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Sender id of the campaign'),
          v.metadata({ examples: [43] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Sender name of the campaign'),
          v.metadata({ examples: ['Marketing'] }),
        ),
      }),
    ),
    sentDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Sent UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if 'status' of the campaign is 'sent'",
        ),
        v.metadata({ examples: ['2018-12-01T16:30:00Z'] }),
      ),
    ),
    shareLink: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Link to share the campaign on social media. For trigger campaigns, this returns a descriptive message instead of a URL. For classic campaigns that have not been sent, this also returns a descriptive message.',
        ),
        v.metadata({ examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'] }),
      ),
    ),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Tag of the campaign'),
        v.metadata({ examples: ['Newsletter'] }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of tags of the campaign'),
        v.metadata({ examples: [['tag1', 'tag2']] }),
      ),
    ),
    testSent: v.pipe(
      v.boolean(),
      v.description(
        'Retrieved the status of test email sending. (true=Test email has been sent  false=Test email has not been sent)',
      ),
      v.metadata({ examples: [true] }),
    ),
    toField: v.optional(
      v.pipe(
        v.string(),
        v.description('Customisation of the "to" field of the campaign'),
        v.metadata({ examples: ['{FNAME} {LNAME}'] }),
      ),
    ),
    utmCampaignValue: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The utm_campaign value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the campaign name if neither is configured. Only returned when UTM tracking is enabled on the campaign.",
        ),
        v.metadata({ examples: ['NL_05_2017'] }),
      ),
    ),
    utmContent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The utm_content value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
        ),
        v.metadata({ examples: ['hero_button'] }),
      ),
    ),
    utmID: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Legacy numeric utm_id value applied to the campaign's tracking links. Present only when UTM tracking is enabled on the campaign and the resolved utm_id is numeric (typically the campaign's ID). For customer-supplied non-numeric values (for example `promo_042`), read `utmId` (string) instead. Kept for backward compatibility.",
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    utmId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The utm_id value applied to the campaign's tracking links, returned verbatim as a string. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels. Preferred field for new consumers — covers both numeric IDs and customer-supplied non-numeric strings.",
        ),
        v.metadata({ examples: ['promo_042'] }),
      ),
    ),
    utmMedium: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The utm_medium value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the default `email` if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    utmSource: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The utm_source value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the account default (`brevo` or `sendinblue`) if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
        ),
        v.metadata({ examples: ['brevo'] }),
      ),
    ),
    utmTerm: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The utm_term value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
        ),
        v.metadata({ examples: ['summer_sale'] }),
      ),
    ),
  }),
])

export type GetExtendedCampaignOverview = v.InferOutput<typeof GetExtendedCampaignOverviewSchema>

export const GetCampaignRecipientsSchema = v.object({
  excludedSegments: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Segment ID excluded from the campaign'),
          v.metadata({ examples: [14] }),
        ),
      ),
      v.description('Segment IDs excluded from the campaign'),
    ),
  ),
  exclusionLists: v.array(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('List IDs excluded of the campaign'),
      v.metadata({ examples: [13] }),
    ),
  ),
  lists: v.array(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('List IDs included in the campaign'),
      v.metadata({ examples: [21] }),
    ),
  ),
  segments: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Segment ID included in the campaign'),
          v.metadata({ examples: [23] }),
        ),
      ),
      v.description('Segment IDs included in the campaign'),
    ),
  ),
})

export type GetCampaignRecipients = v.InferOutput<typeof GetCampaignRecipientsSchema>

export const GetDeviceBrowserStatsSchema = v.object({
  clickers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of total clicks for the campaign using the particular browser'),
    v.metadata({ examples: [2665] }),
  ),
  uniqueClicks: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unique clicks for the campaign using the particular browser'),
    v.metadata({ examples: [2300] }),
  ),
  uniqueViews: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unique openings for the campaign using the particular browser'),
    v.metadata({ examples: [7779] }),
  ),
  viewed: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of openings for the campaign using the particular browser'),
    v.metadata({ examples: [8999] }),
  ),
})

export type GetDeviceBrowserStats = v.InferOutput<typeof GetDeviceBrowserStatsSchema>

export const GetExtendedCampaignStatsSchema = v.object({
  campaignStats: v.pipe(
    v.array(GetCampaignStatsSchema),
    v.description('List-wise statistics of the campaign.'),
  ),
  globalStats: v.pipe(GetCampaignStatsSchema, v.description('Overall statistics of the campaign')),
  linksStats: v.pipe(
    v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    v.description(
      'Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`.',
    ),
    v.metadata({ examples: [{ 'http://example.abc.com': 7, 'http://example.domain.com': 10 }] }),
  ),
  mirrorClick: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of clicks on mirror link'),
    v.metadata({ examples: [120] }),
  ),
  remaining: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of remaining emails to send'),
    v.metadata({ examples: [1000] }),
  ),
  statsByBrowser: v.optional(
    v.pipe(
      v.record(v.string(), GetDeviceBrowserStatsSchema),
      v.description(
        'Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`.',
      ),
    ),
  ),
  statsByDevice: v.optional(
    v.partial(
      v.object({
        desktop: v.pipe(
          v.record(v.string(), GetDeviceBrowserStatsSchema),
          v.description('Statistics of the campaign on the basis of desktop devices'),
        ),
        mobile: v.pipe(
          v.record(v.string(), GetDeviceBrowserStatsSchema),
          v.description('Statistics of the campaign on the basis of mobile devices'),
        ),
        tablet: v.pipe(
          v.record(v.string(), GetDeviceBrowserStatsSchema),
          v.description('Statistics of the campaign on the basis of tablet devices'),
        ),
        unknown: v.pipe(
          v.record(v.string(), GetDeviceBrowserStatsSchema),
          v.description('Statistics of the campaign on the basis of unknown devices'),
        ),
      }),
    ),
  ),
  statsByDomain: v.optional(
    v.pipe(
      v.record(v.string(), GetCampaignStatsSchema),
      v.description(
        'Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`.',
      ),
    ),
  ),
})

export type GetExtendedCampaignStats = v.InferOutput<typeof GetExtendedCampaignStatsSchema>

export const AbTestVersionClicksSchema = v.pipe(
  v.array(
    v.object({
      clickRate: v.pipe(
        v.string(),
        v.description('Percentage of clicks of link with respect to total clicks'),
        v.metadata({ examples: ['40%'] }),
      ),
      clicksCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of times a link is clicked'),
        v.metadata({ examples: [3] }),
      ),
      link: v.pipe(
        v.string(),
        v.description('URL of the link'),
        v.metadata({ examples: ['https://facbook.com/versionA'] }),
      ),
    }),
  ),
  v.description('Information on clicked links for a particular version'),
)

export type AbTestVersionClicks = v.InferOutput<typeof AbTestVersionClicksSchema>

export const AbTestVersionStatsSchema = v.pipe(
  v.object({
    'Version A': v.pipe(
      v.string(),
      v.description('percentage of an event for version A'),
      v.metadata({ examples: ['50%'] }),
    ),
    'Version B': v.pipe(
      v.string(),
      v.description('percentage of an event for version B'),
      v.metadata({ examples: ['50%'] }),
    ),
  }),
  v.description('Percentage of a particular event for both versions'),
)

export type AbTestVersionStats = v.InferOutput<typeof AbTestVersionStatsSchema>

export const SendReportSchema = v.object({
  email: v.pipe(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Custom text message to be presented in the report email.'),
        v.metadata({ examples: ['Please find attached the report of our last email campaign.'] }),
      ),
      to: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address of the recipient'),
            v.metadata({ examples: ['jim.suehan@example.com'] }),
          ),
        ),
        v.description('Email addresses of the recipients'),
      ),
    }),
    v.description('Custom attributes for the report email.'),
  ),
  language: v.pipe(
    v.optional(v.picklist(['fr', 'es', 'pt', 'it', 'de', 'en']), 'fr'),
    v.description('Language of email content for campaign report sending.'),
    v.metadata({ examples: ['en'] }),
  ),
})

export type SendReport = v.InferOutput<typeof SendReportSchema>

export const SendTestEmailSchema = v.partial(
  v.object({
    emailTo: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email addres of the recipient'),
          v.metadata({ examples: ['helen.jurger@example.com'] }),
        ),
      ),
      v.description(
        'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
      ),
    ),
  }),
)

export type SendTestEmail = v.InferOutput<typeof SendTestEmailSchema>

export const PostSendFailedSchema = v.object({
  blackListedEmails: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          "Email addresses which are blacklisted. ONLY FOR email-campign's sendTest OR smtp-template's sendTest api's.",
        ),
        v.metadata({ examples: ['jeff.dean@example.com, jim.sue@example.com'] }),
      ),
    ),
  ),
  code: v.pipe(
    v.string(),
    v.description('Response code'),
    v.metadata({ examples: ['invalid_parameter'] }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Response message'),
    v.metadata({ examples: ['The email could not be sent to all recipients'] }),
  ),
  unexistingEmails: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          'Email addresses you tried to sent an email to, but not existing in your contacts',
        ),
        v.metadata({ examples: ['matthew.dow@example.com, elisa.carrely@example.com'] }),
      ),
    ),
  ),
  withoutListEmails: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email addresses you sent an email to, without a contact list'),
        v.metadata({ examples: ['jeff.dean@example.com, jim.sue@example.com'] }),
      ),
    ),
  ),
})

export type PostSendFailed = v.InferOutput<typeof PostSendFailedSchema>

export const UpdateCampaignStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist([
          'suspended',
          'archive',
          'darchive',
          'sent',
          'queued',
          'replicate',
          'replicateTemplate',
          'cancel',
          'draft',
        ]),
        v.description(
          'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
        ),
      ),
    }),
  ),
  v.description('Status of the campaign'),
  v.metadata({ examples: ['sent'] }),
)

export type UpdateCampaignStatus = v.InferOutput<typeof UpdateCampaignStatusSchema>

export const GetSmsCampaignOverviewSchema = v.object({
  content: v.pipe(
    v.string(),
    v.description('Content of the SMS Campaign'),
    v.metadata({ examples: ['Visit our Store and get some discount !'] }),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description('Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the SMS Campaign'),
    v.metadata({ examples: [2] }),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description(
      'UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    ),
    v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the SMS Campaign'),
    v.metadata({ examples: ['PROMO CODE'] }),
  ),
  organisationPrefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A recognizable prefix added as the Brand Name before the message content. Empty string if not set.',
      ),
      v.metadata({ examples: ['MyCompany'] }),
    ),
  ),
  scheduledAt: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled.',
      ),
      v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
    ),
  ),
  sender: v.pipe(
    v.string(),
    v.description('Sender of the SMS Campaign'),
    v.metadata({ examples: ['MyCompany'] }),
  ),
  sentDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'.",
      ),
      v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'sent', 'archive', 'queued', 'suspended', 'inProcess']),
    v.description('Status of the SMS Campaign'),
    v.metadata({ examples: ['draft'] }),
  ),
  unsubscribeInstruction: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Instructions to unsubscribe from future communications. Empty string if not set.',
      ),
      v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
    ),
  ),
})

export type GetSmsCampaignOverview = v.InferOutput<typeof GetSmsCampaignOverviewSchema>

export const GetSmsCampaignStatsSchema = v.object({
  answered: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of replies to the SMS'),
    v.metadata({ examples: [2] }),
  ),
  delivered: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of delivered SMS'),
    v.metadata({ examples: [2987] }),
  ),
  hardBounces: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of hardbounced SMS'),
    v.metadata({ examples: [1] }),
  ),
  processing: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of processing SMS'),
    v.metadata({ examples: [0] }),
  ),
  sent: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of sent SMS'),
    v.metadata({ examples: [3000] }),
  ),
  softBounces: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of softbounced SMS'),
    v.metadata({ examples: [3] }),
  ),
  unsubscriptions: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of unsubscription SMS'),
    v.metadata({ examples: [3] }),
  ),
})

export type GetSmsCampaignStats = v.InferOutput<typeof GetSmsCampaignStatsSchema>

export const WhatsappCampStatsSchema = v.object({
  delivered: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
  notSent: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
  read: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  sent: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
  unsubscribe: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
})

export type WhatsappCampStats = v.InferOutput<typeof WhatsappCampStatsSchema>

export const VariablesItemsSchema = v.partial(
  v.object({
    datatype: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
    default: v.pipe(v.string(), v.metadata({ examples: ['INVALID_HEADER'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['FIRSTNAME'] })),
  }),
)

export type VariablesItems = v.InferOutput<typeof VariablesItemsSchema>

export const CompanySchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.object({}),
        v.description('Company attributes with values'),
        v.metadata({
          examples: [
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
      id: v.pipe(
        v.string(),
        v.description('Unique company id'),
        v.metadata({ examples: ['629475917295261d9b1f4403'] }),
      ),
      linkedContactsIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact ids for contacts linked to this company'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      linkedDealsIds: v.pipe(
        v.array(v.string()),
        v.description('Deal ids for deals linked to this company'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    }),
  ),
  v.description('Company Details'),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const DealSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique deal id'),
        v.metadata({ examples: ['629475917295261d9b1f4403'] }),
      ),
      attributes: v.pipe(
        v.object({}),
        v.description('Deal attributes with values'),
        v.metadata({
          examples: [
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
      linkedContactsIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact ids for contacts linked to this deal'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      linkedCompaniesIds: v.pipe(
        v.array(v.string()),
        v.description('Companies ids for companies linked to this deal'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    }),
  ),
  v.description('Deal Details'),
)

export type Deal = v.InferOutput<typeof DealSchema>

export const FileDataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique file id'),
        v.metadata({ examples: ['61a5ce58c5d4795761045991'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of uploaded file'),
        v.metadata({ examples: ['example.png'] }),
      ),
      authorId: v.pipe(
        v.string(),
        v.description('Account id of user which created the file'),
        v.metadata({ examples: ['61a5ce58c5d4795761045991'] }),
      ),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contact id of contact on which file is uploaded'),
        v.metadata({ examples: [1] }),
      ),
      dealId: v.pipe(
        v.string(),
        v.description('Deal id linked to a file'),
        v.metadata({ examples: ['61a5ce58c5d4795761045991'] }),
      ),
      companyId: v.pipe(
        v.string(),
        v.description('Company id linked to a file'),
        v.metadata({ examples: ['61a5ce58c5d4795761045991'] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size of file in bytes'),
        v.metadata({ examples: [10] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('File created date/time'),
        v.metadata({ examples: ['2017-05-01T17:05:03.000Z'] }),
      ),
    }),
  ),
  v.description('File data that is uploaded'),
)

export type FileData = v.InferOutput<typeof FileDataSchema>

export const NoteSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique note Id'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
      ),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
      v.description(
        'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
      ),
      v.metadata({
        examples: [
          '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
        ],
      }),
    ),
    contactIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact ids linked to a note'),
        v.metadata({ examples: [[247, 1, 2]] }),
      ),
    ),
    companyIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Company ids linked to a note'),
        v.metadata({ examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']] }),
      ),
    ),
    dealIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Deal ids linked to a note'),
        v.metadata({ examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']] }),
      ),
    ),
    authorId: v.optional(
      v.pipe(
        v.object({}),
        v.description('Account details of user which created the note'),
        v.metadata({
          examples: [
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
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Note created date/time'),
        v.metadata({ examples: ['2017-05-01T17:05:03.000Z'] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Note updated date/time'),
        v.metadata({ examples: ['2017-05-01T17:05:03.000Z'] }),
      ),
    ),
  }),
  v.description('Note Details'),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const NoteDataSchema = v.pipe(
  v.object({
    companyIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Company Ids linked to a note'),
        v.metadata({ examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']] }),
      ),
    ),
    contactIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact Ids linked to a note'),
        v.metadata({ examples: [[247, 1, 2]] }),
      ),
    ),
    dealIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Deal Ids linked to a note'),
        v.metadata({ examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']] }),
      ),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
      v.description(
        'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
      ),
      v.metadata({
        examples: [
          '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
        ],
      }),
    ),
  }),
  v.description('Note data to be saved'),
)

export type NoteData = v.InferOutput<typeof NoteDataSchema>

export const PipelineSchema = v.pipe(
  v.partial(
    v.object({
      pipeline: v.pipe(
        v.string(),
        v.description('Pipeline id'),
        v.metadata({ examples: ['5ea675e3da0dd085acaea610'] }),
      ),
      pipeline_name: v.pipe(
        v.string(),
        v.description('Pipeline Name'),
        v.metadata({ examples: ['Sales Pipeline'] }),
      ),
      stages: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Stage id'),
                  v.metadata({ examples: ['9e577ff7-8e42-4ab3-be26-2b5e01b42518'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Stage name'),
                  v.metadata({ examples: ['New'] }),
                ),
              }),
            ),
            v.description('Stage details'),
          ),
        ),
        v.description('List of pipeline stages'),
      ),
    }),
  ),
  v.description('Pipeline details with stages'),
)

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const PipelinesSchema = v.pipe(v.array(PipelineSchema), v.description('List of pipeline'))

export type Pipelines = v.InferOutput<typeof PipelinesSchema>

export const TaskSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique task id'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
      ),
    ),
    taskTypeId: v.pipe(
      v.string(),
      v.description('Id for type of task e.g Call / Email / Meeting etc.'),
      v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of task'),
      v.metadata({ examples: ['Task: Connect with client'] }),
    ),
    companiesIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Companies ids for companies a task is linked to'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    ),
    dealsIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Deal ids for deals a task is linked to'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    ),
    contactsIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact ids for contacts linked to this task'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    ),
    assignToId: v.optional(
      v.pipe(
        v.string(),
        v.description('Account id of the user assigned to this task'),
        v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Task due date and time'),
      v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description('Notes added to a task'),
        v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
      ),
    ),
    done: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the task is marked as done'),
        v.metadata({ examples: [false] }),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Task creation date/time'),
        v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Task last update date/time'),
        v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
      ),
    ),
  }),
  v.description('Task Details'),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskReminderSchema = v.pipe(
  v.object({
    types: v.pipe(
      v.array(v.picklist(['email', 'push'])),
      v.description('Type of task reminder e.g email, push'),
      v.metadata({ examples: [['email']] }),
    ),
    unit: v.pipe(
      v.picklist(['minutes', 'hours', 'weeks', 'days']),
      v.description('Unit of time before reminder is to be sent'),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Value of time unit before reminder is to be sent'),
      v.metadata({ examples: [10] }),
    ),
  }),
  v.description('Task reminder date/time for a task'),
)

export type TaskReminder = v.InferOutput<typeof TaskReminderSchema>

export const GetSmtpTemplateOverviewSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.description('Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
  ),
  doiTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  htmlContent: v.pipe(
    v.string(),
    v.description('HTML content of the template'),
    v.metadata({ examples: ['Your order n°xxxxx has been confirmed. Thanks for your purchase.'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the template'),
    v.metadata({ examples: [4] }),
  ),
  isActive: v.pipe(
    v.boolean(),
    v.description('Status of template (true=active, false=inactive)'),
    v.metadata({ examples: [true] }),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
    v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the template'),
    v.metadata({ examples: ['Order Confirmation - EN'] }),
  ),
  replyTo: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('Email defined as the "Reply to" for the template'),
    v.metadata({ examples: ['replyto@domain.com'] }),
  ),
  sender: v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('From email for the template'),
        v.metadata({ examples: ['contact@myshop.fr'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Sender id of the template'),
        v.metadata({ examples: [43] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Sender name for the template'),
        v.metadata({ examples: ['Mary from MyShop'] }),
      ),
    }),
  ),
  subject: v.pipe(
    v.string(),
    v.description('Subject of the template'),
    v.metadata({ examples: ['Thanks for your order !'] }),
  ),
  tag: v.pipe(
    v.string(),
    v.description('Tag of the template'),
    v.metadata({ examples: ['sports'] }),
  ),
  testSent: v.pipe(
    v.boolean(),
    v.description(
      'Status of test sending for the template (true=test email has been sent, false=test email has not been sent)',
    ),
    v.metadata({ examples: [true] }),
  ),
  toField: v.pipe(
    v.string(),
    v.description('Customisation of the "to" field for the template'),
    v.metadata({ examples: ['{FIRSTNAME} {LASTNAME}'] }),
  ),
  customTemplateId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID.',
      ),
      v.metadata({ examples: ['my-custom-template-001'] }),
    ),
  ),
})

export type GetSmtpTemplateOverview = v.InferOutput<typeof GetSmtpTemplateOverviewSchema>

export const SendTransacSmsSchema = v.intersect([
  v.object({
    organisationPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        v.metadata({ examples: ['MyCompany'] }),
      ),
    ),
    recipient: v.pipe(
      v.string(),
      v.description(
        "Mobile number to send SMS with the country code. Must contain between 6 and 15 digits, optionally prefixed with '+'.\n",
      ),
      v.metadata({ examples: ['33689965433'] }),
    ),
    sender: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description(
        'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters.** Alphanumeric sender names (up to 11 characters) must contain only letters and digits. Numeric sender names (12-15 characters) must contain only digits.\n',
      ),
      v.metadata({ examples: ['MyShop'] }),
    ),
    tag: v.optional(
      v.pipe(
        v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(10))]),
        v.description(
          'Tag of the message. Can be a single string or an array of strings (maximum 10 tags). Each tag must be a non-empty string.\n',
        ),
        v.metadata({ examples: ['accountValidation'] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['transactional', 'marketing']), 'transactional'),
      v.description(
        'Type of the SMS. Marketing SMS messages are those sent typically with marketing content. Transactional SMS messages are sent to individuals and are triggered in response to some action, such as a sign-up, purchase, etc.',
      ),
      v.metadata({ examples: ['marketing'] }),
    ),
    unicodeEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    webUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Webhook to call for each event triggered by the message (delivered etc.)'),
        v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
      ),
    ),
    params: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}. These are the placeholder variables in the template that will be replaced with the corresponding values passed in the params object. Applicable only if `templateId` is used.',
        ),
        v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
      ),
    ),
  }),
  v.union([
    v.pipe(
      v.object({
        templateId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Template ID to send SMS with the template. When provided, overrides the content parameter. Mandatory if 'content' is not passed.",
          ),
          v.metadata({ examples: [123] }),
        ),
        content: v.optional(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
      }),
      v.description('Send SMS using a template ID.'),
    ),
    v.pipe(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            "Content of the message. If more than **160 characters** long, will be sent as multiple text messages. Mandatory if 'templateId' is not passed, ignored if 'templateId' is passed.\n",
          ),
          v.metadata({ examples: ['Enter this code:CCJJG8 to validate your account'] }),
        ),
        templateId: v.optional(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
      }),
      v.description('Send SMS using direct content.'),
    ),
  ]),
])

export type SendTransacSms = v.InferOutput<typeof SendTransacSmsSchema>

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
      schema: v.object({
        code: v.pipe(
          v.picklist([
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
          ]),
          v.description('Error code displayed in case of a failure'),
          v.metadata({ examples: ['method_not_allowed'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Readable message associated to the failure'),
          v.metadata({ examples: ['POST Method is not allowed on this path'] }),
        ),
      }),
    },
  },
  description: 'bad request',
}
export const CustomRoleErrorResponse = {
  content: {
    'application/json': {
      schema: v.object({
        code: v.pipe(
          v.string(),
          v.description('Error code.'),
          v.metadata({ examples: ['forbidden'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Readable message associated to the failure.'),
          v.metadata({ examples: ['custom roles are only available for enterprise sub-accounts'] }),
        ),
        role_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Existing role with the same permissions (`role_duplicate_privileges` only).',
            ),
            v.metadata({ examples: ['6650f2a1c2b3d4e5f6a7b8c9'] }),
          ),
        ),
      }),
    },
  },
  description: 'Error',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the object created'),
          v.metadata({ examples: [5] }),
        ),
      }),
    },
  },
  description: 'successfully created',
}
export const CreatedProcessIdResponse = {
  content: {
    'application/json': {
      schema: v.object({
        processId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the process created'),
          v.metadata({ examples: [78] }),
        ),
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
  response: v.intersect([
    v.intersect([
      v.object({
        organization_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the organization'),
          v.metadata({ examples: ['5fa2b8c123456789abcdef01'] }),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier for the user'),
          v.metadata({ examples: [1234567] }),
        ),
        enterprise: v.pipe(
          v.boolean(),
          v.description('Indicates if the account has enterprise features'),
          v.metadata({ examples: [false] }),
        ),
        companyName: v.pipe(
          v.string(),
          v.description('Name of the company'),
          v.metadata({ examples: ['Acme Marketing Corp'] }),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Login Email'),
          v.metadata({ examples: ['michael.davis@example.com'] }),
        ),
        firstName: v.pipe(
          v.string(),
          v.description('First Name'),
          v.metadata({ examples: ['Michael'] }),
        ),
        lastName: v.pipe(
          v.string(),
          v.description('Last Name'),
          v.metadata({ examples: ['Davis'] }),
        ),
      }),
      v.partial(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(
                v.string(),
                v.description('City information'),
                v.metadata({ examples: ['New York'] }),
              ),
              country: v.pipe(
                v.string(),
                v.description('Country information'),
                v.metadata({ examples: ['United States'] }),
              ),
              street: v.pipe(
                v.string(),
                v.description('Street information'),
                v.metadata({ examples: ['456 Business Ave'] }),
              ),
              zipCode: v.pipe(
                v.string(),
                v.description('Zip Code information'),
                v.metadata({ examples: ['10001'] }),
              ),
            }),
            v.description('Address informations'),
          ),
        }),
      ),
    ]),
    v.object({
      marketingAutomation: v.optional(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
            ),
            v.metadata({ examples: [false] }),
          ),
          key: v.optional(
            v.pipe(
              v.string(),
              v.description('Marketing Automation Tracker ID'),
              v.metadata({ examples: ['ma8k2x9v4h7p3d6f1c5e8b2a'] }),
            ),
          ),
        }),
      ),
      plan: v.pipe(
        v.array(
          v.object({
            credits: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Remaining credits of the user'),
              v.metadata({ examples: [250] }),
            ),
            creditsType: v.pipe(
              v.literal('sendLimit'),
              v.description(
                'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
              ),
              v.metadata({ examples: ['sendLimit'] }),
            ),
            endDate: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Date of the period from which the plan will end\n(Unix timestamp format)',
                ),
                v.metadata({ examples: ['1753826567'] }),
              ),
            ),
            startDate: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Date of the period from which the plan will start\n(Unix timestamp format)',
                ),
                v.metadata({ examples: ['1751234567'] }),
              ),
            ),
            type: v.pipe(
              v.picklist(['payAsYouGo', 'free', 'subscription', 'sms']),
              v.description('Displays the plan type of the user'),
              v.metadata({ examples: ['subscription'] }),
            ),
          }),
        ),
        v.description('Information about your plans and credits'),
      ),
      planVerticals: v.optional(
        v.pipe(
          v.array(
            v.object({
              planCategory: v.pipe(
                v.picklist(['Marketing', 'Chat', 'CRM']),
                v.description('Category of the plan'),
                v.metadata({ examples: ['Marketing'] }),
              ),
              planType: v.pipe(
                v.string(),
                v.description('Type of plan within the category'),
                v.metadata({ examples: ['free'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the plan'),
                v.metadata({ examples: ['Free'] }),
              ),
              status: v.pipe(
                v.picklist(['active', 'inactive']),
                v.description('Current status of the plan'),
                v.metadata({ examples: ['active'] }),
              ),
              startDate: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Plan start date (Unix timestamp)'),
                  v.metadata({ examples: ['1751234567'] }),
                ),
              ),
              endDate: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Plan end date (Unix timestamp)'),
                  v.metadata({ examples: ['1753826567'] }),
                ),
              ),
              users: v.optional(
                v.pipe(
                  v.object({
                    purchasedSeats: v.pipe(
                      v.string(),
                      v.description('Number of purchased user seats'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    usedSeats: v.pipe(
                      v.string(),
                      v.description('Number of used user seats'),
                      v.metadata({ examples: ['1'] }),
                    ),
                  }),
                  v.description('User seat information for the plan'),
                ),
              ),
              credits: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                  ),
                  v.metadata({ examples: ['250'] }),
                ),
              ),
            }),
          ),
          v.description('Detailed information about different plan categories'),
        ),
      ),
      relay: v.pipe(
        v.object({
          data: v.pipe(
            v.object({
              port: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Port used for SMTP Relay'),
                v.metadata({ examples: [587] }),
              ),
              relay: v.pipe(
                v.string(),
                v.description('URL of the SMTP Relay'),
                v.metadata({ examples: ['smtp-relay.brevo.com'] }),
              ),
              userName: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email to use as login on transactional platform'),
                v.metadata({ examples: ['michael.davis@example.com'] }),
              ),
            }),
            v.description('Data regarding the transactional email account'),
          ),
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.description('Information about your transactional email account'),
      ),
    }),
  ]),
})

export const postCorporateGroupHandler = defineHandler({
  json: v.object({
    groupName: v.pipe(
      v.string(),
      v.description('The name of the group of sub-accounts'),
      v.metadata({ examples: ['My group'] }),
    ),
    subAccountIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Pass the list of sub-account Ids to be included in the group'),
        v.metadata({ examples: [[234322, 325553, 893432]] }),
      ),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const putCorporateGroupUnlinkGroupIdSubAccountsHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  json: v.object({
    subAccountIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('List of sub-account ids'),
      v.metadata({ examples: [[423432, 234323, 87678]] }),
    ),
  }),
})

export const getCorporateGroupIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.partial(
    v.object({
      group: v.partial(
        v.object({
          createdAt: v.pipe(v.string(), v.description('Group creation date')),
          groupName: v.pipe(v.string(), v.description('Name of the group')),
          id: v.pipe(v.string(), v.description('Group id')),
        }),
      ),
      'sub-accounts': v.array(
        v.partial(
          v.object({
            companyName: v.pipe(v.string(), v.description('Name of the sub-account organzation')),
            createdAt: v.pipe(
              v.string(),
              v.description('Creation date of the sub-account organzation'),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Id of the sub-account organzation'),
            ),
          }),
        ),
      ),
      users: v.array(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.description('Email address of the user')),
            firstName: v.pipe(v.string(), v.description('First name of the user')),
            lastName: v.pipe(v.string(), v.description('Last name of the user')),
          }),
        ),
      ),
    }),
  ),
})

export const putCorporateGroupIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      groupName: v.pipe(
        v.string(),
        v.description('The name of the group of sub-accounts'),
        v.metadata({ examples: ['My group'] }),
      ),
      subAccountIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Pass the list of sub-account Ids to be included in the group'),
        v.metadata({ examples: [[234322, 325553, 893432]] }),
      ),
    }),
  ),
})

export const deleteCorporateGroupIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getCorporateGroupsHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        groupName: v.pipe(v.string(), v.description('The name of the group of sub-accounts')),
        id: v.pipe(v.string(), v.description('Unique id of the group')),
      }),
    ),
  ),
})

export const getCorporateInvitedUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      type: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      users: v.pipe(
        v.array(
          v.object({
            email: v.pipe(
              v.string(),
              v.description('Email address of the user.'),
              v.metadata({ examples: ['master-user@company.com'] }),
            ),
            feature_access: v.pipe(
              v.partial(
                v.object({
                  analytics: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                          ],
                        }),
                      ),
                    ),
                    v.description('Analytics dashboard accessibility'),
                  ),
                  api_keys: v.pipe(
                    v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                    v.description('Api keys accessiblity.'),
                  ),
                  apps_management: v.pipe(
                    v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                    v.description('Apps management accessiblity | Not available in\nENTv2'),
                  ),
                  create_sub_organizations: v.pipe(
                    v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                    v.description(
                      'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                    ),
                  ),
                  manage_sub_organizations: v.pipe(
                    v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                    v.description(
                      'Authorization to manage and access sub-organizations\nin the admin account.',
                    ),
                  ),
                  my_plan: v.pipe(
                    v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                    v.description('My plan accessiblity.'),
                  ),
                  sub_organization_groups: v.pipe(
                    v.array(
                      v.pipe(v.string(), v.metadata({ examples: [['create', 'edit_delete']] })),
                    ),
                    v.description('Group creation, modification or deletion\naccessibility'),
                  ),
                  user_management: v.pipe(
                    v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                    v.description('User management accessiblity.'),
                  ),
                }),
              ),
              v.description(
                'Feature accessiblity given to the user. (Required only\nif status is active)',
              ),
            ),
            groups: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('group id'),
                    v.metadata({ examples: ['a5c4f22c08d9ed37ef1ca342'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('group name'),
                    v.metadata({ examples: ['My group'] }),
                  ),
                }),
              ),
              v.description('Admin user groups list'),
            ),
            is_owner: v.pipe(
              v.string(),
              v.description('Flag for indicating is user owner of the organization.'),
              v.metadata({ examples: [false] }),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the invited user.'),
              v.metadata({ examples: ['active'] }),
            ),
          }),
        ),
        v.description('Get invited users list'),
      ),
    }),
  ),
})

export const getCorporateIpHandler = defineHandler({
  response: v.array(
    v.partial(v.object({ domain: v.string(), ip: v.string(), transactional: v.boolean() })),
  ),
})

export const getCorporateMasterAccountHandler = defineHandler({
  response: v.partial(
    v.object({
      billingInfo: v.pipe(
        v.partial(
          v.object({
            address: v.pipe(
              v.partial(
                v.object({
                  countryCode: v.pipe(v.string(), v.description('Country code')),
                  locality: v.pipe(v.string(), v.description('Locality')),
                  postalCode: v.pipe(v.string(), v.description('Postal code')),
                  stateCode: v.pipe(v.string(), v.description('State code')),
                  streetAddress: v.pipe(v.string(), v.description('Street address')),
                }),
              ),
              v.description('Billing address of master account'),
            ),
            companyName: v.pipe(v.string(), v.description('Company name of master account')),
            email: v.pipe(v.string(), v.description('Billing email id of master account')),
            name: v.pipe(
              v.partial(
                v.object({
                  familyName: v.pipe(v.string(), v.description('Last name for billing')),
                  givenName: v.pipe(v.string(), v.description('First name for billing')),
                }),
              ),
              v.description('Billing name of master account holder'),
            ),
          }),
        ),
        v.description('Billing details of the master account organization'),
      ),
      companyName: v.pipe(v.string(), v.description('Company name of master account organization')),
      currencyCode: v.pipe(
        v.string(),
        v.description('Currency code of the master account organization'),
      ),
      email: v.pipe(v.string(), v.description('Email id of master account')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the master account organization'),
      ),
      planInfo: v.pipe(
        v.partial(
          v.object({
            currencyCode: v.pipe(v.string(), v.description('Plan currency')),
            features: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Name of the feature')),
                    quantity: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Quantity provided in the plan'),
                    ),
                    quantityWithOverages: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                      ),
                    ),
                    remaining: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Quantity remaining in the plan'),
                    ),
                    unitValue: v.pipe(v.string(), v.description('Unit value of the feature')),
                    used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Quantity consumed by master'),
                    ),
                    usedOverages: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('List of provided features in the plan'),
            ),
            nextBillingAt: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Timestamp of next billing date'),
            ),
            planPeriod: v.pipe(v.picklist(['month', 'year']), v.description('Plan period type')),
            price: v.pipe(v.number(), v.description('Plan amount')),
            subAccounts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of sub-accounts'),
            ),
          }),
        ),
        v.description('Plan details'),
      ),
      timezone: v.pipe(v.string(), v.description('Timezone of the master account organization')),
    }),
  ),
})

export const postCorporateSsoTokenHandler = defineHandler({
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('User email of admin account'),
      v.metadata({ examples: ['vipin+ent-user@brevo.com'] }),
    ),
  }),
  response: GetSsoTokenSchema,
})

export const getCorporateSubAccountHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    limit: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of subaccounts')),
      subAccounts: v.array(
        v.object({
          active: v.pipe(v.boolean(), v.description('Whether the sub-account is active or not')),
          companyName: v.pipe(v.string(), v.description('Name of the sub-account company')),
          createdAt: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Timestamp when the sub-account was created'),
          ),
          groups: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Group identifier')),
                  name: v.pipe(v.string(), v.description('Name of the group')),
                }),
              ),
            ),
            v.description('Group details'),
          ),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('id of the sub-account'),
          ),
        }),
      ),
    }),
  ),
})

export const postCorporateSubAccountHandler = defineHandler({
  json: v.pipe(
    v.object({
      companyName: v.pipe(v.string(), v.description('Set the name of the sub-account company')),
      email: v.pipe(v.string(), v.description('Email address for the organization')),
      groupIds: v.optional(
        v.pipe(v.array(v.string()), v.description('Set the group(s) for the sub-account')),
      ),
      language: v.optional(
        v.pipe(
          v.picklist(['en', 'fr', 'it', 'es', 'pt', 'de']),
          v.description('Set the language of the sub-account'),
        ),
      ),
      timezone: v.optional(
        v.pipe(v.string(), v.description('Set the timezone of the sub-account')),
      ),
    }),
    v.metadata({
      examples: [
        {
          companyName: 'Test Sub-account',
          email: 'test-sub@example.com',
          groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
          language: 'fr',
          timezone: 'Europe/Paris',
        },
      ],
    }),
  ),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the sub-account created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const postCorporateSubAccountIpAssociateHandler = defineHandler({
  json: v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Pass the list of sub-account Ids to be associated with the IP\naddress'),
      v.metadata({ examples: [[234322, 325553, 893432]] }),
    ),
    ip: v.pipe(v.string(), v.description('IP address'), v.metadata({ examples: ['103.11.32.88'] })),
  }),
  response: v.object({}),
})

export const putCorporateSubAccountIpDissociateHandler = defineHandler({
  json: v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
      v.metadata({ examples: [[234322, 325553, 893432]] }),
    ),
    ip: v.pipe(v.string(), v.description('IP address'), v.metadata({ examples: ['103.11.32.88'] })),
  }),
})

export const postCorporateSubAccountKeyHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the sub-account organization'),
      v.metadata({ examples: [3232323] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the API key'),
      v.metadata({ examples: ['My Api Key'] }),
    ),
  }),
  response: v.object({
    key: v.pipe(
      v.string(),
      v.description('API key'),
      v.metadata({ examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the API operation.'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
})

export const postCorporateSubAccountSsoTokenHandler = defineHandler({
  json: v.object({
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('User email of sub-account organization'),
        v.metadata({ examples: ['vipin+subaccount@brevo.com'] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the sub-account organization'),
      v.metadata({ examples: [3232323] }),
    ),
    target: v.optional(
      v.pipe(
        v.picklist([
          'automation',
          'email_campaign',
          'contacts',
          'landing_pages',
          'email_transactional',
          'senders',
          'sms_campaign',
          'sms_transactional',
        ]),
        v.description(
          '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
        ),
        v.metadata({ examples: ['contacts'] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
        ),
        v.metadata({ examples: ['https://app.brevo.com/senders/domain/list'] }),
      ),
    ),
  }),
  response: GetSsoTokenSchema,
})

export const getCorporateSubAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      companyName: v.pipe(v.string(), v.description('Sub-account company name')),
      email: v.pipe(v.string(), v.description('Email id of the sub-account organization')),
      groups: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Group id')),
              name: v.pipe(v.string(), v.description('Name of the group')),
            }),
          ),
        ),
        v.description('List of groups associated with the sub-account'),
      ),
      name: v.pipe(v.string(), v.description('Name of the sub-account user')),
      planInfo: v.pipe(
        v.partial(
          v.object({
            credits: v.pipe(
              v.partial(
                v.object({
                  emails: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of email messaging limits provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available email messaging limits for use'),
                        ),
                      }),
                    ),
                    v.description('Email credits remaining on the sub-account'),
                  ),
                  externalFeeds: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of externalFeeds messaging limits\nprovided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available externalFeeds messaging limits for use'),
                        ),
                      }),
                    ),
                    v.description('externalFeeds credits remaining on the sub-account'),
                  ),
                  sms: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of SMS messaging limits provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available SMS messaging limits for use'),
                        ),
                      }),
                    ),
                    v.description('SMS credits remaining on the sub-account'),
                  ),
                  whatsapp: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of whatsapp messaging limits provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available whatsapp messaging limits for use'),
                        ),
                      }),
                    ),
                    v.description('Whatsapp credits remaining on the sub-account'),
                  ),
                  wpSubscribers: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of Push sending limits provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available Push sending limits for use'),
                        ),
                      }),
                    ),
                    v.description('Push credits remaining on the sub-account'),
                  ),
                }),
              ),
              v.description('Credits quota and remaining credits on the sub-account'),
            ),
            features: v.pipe(
              v.partial(
                v.object({
                  inbox: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of inbox provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available inboxes for use'),
                        ),
                      }),
                    ),
                    v.description('Inbox details / Not applicable on ENTv2'),
                  ),
                  landingPage: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of landing pages provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available landing pages for use'),
                        ),
                      }),
                    ),
                    v.description('Landing page details / Not applicable on ENTv2'),
                  ),
                  salesUsers: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of sales users provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available sales users for use'),
                        ),
                      }),
                    ),
                    v.description('Sales and service users to use phone, sales and\nconversations'),
                  ),
                  users: v.pipe(
                    v.partial(
                      v.object({
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity of marketing users provided'),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Available marketing users for use'),
                        ),
                      }),
                    ),
                    v.description('Marketing users to manage the marketing channels'),
                  ),
                }),
              ),
              v.description('Features available on the sub-account'),
            ),
            planType: v.pipe(v.string(), v.description('type of the plan')),
          }),
        ),
        v.description('Sub-account plan details'),
      ),
    }),
  ),
})

export const deleteCorporateSubAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const putCorporateSubAccountIdApplicationsToggleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        analytics: v.pipe(
          v.boolean(),
          v.description(
            "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
          ),
        ),
        automation: v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Automation on the\nsub-account'),
        ),
        conversations: v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Conversations on the\nsub-account'),
        ),
        crm: v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Sales CRM on the sub-account'),
        ),
        'email-campaigns': v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Email Campaigns on the\nsub-account'),
        ),
        'facebook-ads': v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Facebook ads on the\nsub-account'),
        ),
        inbox: v.pipe(
          v.boolean(),
          v.description(
            'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
          ),
        ),
        'landing-pages': v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Landing pages on the\nsub-account'),
        ),
        meetings: v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Meetings on the sub-account'),
        ),
        'sms-campaigns': v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable SMS Marketing on the\nsub-account'),
        ),
        'transactional-emails': v.pipe(
          v.boolean(),
          v.description(
            'Set this field to enable or disable Transactional Email on the\nsub-account',
          ),
        ),
        'transactional-sms': v.pipe(
          v.boolean(),
          v.description(
            'Set this field to enable or disable Transactional SMS on the\nsub-account',
          ),
        ),
        'web-push': v.pipe(
          v.boolean(),
          v.description('Set this field to enable or disable Web Push on the sub-account'),
        ),
        whatsapp: v.pipe(
          v.boolean(),
          v.description(
            'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
          ),
        ),
      }),
    ),
    v.description('List of enable/disable applications on the sub-account'),
    v.metadata({
      examples: [
        {
          'landing-pages': true,
          meetings: true,
          'sms-campaigns': false,
          'web-push': false,
          whatsapp: true,
        },
      ],
    }),
  ),
})

export const putCorporateSubAccountIdPlanHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        credits: v.pipe(
          v.partial(
            v.object({
              email: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                ),
              ),
              externalFeeds: v.pipe(
                v.number(),
                v.description(
                  'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                ),
              ),
              sms: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                ),
              ),
              whatsapp: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                ),
              ),
              wpSubscribers: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                ),
              ),
            }),
          ),
          v.description('Credit details to update'),
        ),
        features: v.pipe(
          v.partial(
            v.object({
              inbox: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of inboxes / Not required on ENTv2'),
              ),
              landingPage: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of landing pages'),
              ),
              salesUsers: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of sales and service users | only available in ENT-V2'),
              ),
              users: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of multi-users'),
              ),
            }),
          ),
          v.description('Features details to update'),
        ),
      }),
    ),
    v.description('Details of the plan to be changed'),
    v.metadata({
      examples: [
        {
          credits: { email: 5000, externalFeeds: 1, sms: 2000, whatsapp: 100, wpSubscribers: -1 },
          features: { inbox: 10, landingPage: 20, salesUsers: 6, users: 15 },
        },
      ],
    }),
  ),
})

export const putCorporateSubAccountsPlanHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        credits: v.pipe(
          v.partial(
            v.object({
              email: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                ),
              ),
              externalFeeds: v.pipe(
                v.number(),
                v.description(
                  'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                ),
              ),
              sms: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                ),
              ),
              whatsapp: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                ),
              ),
              wpSubscribers: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                ),
              ),
            }),
          ),
          v.description('Credit details to update'),
        ),
        features: v.pipe(
          v.partial(
            v.object({
              landingPage: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of landing pages'),
              ),
              salesUsers: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of sales and service users | only available in ENT-V2'),
              ),
              users: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of multi-users'),
              ),
            }),
          ),
          v.description('Features details to update'),
        ),
        subAccountIds: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('List of sub-account ids'),
        ),
      }),
    ),
    v.description('Details of the plan to be changed'),
    v.metadata({
      examples: [
        {
          credits: { email: 5000, externalFeeds: 1, sms: 2000, whatsapp: 100, wpSubscribers: -1 },
          features: { landingPage: 20, salesUsers: 6, users: 15 },
          subAccountIds: [4534345, 987893, 876785],
        },
      ],
    }),
  ),
})

export const postCorporateUserInvitationSendHandler = defineHandler({
  json: v.object({
    all_features_access: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('All access to the features'),
      v.metadata({ examples: [true] }),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email address for the organization'),
      v.metadata({ examples: ['inviteuser@example.com'] }),
    ),
    groupIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Group Id'))),
        v.description('Ids of Group'),
        v.metadata({ examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']] }),
      ),
    ),
    privileges: v.array(
      v.pipe(
        v.partial(
          v.object({
            feature: v.pipe(
              v.picklist([
                'my_plan',
                'api',
                'user_management',
                'app_management',
                'sub_organization_groups',
                'create_sub_organizations',
                'manage_sub_organizations',
                'analytics',
                'security',
              ]),
              v.description('Feature name'),
              v.metadata({ examples: ['user_management'] }),
            ),
            permissions: v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'download_data',
                    'create_alerts',
                  ]),
                  v.metadata({
                    examples: [
                      "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                    ],
                  }),
                ),
              ),
              v.description('Permissions for a given feature'),
            ),
          }),
        ),
        v.description('Privileges given to the user'),
        v.metadata({
          examples: [
            [
              { feature: 'my_plan', permissions: ['all'] },
              { feature: 'api', permissions: ['none'] },
              { feature: 'user_management', permissions: ['all'] },
              { feature: 'app_management', permissions: ['all'] },
              { feature: 'sub_organization_groups', permissions: ['create', 'edit_delete'] },
              { feature: 'create_sub_organizations', permissions: ['all'] },
              { feature: 'manage_sub_organizations', permissions: ['all'] },
              {
                feature: 'analytics',
                permissions: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
              },
              { feature: 'security', permissions: ['all'] },
            ],
          ],
        }),
      ),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const putCorporateUserInvitationActionEmailHandler = defineHandler({
  param: v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() }),
  response: v.partial(
    v.object({ message: v.pipe(v.string(), v.description('Action success message')) }),
  ),
})

export const deleteCorporateUserRevokeEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
})

export const getCorporateUserEmailPermissionsHandler = defineHandler({
  param: v.object({ email: v.string() }),
  response: v.pipe(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address of the user.'),
        v.metadata({ examples: ['invitedUser@company.com'] }),
      ),
      feature_access: v.pipe(
        v.partial(
          v.object({
            analytics: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({
                    examples: [['create_alerts', 'download_data', 'my_looks', 'explore_create']],
                  }),
                ),
              ),
              v.description('Permission on analytics'),
            ),
            api_keys: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: ['all'] }),
                ),
              ),
              v.description('Permission on api keys'),
            ),
            apps_management: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: ['all'] }),
                ),
              ),
              v.description('Permission on apps management'),
            ),
            create_sub_organizations: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: ['all'] }),
                ),
              ),
              v.description('Permission on create sub-accounts'),
            ),
            manage_sub_organizations: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: ['all'] }),
                ),
              ),
              v.description('Permission on manage sub-accounts'),
            ),
            my_plan: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: ['all'] }),
                ),
              ),
              v.description('Permission on my plan'),
            ),
            sub_organization_groups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: [['create', 'edit_delete']] }),
                ),
              ),
              v.description('Permission on groups'),
            ),
            user_management: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Permission details'),
                  v.metadata({ examples: ['none'] }),
                ),
              ),
              v.description('Permission on user management'),
            ),
          }),
        ),
        v.description('Granular feature permissions given to the user.'),
      ),
      groups: v.array(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('group identifier'),
                v.metadata({ examples: ['6cbcxxxxxxxxxxxxxxxx457a'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Group name'),
                v.metadata({ examples: ['Staff'] }),
              ),
            }),
          ),
          v.description('Groups details'),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of the invited user.'),
        v.metadata({ examples: ['active / pending'] }),
      ),
    }),
    v.description('Check admin user permissions'),
  ),
})

export const putCorporateUserEmailPermissionsHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: v.object({
    all_features_access: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('All access to the features'),
      v.metadata({ examples: [true] }),
    ),
    privileges: v.array(
      v.pipe(
        v.partial(
          v.object({
            feature: v.pipe(
              v.picklist([
                'user_management',
                'api',
                'my_plan',
                'apps_management',
                'analytics',
                'sub_organization_groups',
                'create_sub_organizations',
                'manage_sub_organizations',
                'security',
              ]),
              v.description('feature name'),
              v.metadata({ examples: ['user_management'] }),
            ),
            permissions: v.pipe(
              v.array(
                v.picklist([
                  'all',
                  'none',
                  'create',
                  'edit_delete',
                  'create_alerts',
                  'download_data',
                  'my_looks',
                  'explore_create',
                ]),
              ),
              v.description('Permission for the feature'),
              v.metadata({ examples: [['all']] }),
            ),
          }),
        ),
        v.description('Permission on features'),
      ),
    ),
  }),
})

export const getOrganizationActivitiesHandler = defineHandler({
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    email: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: v.partial(
    v.object({
      logs: v.pipe(
        v.array(
          v.object({
            action: v.pipe(
              v.string(),
              v.description('Type of activity in the account.'),
              v.metadata({ examples: ['login-success'] }),
            ),
            date: v.pipe(
              v.string(),
              v.description('Time of the activity.'),
              v.metadata({ examples: ['2023-03-27T16:30:00Z'] }),
            ),
            user_agent: v.pipe(
              v.string(),
              v.description('Browser details of the user who performed the activity.'),
              v.metadata({
                examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
              }),
            ),
            user_email: v.pipe(
              v.string(),
              v.description('Email address of the user who performed activity in the\naccount.'),
              v.metadata({ examples: ['test@mycompany.com'] }),
            ),
            user_ip: v.pipe(
              v.string(),
              v.description('IP address of the user who performed activity in the\naccount.'),
              v.metadata({ examples: ['192.158.1.38'] }),
            ),
          }),
        ),
        v.description('Get user activity logs'),
      ),
    }),
  ),
})

export const getOrganizationInvitedUsersHandler = defineHandler({
  response: v.partial(
    v.object({
      users: v.pipe(
        v.array(
          v.object({
            email: v.pipe(
              v.string(),
              v.description('Email address of the user.'),
              v.metadata({ examples: ['pendingInvitedUser@company.com'] }),
            ),
            feature_access: v.pipe(
              v.partial(
                v.object({
                  conversations: v.pipe(
                    v.string(),
                    v.description('Conversations features accessiblity.'),
                    v.metadata({ examples: ['none'] }),
                  ),
                  crm: v.pipe(
                    v.string(),
                    v.description('CRM features accessiblity.'),
                    v.metadata({ examples: ['full'] }),
                  ),
                  marketing: v.pipe(
                    v.string(),
                    v.description('Marketing features accessiblity.'),
                    v.metadata({ examples: ['custom'] }),
                  ),
                }),
              ),
              v.description('Feature accessiblity given to the user.'),
            ),
            is_owner: v.pipe(
              v.string(),
              v.description('Flag for indicating is user owner of the organization.'),
              v.metadata({ examples: [true] }),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the invited user.'),
              v.metadata({ examples: ['active'] }),
            ),
          }),
        ),
        v.description('Get invited users list'),
      ),
    }),
  ),
})

export const getOrganizationRolesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    search: v.optional(v.string()),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of roles.'),
      v.metadata({ examples: [1] }),
    ),
    current_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    roles: v.array(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['6650f2a1c2b3d4e5f6a7b8c9'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Campaign manager'] })),
        users_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of users assigned to the role.'),
          v.metadata({ examples: [3] }),
        ),
        vertical_access: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Access level per product area (for example `marketing`, `crm`, `conversation`).',
            ),
          ),
        ),
      }),
    ),
  }),
})

export const postOrganizationRolesHandler = defineHandler({
  json: CustomRoleRequestSchema,
  response: v.object({
    id: v.pipe(
      v.string(),
      v.description('ID of the created role.'),
      v.metadata({ examples: ['6650f2a1c2b3d4e5f6a7b8c9'] }),
    ),
  }),
})

export const getOrganizationRolesRoleIdHandler = defineHandler({
  param: v.object({ roleId: v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['6650f2a1c2b3d4e5f6a7b8c9'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Campaign manager'] })),
    users_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    privileges: v.array(
      v.object({
        feature: v.pipe(v.string(), v.metadata({ examples: ['Email campaign'] })),
        permissions: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['Create / edit / delete'] })),
        ),
      }),
    ),
  }),
})

export const putOrganizationRolesRoleIdHandler = defineHandler({
  param: v.object({ roleId: v.string() }),
  json: CustomRoleRequestSchema,
})

export const deleteOrganizationRolesRoleIdHandler = defineHandler({
  param: v.object({ roleId: v.string() }),
})

export const putOrganizationUserInvitationRevokeEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  response: v.object({
    credit_notes: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['TEST-123'] }))),
        v.description('Credit note'),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the API operation.'),
      v.metadata({ examples: ['OK'] }),
    ),
  }),
})

export const postOrganizationUserInvitationSendHandler = defineHandler({
  json: InviteuserSchema,
  response: v.object({
    invoice_id: v.optional(v.pipe(v.string(), v.description('Invoice id'))),
    status: v.pipe(
      v.string(),
      v.description('Status of the API operation.'),
      v.metadata({ examples: ['OK'] }),
    ),
  }),
})

export const putOrganizationUserInvitationActionEmailHandler = defineHandler({
  param: v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() }),
  response: v.object({
    credit_notes: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['TEST-123'] }))),
        v.description('Credit note'),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the API operation.'),
      v.metadata({ examples: ['OK'] }),
    ),
  }),
})

export const postOrganizationUserUpdatePermissionsHandler = defineHandler({
  json: InviteuserSchema,
  response: v.object({
    credit_notes: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['TEST-123'] }))),
        v.description('Credit note'),
      ),
    ),
    invoice_id: v.optional(v.pipe(v.string(), v.description('Invoice id'))),
    status: v.pipe(
      v.string(),
      v.description('Status of the API operation.'),
      v.metadata({ examples: ['OK'] }),
    ),
  }),
})

export const getOrganizationUserEmailPermissionsHandler = defineHandler({
  param: v.object({ email: v.string() }),
  response: v.pipe(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address of the user.'),
        v.metadata({ examples: ['invitedUser@company.com'] }),
      ),
      privileges: v.pipe(
        v.array(
          v.object({
            feature: v.pipe(v.string(), v.metadata({ examples: ['Email campaign'] })),
            permissions: v.array(
              v.pipe(v.string(), v.metadata({ examples: ['Create / edit / delete'] })),
            ),
          }),
        ),
        v.description('Granular feature permissions given to the user.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of the invited user.'),
        v.metadata({ examples: ['active'] }),
      ),
    }),
    v.description('Check user permission'),
  ),
})

export const getProcessesHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(50n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of processes available on your account'),
      v.metadata({ examples: [198] }),
    ),
    processes: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unique identifier of the process'),
            v.metadata({ examples: [217] }),
          ),
          name: v.pipe(
            v.picklist([
              'IMPORTUSER',
              'SEARCH_EXPORT_USERS',
              'TRANS-CALC',
              'TRANS-GLOBAL-CALC',
              'CAMPAIGN_PROCESSING',
              'LIST_EXPORT',
              'CONTACT_EXPORT',
            ]),
            v.description('Name/type of the process'),
            v.metadata({ examples: ['IMPORTUSER'] }),
          ),
          status: v.pipe(
            v.picklist(['queued', 'processing', 'completed', 'failed', 'cancelled']),
            v.description('Current status of the process'),
            v.metadata({ examples: ['completed'] }),
          ),
          info: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  import: v.pipe(
                    v.partial(
                      v.object({
                        invalid_emails: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing invalid email addresses, or null if none',
                          ),
                        ),
                        duplicate_contact_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing duplicate contact IDs, or null if none',
                          ),
                        ),
                        duplicate_ext_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing duplicate external IDs, or null if none',
                          ),
                        ),
                        duplicate_email_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing duplicate email IDs, or null if none',
                          ),
                        ),
                        duplicate_phone_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing duplicate phone numbers, or null if none',
                          ),
                        ),
                        duplicate_whatsapp_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                          ),
                        ),
                        duplicate_landline_number_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'URL to CSV file containing duplicate landline numbers, or null if none',
                          ),
                        ),
                      }),
                    ),
                    v.description('Import process details with URLs to CSV reports'),
                  ),
                }),
              ),
              v.description(
                'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
              ),
            ),
          ),
          export_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
              ),
              v.metadata({
                examples: [
                  'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                ],
              }),
            ),
          ),
        }),
      ),
      v.description('List of background processes on your account'),
    ),
  }),
})

export const getProcessesProcessIdHandler = defineHandler({
  param: v.object({
    processId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier of the process'),
      v.metadata({ examples: [217] }),
    ),
    name: v.pipe(
      v.picklist([
        'IMPORTUSER',
        'SEARCH_EXPORT_USERS',
        'TRANS-CALC',
        'TRANS-GLOBAL-CALC',
        'CAMPAIGN_PROCESSING',
        'LIST_EXPORT',
        'CONTACT_EXPORT',
      ]),
      v.description('Name/type of the process'),
      v.metadata({ examples: ['IMPORTUSER'] }),
    ),
    status: v.pipe(
      v.picklist(['queued', 'processing', 'completed', 'failed', 'cancelled']),
      v.description('Current status of the process'),
      v.metadata({ examples: ['completed'] }),
    ),
    info: v.optional(
      v.pipe(
        v.partial(
          v.object({
            import: v.pipe(
              v.partial(
                v.object({
                  invalid_emails: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing invalid email addresses, or null if none',
                    ),
                  ),
                  duplicate_contact_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing duplicate contact IDs, or null if none',
                    ),
                  ),
                  duplicate_ext_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing duplicate external IDs, or null if none',
                    ),
                  ),
                  duplicate_email_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing duplicate email IDs, or null if none',
                    ),
                  ),
                  duplicate_phone_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing duplicate phone numbers, or null if none',
                    ),
                  ),
                  duplicate_whatsapp_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                    ),
                  ),
                  duplicate_landline_number_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'URL to CSV file containing duplicate landline numbers, or null if none',
                    ),
                  ),
                }),
              ),
              v.description('Import process details with URLs to CSV reports'),
            ),
          }),
        ),
        v.description(
          'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
        ),
      ),
    ),
    export_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
        ),
        v.metadata({
          examples: [
            'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
          ],
        }),
      ),
    ),
  }),
})

export const getSendersHandler = defineHandler({
  query: v.partial(v.object({ ip: v.string(), domain: v.string() })),
  response: v.partial(
    v.object({
      senders: v.pipe(
        v.array(
          v.object({
            active: v.pipe(
              v.boolean(),
              v.description('Status of sender (true=activated, false=deactivated)'),
              v.metadata({ examples: [true] }),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('From Email associated to the sender'),
              v.metadata({ examples: ['support@example.com'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Id of the sender'),
              v.metadata({ examples: [1] }),
            ),
            ips: v.pipe(
              v.array(
                v.object({
                  domain: v.pipe(
                    v.string(),
                    v.description('Domain of the IP'),
                    v.metadata({ examples: ['example.com'] }),
                  ),
                  ip: v.pipe(
                    v.string(),
                    v.description('Dedicated IP available in your account'),
                    v.metadata({ examples: ['203.0.113.100'] }),
                  ),
                  weight: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Weight of the IP for this sender'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description(
                'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('From Name associated to the sender'),
              v.metadata({ examples: ['Support Team'] }),
            ),
          }),
        ),
        v.description('List of the senders available in your account'),
      ),
    }),
  ),
})

export const postSendersHandler = defineHandler({
  json: v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'From email to use for the sender. A verification email will be\nsent to this address.',
      ),
      v.metadata({ examples: ['support@example.com'] }),
    ),
    ips: v.optional(
      v.pipe(
        v.array(
          v.object({
            domain: v.pipe(
              v.string(),
              v.description('Domain of the IP'),
              v.metadata({ examples: ['example.com'] }),
            ),
            ip: v.pipe(
              v.string(),
              v.description('Dedicated IP available in your account'),
              v.metadata({ examples: ['203.0.113.100'] }),
            ),
            weight: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(100n),
                ),
                v.description(
                  "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                ),
                v.metadata({ examples: [50] }),
              ),
            ),
          }),
        ),
        v.description(
          '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('From Name to use for the sender'),
      v.metadata({ examples: ['Support Team'] }),
    ),
  }),
  response: v.object({
    dkimError: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the Sender created'),
      v.metadata({ examples: [15] }),
    ),
    spfError: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
})

export const getSendersDomainsHandler = defineHandler({
  response: v.object({
    domains: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Unique identifier of the domain'),
            v.metadata({ examples: ['67e57b40130375f045064c45'] }),
          ),
          domain_name: v.pipe(
            v.string(),
            v.description('Domain name'),
            v.metadata({ examples: ['mycompany.com'] }),
          ),
          authenticated: v.pipe(
            v.boolean(),
            v.description(
              'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
            ),
            v.metadata({ examples: [true] }),
          ),
          verified: v.pipe(
            v.boolean(),
            v.description('Status of domain verification (true=verified, false=non\nverified)'),
            v.metadata({ examples: [true] }),
          ),
          ip: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Dedicated IP associated with domain (null if none)'),
              v.metadata({ examples: ['192.168.1.100'] }),
            ),
          ),
          provider: v.pipe(
            v.string(),
            v.description('DNS provider for the domain'),
            v.metadata({ examples: ['Cloudflare'] }),
          ),
          creator: v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description("Creator's user ID"),
                v.metadata({ examples: ['62e4fce597550d0b0177cb0c'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description("Creator's email address"),
                v.metadata({ examples: ['admin@mycompany.com'] }),
              ),
              creationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Domain creation date'),
                v.metadata({ examples: ['2025-03-27T16:22:24+00:00'] }),
              ),
            }),
            v.description('Information about who created the domain'),
          ),
        }),
      ),
      v.description('List of the domains available in your account'),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of domains'),
      v.metadata({ examples: [23] }),
    ),
    current_page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Current page number'),
      v.metadata({ examples: [1] }),
    ),
    total_pages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages'),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSendersDomainsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.description('Domain name to be added'),
      v.metadata({ examples: ['mycompany.com'] }),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the Domain created'),
      v.metadata({ examples: [5] }),
    ),
    domain_name: v.pipe(
      v.string(),
      v.description('Domain name'),
      v.metadata({ examples: ['mycompany.com'] }),
    ),
    domain_provider: v.optional(
      v.pipe(
        v.string(),
        v.description('Detected domain provider'),
        v.metadata({ examples: ['Cloudflare'] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('Success message with next steps'),
      v.metadata({
        examples: ['Domain added successfully. To authenticate it, add following DNS records'],
      }),
    ),
    dns_records: v.optional(
      v.pipe(
        v.object({
          brevo_code: v.pipe(
            v.object({
              host_name: v.pipe(
                v.string(),
                v.description('DNS record hostname'),
                v.metadata({ examples: ['@'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('DNS record type'),
                v.metadata({ examples: ['TXT'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('DNS record value'),
                v.metadata({ examples: ['brevo-code=abc123def456'] }),
              ),
              status: v.pipe(
                v.boolean(),
                v.description('Whether the record is properly configured'),
                v.metadata({ examples: [false] }),
              ),
            }),
            v.description('Brevo verification code record'),
          ),
          dkim_record: v.pipe(
            v.object({
              host_name: v.pipe(
                v.string(),
                v.description('DNS record hostname'),
                v.metadata({ examples: ['mail._domainkey'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('DNS record type'),
                v.metadata({ examples: ['TXT'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('DNS record value'),
                v.metadata({ examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'] }),
              ),
              status: v.pipe(
                v.boolean(),
                v.description('Whether the record is properly configured'),
                v.metadata({ examples: [false] }),
              ),
            }),
            v.description('DKIM authentication record'),
          ),
          dmarc_record: v.pipe(
            v.object({
              host_name: v.pipe(
                v.string(),
                v.description('DNS record hostname'),
                v.metadata({ examples: ['_dmarc'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('DNS record type'),
                v.metadata({ examples: ['TXT'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('DNS record value'),
                v.metadata({ examples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'] }),
              ),
              status: v.pipe(
                v.boolean(),
                v.description('Whether the record is properly configured'),
                v.metadata({ examples: [false] }),
              ),
            }),
            v.description('DMARC policy record'),
          ),
        }),
        v.description('DNS records required for domain authentication'),
      ),
    ),
  }),
})

export const getSendersDomainsDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  response: v.object({
    domain: v.pipe(
      v.string(),
      v.description('Domain name'),
      v.metadata({ examples: ['mycompany.com'] }),
    ),
    verified: v.pipe(
      v.boolean(),
      v.description('Status of domain verification (true=verified, false=non\nverified)'),
      v.metadata({ examples: [true] }),
    ),
    authenticated: v.pipe(
      v.boolean(),
      v.description(
        'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
      ),
      v.metadata({ examples: [false] }),
    ),
    dns_records: v.pipe(
      v.object({
        brevo_code: v.pipe(
          v.object({
            host_name: v.pipe(
              v.string(),
              v.description('DNS record hostname'),
              v.metadata({ examples: ['@'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('DNS record type'),
              v.metadata({ examples: ['TXT'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('DNS record value'),
              v.metadata({ examples: ['brevo-code=abc123def456'] }),
            ),
            status: v.pipe(
              v.boolean(),
              v.description('Whether the record is properly configured'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Brevo verification code record'),
        ),
        dkim_record: v.pipe(
          v.object({
            host_name: v.pipe(
              v.string(),
              v.description('DNS record hostname'),
              v.metadata({ examples: ['mail._domainkey'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('DNS record type'),
              v.metadata({ examples: ['TXT'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('DNS record value'),
              v.metadata({ examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'] }),
            ),
            status: v.pipe(
              v.boolean(),
              v.description('Whether the record is properly configured'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('DKIM authentication record'),
        ),
        dmarc_record: v.pipe(
          v.object({
            host_name: v.pipe(
              v.string(),
              v.description('DNS record hostname'),
              v.metadata({ examples: ['_dmarc'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('DNS record type'),
              v.metadata({ examples: ['TXT'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('DNS record value'),
              v.metadata({ examples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'] }),
            ),
            status: v.pipe(
              v.boolean(),
              v.description('Whether the record is properly configured'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('DMARC policy record'),
        ),
      }),
      v.description('DNS records configuration and status'),
    ),
  }),
})

export const deleteSendersDomainsDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
})

export const putSendersDomainsDomainNameAuthenticateHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  response: v.object({
    domain_name: v.pipe(
      v.string(),
      v.description('Domain name that was authenticated'),
      v.metadata({ examples: ['mycompany.com'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Success message confirming authentication'),
      v.metadata({ examples: ['Domain has been authenticated successfully.'] }),
    ),
  }),
})

export const getSendersIpsHandler = defineHandler({
  response: v.object({
    ips: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the dedicated IP'),
            v.metadata({ examples: [1] }),
          ),
          active: v.pipe(
            v.boolean(),
            v.description('Status of the IP (true=active, false=inactive)'),
            v.metadata({ examples: [true] }),
          ),
          domain: v.pipe(
            v.string(),
            v.description('Domain associated to the IP'),
            v.metadata({ examples: ['mailing.enterprise.com'] }),
          ),
          ip: v.pipe(
            v.string(),
            v.description('Dedicated IP address'),
            v.metadata({ examples: ['192.168.1.100'] }),
          ),
        }),
      ),
      v.description(
        'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
      ),
    ),
  }),
})

export const putSendersSenderIdHandler = defineHandler({
  param: v.object({
    senderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('From Email to update the sender'),
        v.metadata({ examples: ['newsupport@mycompany.com'] }),
      ),
      ips: v.pipe(
        v.array(
          v.object({
            domain: v.pipe(
              v.string(),
              v.description('Domain of the IP'),
              v.metadata({ examples: ['mycompany.com'] }),
            ),
            ip: v.pipe(
              v.string(),
              v.description('Dedicated IP available in your account'),
              v.metadata({ examples: ['192.168.1.100'] }),
            ),
            weight: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(100n),
                ),
                v.description(
                  "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                ),
                v.metadata({ examples: [50] }),
              ),
            ),
          }),
        ),
        v.description(
          '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('From Name to update the sender'),
        v.metadata({ examples: ['Support Team'] }),
      ),
    }),
  ),
})

export const deleteSendersSenderIdHandler = defineHandler({
  param: v.object({
    senderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getSendersSenderIdIpsHandler = defineHandler({
  param: v.object({
    senderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    ips: v.pipe(
      v.array(
        v.object({
          domain: v.pipe(
            v.string(),
            v.description('Domain associated to the IP'),
            v.metadata({ examples: ['mailing.enterprise.com'] }),
          ),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the dedicated IP'),
            v.metadata({ examples: [3] }),
          ),
          ip: v.pipe(
            v.string(),
            v.description('Dedicated IP address'),
            v.metadata({ examples: ['192.168.1.100'] }),
          ),
          weight: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Weight of the IP for this sender'),
            v.metadata({ examples: [75] }),
          ),
        }),
      ),
      v.description(
        'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
      ),
    ),
  }),
})

export const putSendersSenderIdValidateHandler = defineHandler({
  param: v.object({
    senderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    otp: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(999999)),
      v.description('6 digit OTP received on email'),
      v.metadata({ examples: [123456] }),
    ),
  }),
})

export const getWebhooksHandler = defineHandler({
  query: v.object({
    type: v.optional(v.picklist(['marketing', 'transactional', 'inbound']), 'transactional'),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.object({ webhooks: v.array(GetWebhookSchema) }),
})

export const postWebhooksHandler = defineHandler({
  json: v.object({
    auth: v.optional(
      v.pipe(
        v.partial(
          v.object({
            token: v.pipe(
              v.string(),
              v.description('Webhook authentication token'),
              v.metadata({ examples: ['test-auth-token1234'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('Type of authentication'),
              v.metadata({ examples: ['bearer'] }),
            ),
          }),
        ),
        v.description('Add authentication on webhook url'),
      ),
    ),
    batched: v.optional(
      v.pipe(
        v.boolean(),
        v.description('To send batched webhooks'),
        v.metadata({ examples: [true] }),
      ),
    ),
    channel: v.pipe(
      v.optional(v.picklist(['email', 'sms']), 'email'),
      v.description('Channel of the webhook'),
      v.metadata({ examples: ['email'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the webhook'),
        v.metadata({ examples: ['Webhook triggered on unsubscription'] }),
      ),
    ),
    domain: v.optional(
      v.pipe(
        v.string(),
        v.description('Inbound domain of webhook, required in case of event type\n`inbound`'),
        v.metadata({ examples: ['example.com'] }),
      ),
    ),
    events: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['unsubscribed'] }),
          ),
        ),
        v.description(
          'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              key: v.pipe(
                v.string(),
                v.description('Header key name'),
                v.metadata({ examples: ['cf-secret'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Header value'),
                v.metadata({ examples: ['test-header-value'] }),
              ),
            }),
          ),
        ),
        v.description('Custom headers to be send with webhooks'),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['transactional', 'marketing', 'inbound']), 'transactional'),
      v.description('Type of the webhook'),
      v.metadata({ examples: ['marketing'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL of the webhook'),
      v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const postWebhooksExportHandler = defineHandler({
  json: v.union([
    v.object({
      days: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter the history for a specific email'),
          v.metadata({ examples: ['example@brevo.com'] }),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
          ),
          v.metadata({ examples: ['2023-02-17'] }),
        ),
      ),
      event: v.pipe(
        v.picklist([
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
        ]),
        v.description('Filter the history for a specific event type'),
        v.metadata({ examples: ['request'] }),
      ),
      messageId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
          ),
          v.metadata({ examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'] }),
        ),
      ),
      notifyURL: v.pipe(
        v.string(),
        v.description('Webhook URL to receive CSV file link'),
        v.metadata({ examples: ['https://brevo.com'] }),
      ),
      sort: v.optional(
        v.pipe(
          v.string(),
          v.description('Sorting order of records (asc or desc)'),
          v.metadata({ examples: ['desc'] }),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
          ),
          v.metadata({ examples: ['2023-02-13'] }),
        ),
      ),
      type: v.pipe(
        v.picklist(['transactional', 'marketing']),
        v.description('Filter the history based on webhook type'),
        v.metadata({ examples: ['transactional'] }),
      ),
      webhookId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Filter the history for a specific webhook id'),
          v.metadata({ examples: [2345] }),
        ),
      ),
    }),
  ]),
  response: v.object({
    processId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the process created'),
      v.metadata({ examples: [78] }),
    ),
  }),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: GetWebhookSchema,
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.partial(
    v.object({
      auth: v.pipe(
        v.partial(
          v.object({
            token: v.pipe(
              v.string(),
              v.description('Webhook authentication token'),
              v.metadata({ examples: ['test-auth-token1234'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('Type of authentication'),
              v.metadata({ examples: ['bearer'] }),
            ),
          }),
        ),
        v.description('Add authentication on webhook url'),
      ),
      batched: v.pipe(
        v.boolean(),
        v.description('To send batched webhooks'),
        v.metadata({ examples: [true] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the webhook'),
        v.metadata({ examples: ['Webhook triggered on contact hardbounce'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('Inbound domain of webhook, used in case of event type `inbound`'),
        v.metadata({ examples: ['example.com'] }),
      ),
      events: v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['hardBounce'] }),
          ),
        ),
        v.description(
          '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
        ),
      ),
      headers: v.pipe(
        v.array(
          v.partial(
            v.object({
              key: v.pipe(
                v.string(),
                v.description('Header key name'),
                v.metadata({ examples: ['cf-secret'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Header value'),
                v.metadata({ examples: ['test-header-value'] }),
              ),
            }),
          ),
        ),
        v.description('Custom headers to be send with webhooks'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the webhook'),
        v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
      ),
    }),
  ),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getFeedsHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string()),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    authType: v.optional(v.picklist(['basic', 'token', 'noAuth'])),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of feeds'),
      v.metadata({ examples: [18] }),
    ),
    feeds: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('Unique identifier of the feed'),
            v.metadata({ examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the feed'),
            v.metadata({ examples: ['Product Catalog Feed'] }),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the external data source'),
            v.metadata({ examples: ['https://api.example.com/products'] }),
          ),
          authType: v.pipe(
            v.picklist(['basic', 'token', 'noAuth']),
            v.description('Authentication type for accessing the feed'),
            v.metadata({ examples: ['token'] }),
          ),
          username: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
              ),
              v.metadata({ examples: ['apiuser'] }),
            ),
          ),
          password: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
              ),
              v.metadata({ examples: ['apipass'] }),
            ),
          ),
          token: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
              ),
              v.metadata({ examples: ['abc123token456'] }),
            ),
          ),
          maxRetries: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
            v.description('Maximum number of retry attempts for failed requests'),
            v.metadata({ examples: [3] }),
          ),
          cache: v.pipe(
            v.boolean(),
            v.description('Whether to cache the feed response'),
            v.metadata({ examples: [true] }),
          ),
          headers: v.optional(
            v.pipe(
              v.nullable(
                v.array(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('Header name'),
                      v.metadata({ examples: ['Authorization'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('Header value'),
                      v.metadata({ examples: ['Bearer xyz789'] }),
                    ),
                  }),
                ),
              ),
              v.description('Custom HTTP headers for the feed request'),
            ),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Feed creation timestamp'),
            v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
          ),
          modifiedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Feed last modification timestamp'),
            v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
          ),
        }),
      ),
      v.description('List of external feeds'),
    ),
  }),
})

export const postFeedsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the feed'),
      v.metadata({ examples: ['Product Catalog Feed'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL of the external data source'),
      v.metadata({ examples: ['https://api.example.com/products'] }),
    ),
    authType: v.pipe(
      v.optional(v.picklist(['basic', 'token', 'noAuth']), 'noAuth'),
      v.description('Authentication type for accessing the feed'),
      v.metadata({ examples: ['token'] }),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description("Username for basic authentication (required if authType is 'basic')"),
        v.metadata({ examples: ['api_user'] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description("Password for basic authentication (required if authType is 'basic')"),
        v.metadata({ examples: ['secure_pass123'] }),
      ),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description("Token for token-based authentication (required if authType is 'token')"),
        v.metadata({ examples: ['token_abc123'] }),
      ),
    ),
    maxRetries: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 5),
      v.description('Maximum number of retry attempts for failed requests'),
      v.metadata({ examples: [3] }),
    ),
    cache: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to cache the feed response'),
      v.metadata({ examples: [true] }),
    ),
    headers: v.optional(
      v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Header name'),
              v.metadata({ examples: ['Authorization'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('Header value'),
              v.metadata({ examples: ['Bearer xyz789'] }),
            ),
          }),
        ),
        v.description('Custom HTTP headers for the feed request'),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('UUID of the created feed'),
      v.metadata({ examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'] }),
    ),
  }),
})

export const getFeedsUuidHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('Unique identifier of the feed'),
      v.metadata({ examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the feed'),
      v.metadata({ examples: ['Product Catalog Feed'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL of the external data source'),
      v.metadata({ examples: ['https://api.example.com/products'] }),
    ),
    authType: v.pipe(
      v.picklist(['basic', 'token', 'noAuth']),
      v.description('Authentication type for accessing the feed'),
      v.metadata({ examples: ['token'] }),
    ),
    username: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        ),
        v.metadata({ examples: ['api_user'] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        ),
        v.metadata({ examples: ['secure_pass123'] }),
      ),
    ),
    token: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
        ),
        v.metadata({ examples: ['token_abc123'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Header name'),
                v.metadata({ examples: ['Authorization'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Header value'),
                v.metadata({ examples: ['Bearer xyz789'] }),
              ),
            }),
          ),
        ),
        v.description('Custom HTTP headers for the feed request'),
      ),
    ),
    maxRetries: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
      v.description('Maximum number of retry attempts for failed requests'),
      v.metadata({ examples: [3] }),
    ),
    cache: v.pipe(
      v.boolean(),
      v.description('Whether to cache the feed response'),
      v.metadata({ examples: [true] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Feed creation timestamp'),
      v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
    ),
    modifiedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Feed last modification timestamp'),
      v.metadata({ examples: ['2025-09-18T13:29:27.208Z'] }),
    ),
  }),
})

export const putFeedsUuidHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the feed'),
        v.metadata({ examples: ['Updated Product Catalog'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the external data source'),
        v.metadata({ examples: ['https://api.newstore.com/products/v2'] }),
      ),
      authType: v.pipe(
        v.picklist(['basic', 'token', 'noAuth']),
        v.description('Authentication type for accessing the feed'),
        v.metadata({ examples: ['token'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Username for basic authentication'),
        v.metadata({ examples: ['apiuser'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('Password for basic authentication'),
        v.metadata({ examples: ['newsecurepass456'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description('Token for token-based authentication'),
        v.metadata({ examples: ['newabc123token789'] }),
      ),
      headers: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Header name'),
              v.metadata({ examples: ['X-API-Version'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('Header value'),
              v.metadata({ examples: ['v2'] }),
            ),
          }),
        ),
        v.description('Custom HTTP headers for the feed request'),
      ),
      maxRetries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
        v.description('Maximum number of retry attempts for failed requests'),
        v.metadata({ examples: [3] }),
      ),
      cache: v.pipe(
        v.boolean(),
        v.description('Whether to cache the feed response'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
})

export const deleteFeedsUuidHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
})

export const postObjectsObjectTypeBatchUpsertHandler = defineHandler({
  param: v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
  json: v.object({
    records: v.pipe(
      v.pipe(
        v.array(
          v.union([
            v.partial(
              v.object({
                associations: v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        object_type: v.pipe(
                          v.string(),
                          v.description('Type of the associated object'),
                          v.metadata({ examples: ['garage'] }),
                        ),
                        action: v.optional(
                          v.pipe(
                            v.picklist(['link', 'unlink']),
                            v.description(
                              'Action to perform on the association. - `link`: Create association between records (default if not provided) - `unlink`: Remove association between records. Idempotent — unlinking a non-existing association is a no-op success.\n',
                            ),
                            v.metadata({ examples: ['link'] }),
                          ),
                        ),
                        records: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                identifiers: v.pipe(
                                  v.partial(
                                    v.object({
                                      ext_id: v.pipe(
                                        v.string(),
                                        v.description(
                                          'External ID of the associated record in your system.',
                                        ),
                                        v.metadata({ examples: ['9ab4c8d2ef'] }),
                                      ),
                                      id: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Internal ID of the associated object record generated by Brevo.',
                                        ),
                                        v.metadata({ examples: [435435] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Identifiers for the associated object record. Provide either `ext_id` or `id`.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.minLength(1),
                          v.maxLength(100),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.maxLength(10),
                  ),
                  v.description(
                    'List of associations for the object record. Maximum 20 total entries allowed, with a maximum of 10 link actions and 10 unlink actions. Each entry specifies an object_type and an action (link or unlink). Unlink is idempotent — removing a non-existing association does not return an error. Both associated records must already exist before creating a link.\n',
                  ),
                ),
                attributes: v.pipe(
                  v.object({}),
                  v.description(
                    'Key-value pairs of attribute data for the object record. Each key must be the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be accepted — unknown keys are silently ignored. Minimum 1 attribute is required.\n\nFor `category` or `multiple_category` attributes, set the value to the option **key** (not the option label or option ID). You can find available option keys in the `options` array returned by the GET attributes endpoint, or in the frontend under each attribute\'s settings.\n\nFor example, use the option key "hybrid" not the label "Hybrid" — using the label will be silently ignored.\n\nFor `multiple_choice` type, pass an **array of option keys** (not display labels). For example, if options have keys `"sunroof"` and `"leather_seats"`, pass `["sunroof", "leather_seats"]`.\n',
                  ),
                  v.metadata({
                    examples: [
                      {
                        text_attribute: 'Metallic gray sedan',
                        number_attribute: 18500,
                        boolean_attribute: true,
                        date_attribute: '2023-10-17T07:54:25.242Z',
                        category_attribute: 'sedan',
                        user_attribute: 'user@example.com',
                        multiple_choice_attribute: ['sunroof', 'leather_seats'],
                        multiple_category_attribute: ['safety', 'comfort'],
                      },
                    ],
                  }),
                ),
                identifiers: v.pipe(
                  v.partial(
                    v.object({
                      ext_id: v.pipe(
                        v.string(),
                        v.description(
                          'ext_id is ID of record in the external system that client wants to store in the object system.',
                        ),
                      ),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Internal ID of the object record generated by Brevo'),
                        v.metadata({ examples: [16789] }),
                      ),
                    }),
                  ),
                  v.description(
                    "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID — can only be used for **updating** existing records, not for creation.\nNOTE:\n- This is an optional field. If no identifier is provided, Brevo auto-generates an internal ID that you can use for future operations.\n- If both `ext_id` and `id` are provided, `id` takes precedence and the operation is treated as an update. It is recommended to provide only one identifier per record.\n",
                  ),
                  v.metadata({ examples: [{ ext_id: '507f1f77bc' }] }),
                ),
              }),
            ),
          ]),
        ),
        v.minLength(1),
        v.maxLength(1000),
      ),
      v.description(
        'List of object records to be upsert. Each record can have attributes, identifiers, and associations.',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Batch object records are being processed'] }),
      ),
      processId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique Id for the batch process used to track the status of the batch. **How to use this processId:**   Refer to the [Get process status API](https://developers.brevo.com/reference/get-process) to check the execution status of this batch using the returned `processId`.',
        ),
        v.metadata({ examples: [21] }),
      ),
    }),
  ),
})

export const getObjectsObjectTypeRecordsHandler = defineHandler({
  param: v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
  query: v.object({
    limit: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(1000n),
    ),
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    association: v.optional(v.picklist(['true', 'false'])),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total number of object records for an object type.'),
        v.metadata({ examples: [350] }),
      ),
      records: v.array(
        v.partial(
          v.object({
            associations: v.pipe(
              v.array(
                v.union([
                  v.partial(
                    v.object({
                      object_type: v.pipe(
                        v.string(),
                        v.description('Type of the associated object'),
                        v.metadata({ examples: ['garage'] }),
                      ),
                      records: v.array(
                        v.union([
                          v.partial(
                            v.object({
                              identifiers: v.pipe(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Internal ID of the object record generated by Brevo',
                                      ),
                                      v.metadata({ examples: [12345] }),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Identifiers attached with the associated object record.',
                                ),
                              ),
                            }),
                          ),
                          v.partial(
                            v.object({
                              identifiers: v.pipe(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Internal ID of the object record generated by Brevo',
                                      ),
                                      v.metadata({ examples: [45678] }),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Identifiers attached with the associated object record.',
                                ),
                              ),
                            }),
                          ),
                        ]),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      object_type: v.pipe(
                        v.string(),
                        v.description('Type of the associated object'),
                        v.metadata({ examples: ['insurance'] }),
                      ),
                      records: v.array(
                        v.union([
                          v.partial(
                            v.object({
                              identifiers: v.pipe(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Internal ID of the insurance object record generated by Brevo',
                                      ),
                                      v.metadata({ examples: [98765] }),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Identifiers attached with the associated object record. Only includes the internal ID.',
                                ),
                              ),
                            }),
                          ),
                          v.partial(
                            v.object({
                              identifiers: v.pipe(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Internal ID of the insurance object record generated by Brevo',
                                      ),
                                      v.metadata({ examples: [87654] }),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Identifiers attached with the associated object record. Only includes the internal ID.',
                                ),
                              ),
                            }),
                          ),
                        ]),
                      ),
                    }),
                  ),
                ]),
              ),
              v.description(
                'List of associations for the object record. If association query param is true it will return 5 associated records per association.',
              ),
            ),
            attributes: v.pipe(
              v.object({}),
              v.description(
                'Key-value pairs of attribute data for the object record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be present.\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\n',
              ),
              v.metadata({
                examples: [
                  {
                    make: 'Toyota',
                    model: 'Corolla',
                    color: 'Black',
                    year: 2020,
                    engine_type: 'hybrid',
                  },
                ],
              }),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the object record was created'),
              v.metadata({ examples: ['2025-07-22T10:20:30Z'] }),
            ),
            identifiers: v.pipe(
              v.partial(
                v.object({
                  ext_id: v.pipe(
                    v.string(),
                    v.description('External ID of the record in your system.'),
                    v.metadata({ examples: ['507f1f77bc'] }),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Internal ID of the object record generated by Brevo.'),
                    v.metadata({ examples: [16789] }),
                  ),
                }),
              ),
              v.description(
                "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID.\n",
              ),
            ),
            updatedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the object record was last updated'),
              v.metadata({ examples: ['2025-07-22T10:20:30Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postObjectsObjectTypeBatchDeleteHandler = defineHandler({
  param: v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
  json: v.partial(
    v.object({
      identifiers: v.pipe(
        v.union([
          v.object({
            ids: v.pipe(
              v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(1000)),
              v.description('List of object record IDs'),
              v.metadata({ examples: [[101, 102, 103]] }),
            ),
          }),
          v.object({
            ext_ids: v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(1000)),
              v.description('List of external record identifiers'),
              v.metadata({ examples: [['ext-001', 'ext-002']] }),
            ),
          }),
        ]),
        v.description(
          'Either `ids` or `ext_ids` must be provided, but not both in the same request.',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      processId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Identifier for batch process tracking'),
        v.metadata({ examples: [21] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Batch object records are being processed for deletion'] }),
      ),
    }),
  ),
})

export const getObjectsObjectTypeAssociatedRecordsHandler = defineHandler({
  param: v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
  query: v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.metadata({ examples: [16789] }),
      ),
    ),
    ext_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['507f1f77bc'] }))),
    email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['jane.doe@example.com'] }))),
    sms: v.optional(v.pipe(v.string(), v.metadata({ examples: ['33612345678'] }))),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(5),
      ),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        '0',
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
  response: v.partial(
    v.object({
      has_more: v.pipe(
        v.boolean(),
        v.description('`true` when at least one more associated record exists after this page.'),
        v.metadata({ examples: [true] }),
      ),
      items: v.pipe(
        v.array(
          v.partial(
            v.object({
              object: v.pipe(
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.object({}),
                      v.description(
                        'Key-value pairs of attribute data for the associated record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type").\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\nFor contacts, attribute keys are returned in lowercase, for example `email`, `first_name`, `last_name`, `sms` and `ext_id`.\n',
                      ),
                      v.metadata({ examples: [{ name: 'Downtown Motors', city: 'Paris' }] }),
                    ),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Timestamp when the associated record was created. Not returned for contacts.',
                      ),
                      v.metadata({ examples: ['2026-07-22T10:20:30Z'] }),
                    ),
                    ext_id: v.pipe(
                      v.string(),
                      v.description(
                        'External ID of the associated record in your system. Not returned for contacts, whose external ID is available as `attributes.ext_id`.',
                      ),
                      v.metadata({ examples: ['f7e8d9c0ba'] }),
                    ),
                    id: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Internal ID of the associated record generated by Brevo.'),
                      v.metadata({ examples: [12345] }),
                    ),
                    updated_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Timestamp when the associated record was last updated. Not returned for contacts.',
                      ),
                      v.metadata({ examples: ['2026-07-22T10:20:30Z'] }),
                    ),
                  }),
                ),
                v.description(
                  'The associated record. `ext_id`, `attributes`, `created_at` and `updated_at` are omitted when they are not available for the record.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description('Object type of the associated record.'),
                v.metadata({ examples: ['garage'] }),
              ),
            }),
          ),
        ),
        v.description(
          'Associated records for this page, up to 20 per page. Fewer when the last page is reached, empty when the source record has no matching associations.',
        ),
      ),
      offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The offset that was requested.'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
})

export const getContactsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    modifiedSince: v.optional(v.string()),
    createdSince: v.optional(v.string()),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.maxLength(20),
      ),
    ),
    segmentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    listIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    filter: v.optional(v.string()),
  }),
  response: GetContactsSchema,
})

export const postContactsHandler = defineHandler({
  json: v.object({
    attributes: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.number(), v.string(), v.boolean(), v.array(v.string())])),
        v.description(
          'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
        ),
        v.metadata({
          examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
        }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
        ),
        v.metadata({ examples: ['elly@example.com'] }),
      ),
    ),
    emailBlacklisted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    ext_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Pass your own Id to create a contact.'),
        v.metadata({ examples: ['externalId'] }),
      ),
    ),
    listIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of the list to add the contact to'),
            v.metadata({ examples: [36] }),
          ),
        ),
        v.description('Ids of the lists to add the contact to'),
      ),
    ),
    smsBlacklisted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set this field to blacklist the contact for SMS (smsBlacklisted = true)'),
        v.metadata({ examples: [false] }),
      ),
    ),
    smtpBlacklistSender: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description(
          'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
        ),
      ),
    ),
    updateEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Facilitate to update the existing contact in the same request (updateEnabled = true)',
      ),
      v.metadata({ examples: [false] }),
    ),
    forceMerge: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
      ),
      v.metadata({ examples: [true] }),
    ),
    getId: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, the response returns the `id` of the surviving contact after merge.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the contact when a new contact is created'),
        v.metadata({ examples: [122] }),
      ),
    }),
  ),
})

export const getContactsAttributesHandler = defineHandler({
  response: v.object({
    attributes: v.pipe(
      v.array(
        v.object({
          calculatedValue: v.optional(
            v.pipe(
              v.string(),
              v.description('Calculated value formula'),
              v.metadata({ examples: ['COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]'] }),
            ),
          ),
          category: v.pipe(
            v.picklist(['normal', 'transactional', 'category', 'calculated', 'global']),
            v.description('Category of the attribute'),
            v.metadata({ examples: ['category'] }),
          ),
          enumeration: v.optional(
            v.pipe(
              v.array(
                v.object({
                  label: v.pipe(
                    v.string(),
                    v.description('Label of the "category" type attribute'),
                    v.metadata({ examples: ['Women'] }),
                  ),
                  value: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  valueStr: v.pipe(
                    v.string(),
                    v.description(
                      'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                    ),
                    v.metadata({ examples: ['1'] }),
                  ),
                }),
              ),
              v.description('Parameter only available for "category" type attributes.'),
            ),
          ),
          multiCategoryOptions: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Options of the "multiple-choice" type attribute'),
                  v.metadata({ examples: ['USA'] }),
                ),
              ),
              v.description('Parameter only available for "multiple-choice" type attributes.'),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the attribute'),
            v.metadata({ examples: ['LASTNAME'] }),
          ),
          type: v.optional(
            v.pipe(
              v.picklist(['text', 'date', 'float', 'id', 'boolean', 'multiple-choice', 'user']),
              v.description('Type of the attribute'),
              v.metadata({ examples: ['text'] }),
            ),
          ),
        }),
      ),
      v.description('Listing of available contact attributes in your account'),
    ),
  }),
})

export const putContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: v.object({
    attributeCategory: v.picklist(['category', 'calculated', 'global', 'normal']),
    attributeName: v.string(),
  }),
  json: v.partial(
    v.object({
      enumeration: v.pipe(
        v.array(
          v.object({
            label: v.pipe(
              v.string(),
              v.description('Label of the value'),
              v.metadata({ examples: ['Men'] }),
            ),
            value: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Id of the value'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description(
          'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        ),
      ),
      multiCategoryOptions: v.pipe(
        v.array(v.string()),
        v.description(
          'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        ),
        v.metadata({ examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'] }),
      ),
    }),
  ),
})

export const postContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: v.object({
    attributeCategory: v.picklist(['normal', 'transactional', 'category', 'calculated', 'global']),
    attributeName: v.string(),
  }),
  json: v.partial(
    v.object({
      enumeration: v.pipe(
        v.array(
          v.object({
            label: v.pipe(
              v.string(),
              v.description('Label of the value'),
              v.metadata({ examples: ['Women'] }),
            ),
            value: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Id of the value'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description(
          'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        ),
      ),
      isRecurring: v.pipe(
        v.boolean(),
        v.description(
          "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        ),
        v.metadata({ examples: [true] }),
      ),
      multiCategoryOptions: v.pipe(
        v.array(v.string()),
        v.description(
          'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'text',
          'date',
          'float',
          'boolean',
          'id',
          'category',
          'multiple-choice',
          'user',
        ]),
        v.description(
          "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
        ),
        v.metadata({ examples: ['text'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        ),
        v.metadata({ examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'] }),
      ),
    }),
  ),
})

export const deleteContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: v.object({
    attributeCategory: v.picklist(['normal', 'transactional', 'category', 'calculated', 'global']),
    attributeName: v.string(),
  }),
})

export const deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionHandler =
  defineHandler({
    param: v.object({
      attributeType: v.literal('multiple-choice'),
      multipleChoiceAttribute: v.string(),
      multipleChoiceAttributeOption: v.string(),
    }),
  })

export const postContactsBatchHandler = defineHandler({
  json: v.partial(
    v.object({
      contacts: v.pipe(
        v.array(
          v.partial(
            v.object({
              attributes: v.pipe(
                v.record(v.string(), v.any()),
                v.description(
                  'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
                ),
                v.metadata({
                  examples: [{ EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' }],
                }),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description(
                  'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                ),
                v.metadata({ examples: ['elly@example.com'] }),
              ),
              emailBlacklisted: v.pipe(
                v.boolean(),
                v.description(
                  'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
                ),
                v.metadata({ examples: [false] }),
              ),
              ext_id: v.pipe(
                v.string(),
                v.description('Pass your own Id to update ext_id of a contact.'),
                v.metadata({ examples: ['UpdateExternalId'] }),
              ),
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                ),
                v.metadata({ examples: [31] }),
              ),
              listIds: v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Id of the list to add the contact to'),
                    v.metadata({ examples: [65] }),
                  ),
                ),
                v.description('Ids of the lists to add the contact to'),
              ),
              sms: v.pipe(
                v.string(),
                v.description(
                  'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                ),
                v.metadata({ examples: ['+91xxxxxxxxxx'] }),
              ),
              smsBlacklisted: v.pipe(
                v.boolean(),
                v.description(
                  'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
                ),
                v.metadata({ examples: [true] }),
              ),
              smtpBlacklistSender: v.pipe(
                v.array(v.pipe(v.string(), v.email())),
                v.description(
                  'transactional email forbidden sender for contact. Use only for email Contact',
                ),
              ),
              unlinkListIds: v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Id of the list to remove the contact from'),
                    v.metadata({ examples: [36] }),
                  ),
                ),
                v.description('Ids of the lists to remove the contact from'),
              ),
            }),
          ),
        ),
        v.description('List of contacts to be updated'),
      ),
    }),
  ),
})

export const postContactsDoubleOptinConfirmationHandler = defineHandler({
  json: v.object({
    attributes: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.number(), v.string(), v.boolean(), v.array(v.string())])),
        v.description(
          "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
        ),
        v.metadata({
          examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
        }),
      ),
    ),
    contactPixelTrackingConsent: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
      ),
      v.metadata({ examples: ['elly@example.com'] }),
    ),
    excludeListIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of the list'),
            v.metadata({ examples: [36] }),
          ),
        ),
        v.description('Lists under user account where contact should not be added'),
      ),
    ),
    includeListIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the list'),
          v.metadata({ examples: [36] }),
        ),
      ),
      v.description('Lists under user account where contact should be added'),
    ),
    redirectionUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
      ),
      v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
    ),
    templateId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the Double opt-in (DOI) template'),
      v.metadata({ examples: [2] }),
    ),
  }),
})

export const postContactsExportHandler = defineHandler({
  json: v.object({
    customContactFilter: v.pipe(
      v.partial(
        v.object({
          actionForContacts: v.pipe(
            v.picklist(['allContacts', 'subscribed', 'unsubscribed', 'unsubscribedPerList']),
            v.description(
              '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
            ),
          ),
          actionForEmailCampaigns: v.pipe(
            v.picklist([
              'openers',
              'nonOpeners',
              'clickers',
              'nonClickers',
              'unsubscribed',
              'hardBounces',
              'softBounces',
            ]),
            v.description(
              '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
            ),
          ),
          actionForSmsCampaigns: v.pipe(
            v.picklist(['hardBounces', 'softBounces', 'unsubscribed']),
            v.description(
              '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
            ),
          ),
          createdSince: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
            ),
            v.metadata({ examples: ['2026-10-01T00:00:00.000Z'] }),
          ),
          emailCampaignId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
            ),
            v.metadata({ examples: [12] }),
          ),
          listId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
            ),
            v.metadata({ examples: [2] }),
          ),
          modifiedSince: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
            ),
            v.metadata({ examples: ['2026-10-01T00:00:00.000Z'] }),
          ),
          segmentId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
            ),
            v.metadata({ examples: [2] }),
          ),
          smsCampaignId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
            ),
            v.metadata({ examples: [12] }),
          ),
        }),
      ),
      v.description('Set the filter for the contacts to be exported.\n'),
    ),
    disableNotification: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'To avoid generating the email notification upon contact export, pass **true**',
      ),
      v.metadata({ examples: [false] }),
    ),
    exportAttributes: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['NAME'] }))),
        v.description(
          "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
        ),
      ),
    ),
    exportMandatoryAttributes: v.pipe(
      v.optional(v.boolean(), true),
      v.description('To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME'),
      v.metadata({ examples: [false] }),
    ),
    exportMetadata: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['_listIds'] }))),
        v.description('Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.'),
      ),
    ),
    exportDateInUTC: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
      ),
      v.metadata({ examples: [true] }),
    ),
    exportSubscriptionStatus: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['email_marketing'] }))),
        v.description(
          'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
        ),
      ),
    ),
    notifyUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
      ),
    ),
  }),
  response: v.object({
    processId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the process created'),
      v.metadata({ examples: [78] }),
    ),
  }),
})

export const getContactsFoldersHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(50n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of folders available in your account'),
        v.metadata({ examples: [10] }),
      ),
      folders: v.array(GetFolderSchema),
    }),
  ),
})

export const postContactsFoldersHandler = defineHandler({
  json: CreateUpdateFolderSchema,
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getContactsFoldersFolderIdHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: GetFolderSchema,
})

export const putContactsFoldersFolderIdHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateUpdateFolderSchema,
})

export const deleteContactsFoldersFolderIdHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getContactsFoldersFolderIdListsHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(50n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of lists in the folder'),
        v.metadata({ examples: [6] }),
      ),
      lists: v.array(GetListSchema),
    }),
  ),
})

export const postContactsImportHandler = defineHandler({
  json: v.object({
    disableNotification: v.pipe(
      v.optional(v.boolean(), false),
      v.description('To disable email notification'),
      v.metadata({ examples: [false] }),
    ),
    emailBlacklist: v.pipe(
      v.optional(v.boolean(), false),
      v.description('To blacklist all the contacts for email'),
      v.metadata({ examples: [false] }),
    ),
    emptyContactsAttributes: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    fileBody: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
        ),
        v.metadata({
          examples: [
            'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
          ],
        }),
      ),
    ),
    fileUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
        ),
        v.metadata({ examples: ['https://importfile.domain.com'] }),
      ),
    ),
    jsonBody: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                attributes: v.pipe(v.any(), v.description('List of attributes to be imported')),
                email: v.string(),
              }),
            ),
            v.metadata({
              examples: [
                {
                  attributes: {
                    BIRTHDAY: '11/02/1989',
                    COUNTRY: 'DE',
                    FNAME: 'Dicky',
                    LANDLINE_NUMBER: '33689965433',
                    LNAME: 'Noemi',
                    PREFERED_COLOR: 'BLACK',
                    SMS: '33689965433',
                    WHATSAPP: '33689965433',
                  },
                  email: 'ndicky0@ocn.ne.jp',
                },
              ],
            }),
          ),
        ),
        v.description(
          '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
        ),
      ),
    ),
    listIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('List Id in which the contacts shall be imported'),
            v.metadata({ examples: [76] }),
          ),
        ),
        v.description(
          '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
        ),
      ),
    ),
    consentGroupIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Consent group Id'),
            v.metadata({ examples: [1] }),
          ),
        ),
        v.description(
          '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
        ),
      ),
    ),
    newList: v.optional(
      v.pipe(
        v.partial(
          v.object({
            folderId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
              ),
              v.metadata({ examples: [2] }),
            ),
            listName: v.pipe(
              v.string(),
              v.description(
                'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
              ),
              v.metadata({ examples: ['ContactImport - 2017-05'] }),
            ),
          }),
        ),
        v.description(
          'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
        ),
      ),
    ),
    notifyUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
      ),
    ),
    smsBlacklist: v.pipe(
      v.optional(v.boolean(), false),
      v.description('To blacklist all the contacts for sms'),
      v.metadata({ examples: [false] }),
    ),
    updateExistingContacts: v.pipe(
      v.optional(v.boolean(), true),
      v.description('To facilitate the choice to update the existing contacts'),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.object({
    processId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the process created'),
      v.metadata({ examples: [78] }),
    ),
  }),
})

export const getContactsListsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(50n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of lists in your account'),
        v.metadata({ examples: [150] }),
      ),
      lists: v.pipe(
        v.array(
          v.intersect([
            GetListSchema,
            v.object({
              folderId: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('ID of the folder'),
                v.metadata({ examples: [2] }),
              ),
            }),
          ]),
        ),
        v.description('Listing of all the lists available in your account'),
      ),
    }),
  ),
})

export const postContactsListsHandler = defineHandler({
  json: v.object({
    folderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the parent folder in which this list is to be created'),
      v.metadata({ examples: [2] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the list'),
      v.metadata({ examples: ['Magento Customer - ES'] }),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getContactsListsListIdHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ startDate: v.string(), endDate: v.string() })),
  response: v.intersect([
    GetListSchema,
    v.object({
      campaignStats: v.optional(
        v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign'),
              v.metadata({ examples: [143] }),
            ),
            stats: GetCampaignStatsSchema,
          }),
        ),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
        v.metadata({ examples: ['2017-03-13T17:05:09Z'] }),
      ),
      dynamicList: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      folderId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the folder'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ]),
})

export const putContactsListsListIdHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.partial(
    v.object({
      folderId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
        ),
        v.metadata({ examples: [2] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
        ),
        v.metadata({ examples: ['Magento Customer - ES'] }),
      ),
    }),
  ),
})

export const deleteContactsListsListIdHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getContactsListsListIdContactsHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    modifiedSince: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: GetContactsSchema,
})

export const postContactsListsListIdContactsAddHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.union([
    v.partial(
      v.object({
        emails: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email to add to a list'),
                v.metadata({ examples: ['john.smith@contact.com'] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(150),
          ),
          v.description(
            'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        ids: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('ID to add to a list'),
                v.metadata({ examples: [10] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(150),
          ),
          v.description(
            'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        extIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('EXT_ID to add to a list'),
                v.metadata({ examples: ['ext132'] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(150),
          ),
          v.description(
            'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
          ),
        ),
      }),
    ),
  ]),
  response: PostContactInfoSchema,
})

export const postContactsListsListIdContactsRemoveHandler = defineHandler({
  param: v.object({
    listId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.union([
    v.partial(
      v.object({
        emails: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email to remove from a list'),
                v.metadata({ examples: ['john.smith@contact.com'] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(150),
          ),
          v.description(
            "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        ids: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('ID to remove from a list'),
                v.metadata({ examples: [10] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(150),
          ),
          v.description(
            "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        all: v.pipe(
          v.boolean(),
          v.description(
            "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        extIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('EXT_ID to remove from a list'),
                v.metadata({ examples: ['ext132'] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(150),
          ),
          v.description(
            "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
          ),
        ),
      }),
    ),
  ]),
  response: PostContactInfoSchema,
})

export const getContactsSegmentsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(50n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of Segments in your account'),
        v.metadata({ examples: [10] }),
      ),
      segments: v.pipe(
        v.array(
          v.object({
            categoryName: v.pipe(
              v.string(),
              v.description('Name of the Segment Category'),
              v.metadata({ examples: ['New Category'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the segment'),
              v.metadata({ examples: [23] }),
            ),
            segmentName: v.pipe(
              v.string(),
              v.description('Name of the Segment'),
              v.metadata({ examples: ['My Segment'] }),
            ),
            updatedAt: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                ),
                v.metadata({ examples: ['2017-03-13T17:05:09Z'] }),
              ),
            ),
          }),
        ),
        v.description('Listing of all the segments available in your account'),
      ),
    }),
  ),
})

export const getContactsConsentGroupsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(50n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    name: v.optional(v.string()),
    signupMode: v.optional(v.picklist(['manual', 'automatic'])),
  }),
  response: ConsentGroupsListResponseSchema,
})

export const postContactsConsentGroupsHandler = defineHandler({
  json: CreateConsentGroupRequestSchema,
  response: ConsentGroupSchema,
})

export const getContactsConsentGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ConsentGroupSchema,
})

export const putContactsConsentGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdateConsentGroupRequestSchema,
  response: ConsentGroupSchema,
})

export const deleteContactsConsentGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getContactsIdentifierHandler = defineHandler({
  param: v.object({
    identifier: v.union([
      v.string(),
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ]),
  }),
  query: v.partial(
    v.object({
      identifierType: v.picklist([
        'email_id',
        'phone_id',
        'contact_id',
        'ext_id',
        'whatsapp_id',
        'landline_number_id',
      ]),
      startDate: v.string(),
      endDate: v.string(),
    }),
  ),
  response: v.intersect([
    GetContactDetailsSchema,
    v.object({
      statistics: v.pipe(
        v.partial(
          v.object({
            clicked: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  links: v.pipe(
                    v.array(
                      v.object({
                        count: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Number of clicks on this link for the campaign'),
                          v.metadata({ examples: [1] }),
                        ),
                        eventTime: v.pipe(
                          v.string(),
                          v.description('UTC date-time of the event'),
                          v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                        ),
                        ip: v.pipe(
                          v.string(),
                          v.description('IP from which the user has clicked on the link'),
                          v.metadata({ examples: ['165.87.3.15'] }),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.description('URL of the clicked link'),
                          v.metadata({ examples: ['www.myshop.com'] }),
                        ),
                      }),
                    ),
                    v.description('Listing of the clicked links for the campaign'),
                  ),
                }),
              ),
              v.description('Listing of the clicks generated by the contact'),
            ),
            complaints: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  eventTime: v.pipe(
                    v.string(),
                    v.description('UTC date-time of the event'),
                    v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                  ),
                }),
              ),
              v.description('Listing of the complaints generated by the contact'),
            ),
            delivered: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  eventTime: v.pipe(
                    v.string(),
                    v.description('UTC date-time of the event'),
                    v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                  ),
                }),
              ),
              v.description('Listing of the delivered campaign for the contact'),
            ),
            hardBounces: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  eventTime: v.pipe(
                    v.string(),
                    v.description('UTC date-time of the event'),
                    v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                  ),
                }),
              ),
              v.description('Listing of the hard bounces generated by the contact'),
            ),
            messagesSent: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  eventTime: v.pipe(
                    v.string(),
                    v.description('UTC date-time of the event'),
                    v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                  ),
                }),
              ),
              v.description('Listing of the sent campaign for the contact'),
            ),
            opened: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  count: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of openings for the campaign'),
                    v.metadata({ examples: [1] }),
                  ),
                  eventTime: v.pipe(
                    v.string(),
                    v.description('UTC date-time of the event'),
                    v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                  ),
                  ip: v.pipe(
                    v.string(),
                    v.description('IP from which the user has opened the email'),
                    v.metadata({ examples: ['165.87.3.15'] }),
                  ),
                }),
              ),
              v.description('Listing of the openings generated by the contact'),
            ),
            softBounces: v.pipe(
              v.array(
                v.object({
                  campaignId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the campaign which generated the event'),
                    v.metadata({ examples: [3] }),
                  ),
                  eventTime: v.pipe(
                    v.string(),
                    v.description('UTC date-time of the event'),
                    v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                  ),
                }),
              ),
              v.description('Listing of the soft bounces generated by the contact'),
            ),
            transacAttributes: v.pipe(
              v.array(v.partial(v.object({}))),
              v.description('Listing of the transactional attributes for the contact'),
            ),
            unsubscriptions: v.pipe(
              v.object({
                adminUnsubscription: v.pipe(
                  v.array(
                    v.object({
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                      ip: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('IP from which the user has been unsubscribed'),
                          v.metadata({ examples: ['165.87.3.15'] }),
                        ),
                      ),
                    }),
                  ),
                  v.description('Contact has been unsubscribed from the administrator'),
                ),
                userUnsubscription: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                      ip: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('IP from which the user has unsubscribed'),
                          v.metadata({ examples: ['165.87.3.15'] }),
                        ),
                      ),
                    }),
                  ),
                  v.description('Contact unsubscribe via unsubscription link in a campaign'),
                ),
              }),
              v.description('Listing of the unsubscription for the contact'),
            ),
          }),
        ),
        v.description('Campaign statistics of the contact'),
      ),
    }),
  ]),
})

export const putContactsIdentifierHandler = defineHandler({
  param: v.object({
    identifier: v.union([
      v.string(),
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ]),
  }),
  query: v.partial(
    v.object({
      identifierType: v.picklist([
        'email_id',
        'contact_id',
        'ext_id',
        'phone_id',
        'whatsapp_id',
        'landline_number_id',
      ]),
    }),
  ),
  json: v.object({
    attributes: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.number(), v.string(), v.boolean(), v.array(v.string())])),
        v.description(
          'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
        ),
        v.metadata({
          examples: [
            {
              COUNTRIES: ['India', 'China'],
              EMAIL: 'newemail@domain.com',
              FNAME: 'Ellie',
              LNAME: 'Roger',
            },
          ],
        }),
      ),
    ),
    emailBlacklisted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    ext_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Pass your own Id to update ext_id of a contact.'),
        v.metadata({ examples: ['updateExternalId'] }),
      ),
    ),
    listIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of the list to add the contact to'),
            v.metadata({ examples: [65] }),
          ),
        ),
        v.description('Ids of the lists to add the contact to'),
      ),
    ),
    smsBlacklisted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    smtpBlacklistSender: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description(
          'transactional email forbidden sender for contact. Use only for email Contact',
        ),
      ),
    ),
    unlinkListIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of the list to remove the contact from'),
            v.metadata({ examples: [36] }),
          ),
        ),
        v.description('Ids of the lists to remove the contact from'),
      ),
    ),
    forceMerge: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
})

export const deleteContactsIdentifierHandler = defineHandler({
  param: v.object({
    identifier: v.union([
      v.string(),
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ]),
  }),
  query: v.partial(
    v.object({
      identifierType: v.picklist([
        'email_id',
        'contact_id',
        'ext_id',
        'phone_id',
        'whatsapp_id',
        'landline_number_id',
      ]),
    }),
  ),
})

export const getContactsIdentifierCampaignStatsHandler = defineHandler({
  param: v.object({
    identifier: v.union([
      v.string(),
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ]),
  }),
  query: v.partial(v.object({ startDate: v.string(), endDate: v.string() })),
  response: v.pipe(
    v.partial(
      v.object({
        clicked: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            links: v.array(
              v.object({
                count: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Number of clicks on this link for the campaign'),
                  v.metadata({ examples: [1] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description('IP from which the user has clicked on the link'),
                  v.metadata({ examples: ['165.87.3.15'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('URL of the clicked link'),
                  v.metadata({ examples: ['www.myshop.com'] }),
                ),
              }),
            ),
          }),
        ),
        complaints: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            eventTime: v.pipe(
              v.string(),
              v.description('UTC date-time of the event'),
              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
            ),
          }),
        ),
        delivered: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            eventTime: v.pipe(
              v.string(),
              v.description('UTC date-time of the event'),
              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
            ),
          }),
        ),
        hardBounces: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            eventTime: v.pipe(
              v.string(),
              v.description('UTC date-time of the event'),
              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
            ),
          }),
        ),
        messagesSent: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            eventTime: v.pipe(
              v.string(),
              v.description('UTC date-time of the event'),
              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
            ),
          }),
        ),
        opened: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of openings of the campaign'),
              v.metadata({ examples: [3] }),
            ),
            eventTime: v.pipe(
              v.string(),
              v.description('UTC date-time of the event'),
              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
            ),
            ip: v.pipe(
              v.string(),
              v.description('IP from which the user has opened the campaign'),
              v.metadata({ examples: ['165.87.3.15'] }),
            ),
          }),
        ),
        softBounces: v.array(
          v.object({
            campaignId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the campaign which generated the event'),
              v.metadata({ examples: [3] }),
            ),
            eventTime: v.pipe(
              v.string(),
              v.description('UTC date-time of the event'),
              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
            ),
          }),
        ),
        transacAttributes: v.array(
          v.object({
            orderDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Date of the order'),
              v.metadata({ examples: ['2017-03-12'] }),
            ),
            orderId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the order'),
              v.metadata({ examples: [248] }),
            ),
            orderPrice: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Price of the order'),
              v.metadata({ examples: [24.99] }),
            ),
          }),
        ),
        unsubscriptions: v.object({
          adminUnsubscription: v.pipe(
            v.array(
              v.object({
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
                ip: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('IP from which the user has been unsubscribed'),
                    v.metadata({ examples: ['165.87.3.15'] }),
                  ),
                ),
              }),
            ),
            v.description('Contact has been unsubscribed from the administrator'),
          ),
          userUnsubscription: v.pipe(
            v.array(
              v.object({
                campaignId: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
                ip: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('IP from which the user has unsubscribed'),
                    v.metadata({ examples: ['165.87.3.15'] }),
                  ),
                ),
              }),
            ),
            v.description('Contact has unsubscribed via the unsubscription link in the email'),
          ),
        }),
      }),
    ),
    v.description('Campaign Statistics for the contact'),
  ),
})

export const postConversationsAgentOnlinePingHandler = defineHandler({
  json: v.partial(
    v.object({
      agentEmail: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          "Agent's email address. When sending online pings from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address. If there's no agent with the specified email address in your Brevo organization, a dummy agent will be created automatically.",
        ),
      ),
      agentId: v.pipe(
        v.string(),
        v.description(
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
        ),
      ),
      agentName: v.pipe(v.string(), v.description("Agent's name.")),
      receivedFrom: v.pipe(
        v.string(),
        v.description('Mark your messages to distinguish messages created by you from the others.'),
      ),
    }),
  ),
})

export const postConversationsMessagesHandler = defineHandler({
  json: v.object({
    agentEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          "Agent's email address. When sending messages from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address.",
        ),
      ),
    ),
    agentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
        ),
      ),
    ),
    agentName: v.optional(v.pipe(v.string(), v.description("Agent's name."))),
    receivedFrom: v.optional(
      v.pipe(
        v.string(),
        v.description('Mark your messages to distinguish messages created by you from the others.'),
      ),
    ),
    text: v.pipe(v.string(), v.description('Message text.')),
    visitorId: v.pipe(
      v.string(),
      v.description(
        'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
      ),
    ),
  }),
  response: ConversationsMessageSchema,
})

export const getConversationsMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ConversationsMessageSchema,
})

export const putConversationsMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ text: v.pipe(v.string(), v.description('The new message text.')) }),
  response: ConversationsMessageSchema,
})

export const deleteConversationsMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postConversationsPushedMessagesHandler = defineHandler({
  json: v.object({
    agentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>.',
        ),
      ),
    ),
    groupId: v.optional(
      v.pipe(v.string(), v.description("Group ID. It can be found on the group's page.")),
    ),
    text: v.pipe(v.string(), v.description('Message text.')),
    visitorId: v.pipe(
      v.string(),
      v.description(
        'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
      ),
    ),
  }),
  response: ConversationsMessageSchema,
})

export const getConversationsPushedMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ConversationsMessageSchema,
})

export const putConversationsPushedMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ text: v.pipe(v.string(), v.description('The new message text.')) }),
  response: ConversationsMessageSchema,
})

export const deleteConversationsPushedMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const putConversationsVisitorGroupHandler = defineHandler({
  json: v.object({
    groupId: v.pipe(v.any(), v.description('Group ID. It can be found on group’s page.')),
  }),
  response: v.partial(
    v.object({
      groupId: v.pipe(v.any(), v.description('group ID the visitor was assigned to')),
      visitorId: v.pipe(v.any(), v.description('visitor ID')),
    }),
  ),
})

export const getCategoriesHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    name: v.optional(v.string()),
    modifiedSince: v.optional(v.string()),
    createdSince: v.optional(v.string()),
    isDeleted: v.optional(v.string()),
  }),
  response: v.object({
    categories: v.array(GetCategoryDetailsSchema),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of categories'),
      v.metadata({ examples: [17655] }),
    ),
  }),
})

export const postCategoriesHandler = defineHandler({
  json: v.object({
    deletedAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
        ),
        v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique Category ID as saved in the shop\n'),
      v.metadata({ examples: ['CAT123'] }),
    ),
    isDeleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description("category deleted from the shop's database"),
        v.metadata({ examples: [true] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
        ),
        v.metadata({ examples: ['Electronics'] }),
      ),
    ),
    updateEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Facilitate to update the existing category in the same request (updateEnabled = true)',
      ),
      v.metadata({ examples: [false] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL to the category'),
        v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of the category when a new category is created'),
        v.metadata({ examples: ['CAT123'] }),
      ),
    }),
  ),
})

export const postCategoriesBatchHandler = defineHandler({
  json: v.object({
    categories: v.pipe(
      v.array(
        v.object({
          deletedAt: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
              ),
              v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('Unique Category ID as saved in the shop\n'),
            v.metadata({ examples: ['CAT123'] }),
          ),
          isDeleted: v.optional(
            v.pipe(
              v.boolean(),
              v.description("category deleted from the shop's database"),
              v.metadata({ examples: [true] }),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
              ),
              v.metadata({ examples: ['Electronics'] }),
            ),
          ),
          url: v.optional(
            v.pipe(
              v.string(),
              v.description('URL to the category'),
              v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
            ),
          ),
        }),
      ),
      v.description('array of categories objects'),
    ),
    updateEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Facilitate to update the existing categories in the same request (updateEnabled = true)',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      createdCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of the new created categories'),
        v.metadata({ examples: [7] }),
      ),
      updatedCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of the existing categories updated'),
        v.metadata({ examples: [5] }),
      ),
    }),
  ),
})

export const getCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetCategoryDetailsSchema,
})

export const getCouponCollectionsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    sortBy: v.optional(
      v.picklist(['createdAt', 'remainingCoupons', 'expirationDate']),
      'createdAt',
    ),
  }),
  response: GetCouponCollectionSchema,
})

export const postCouponCollectionsHandler = defineHandler({
  json: v.object({
    defaultCoupon: v.pipe(
      v.string(),
      v.description('Default coupons collection name'),
      v.metadata({ examples: ['Winter'] }),
    ),
    expirationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        ),
        v.metadata({ examples: ['2022-01-02T00:00:00Z'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the coupons collection'),
      v.metadata({ examples: ['10%OFF'] }),
    ),
    remainingCouponsAlert: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    remainingDaysAlert: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('The id of the created collection'),
      v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
    ),
  }),
})

export const getCouponCollectionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  response: GetCouponCollectionSchema,
})

export const patchCouponCollectionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      defaultCoupon: v.pipe(
        v.string(),
        v.description('A default coupon to be used in case there are no coupons left'),
        v.metadata({ examples: ['10 OFF'] }),
      ),
      expirationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
      ),
      remainingCouponsAlert: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        ),
        v.metadata({ examples: [5] }),
      ),
      remainingDaysAlert: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        ),
        v.metadata({ examples: [5] }),
      ),
    }),
  ),
  response: v.object({
    defaultCoupon: v.pipe(
      v.string(),
      v.description('The default coupon of the collection'),
      v.metadata({ examples: ['10 OFF'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('The id of the collection'),
      v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the collection'),
      v.metadata({ examples: ['SummerPromotions'] }),
    ),
  }),
})

export const postCouponsHandler = defineHandler({
  json: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('The id of the coupon collection for which the coupons will be created'),
      v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
    ),
    coupons: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Name of the coupon'),
          v.metadata({ examples: ['Uf12AF'] }),
        ),
      ),
      v.minLength(1),
      v.maxLength(10000),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
})

export const postEcommerceActivateHandler = defineHandler({})

export const getEcommerceAttributionMetricsHandler = defineHandler({
  query: v.partial(
    v.object({
      periodFrom: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-01-02T00:00:00Z'] }),
      ),
      periodTo: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-01-03T00:00:00Z'] }),
      ),
      'emailCampaignId[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.metadata({ examples: ['sale'] }))),
      ),
      'smsCampaignId[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'automationWorkflowEmailId[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'automationWorkflowSmsId[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.object({
    results: v.pipe(
      v.array(ConversionSourceMetricsSchema),
      v.description('List of conversion attribution metrics'),
      v.metadata({
        examples: [
          [
            {
              averageBasket: 3,
              conversionSource: 'email_campaign',
              id: 'sale01',
              ordersCount: 300,
              revenue: 900,
            },
            {
              averageBasket: 4,
              conversionSource: 'email_campaign',
              id: 'sale02',
              ordersCount: 200,
              revenue: 800,
            },
          ],
        ],
      }),
    ),
    totals: v.pipe(
      v.object({
        averageBasket: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ordersCount: v.number(),
        revenue: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
      v.description('Attribution list aggregated totals'),
      v.metadata({ examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }] }),
    ),
  }),
})

export const getEcommerceAttributionMetricsConversionSourceConversionSourceIdHandler =
  defineHandler({
    param: v.object({
      conversionSource: v.picklist([
        'email_campaign',
        'sms_campaign',
        'automation_workflow_email',
        'automation_workflow_sms',
      ]),
      conversionSourceId: v.pipe(v.string(), v.metadata({ examples: ['sale'] })),
    }),
    response: v.intersect([
      ConversionSourceMetricsSchema,
      v.object({ newCustomersCount: v.number() }),
    ]),
  })

export const getEcommerceAttributionProductsConversionSourceConversionSourceIdHandler =
  defineHandler({
    param: v.object({
      conversionSource: v.picklist([
        'email_campaign',
        'sms_campaign',
        'automation_workflow_email',
        'automation_workflow_sms',
      ]),
      conversionSourceId: v.pipe(v.string(), v.metadata({ examples: ['sale'] })),
    }),
    response: v.object({
      products: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
            imageUrl: v.optional(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Milky Way Galaxy'] }))),
            ordersCount: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
            ),
            price: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1000] }),
              ),
            ),
            revenue: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [999.99] }),
              ),
            ),
            sku: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sku-1'] }))),
            url: v.optional(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['https://mydomain.com/products/alpina-panoma-classic'] }),
              ),
            ),
          }),
        ),
        v.description('List of attributed products'),
      ),
    }),
  })

export const getEcommerceConfigDisplayCurrencyHandler = defineHandler({
  response: v.object({
    code: v.pipe(
      v.string(),
      v.description('ISO 4217 compliant display currency code'),
      v.metadata({ examples: ['EUR'] }),
    ),
  }),
})

export const postEcommerceConfigDisplayCurrencyHandler = defineHandler({
  json: v.object({
    code: v.pipe(
      v.string(),
      v.description('ISO 4217 compliant display currency code'),
      v.metadata({ examples: ['EUR'] }),
    ),
  }),
  response: v.object({
    code: v.pipe(
      v.string(),
      v.description('ISO 4217 compliant display currency code'),
      v.metadata({ examples: ['EUR'] }),
    ),
  }),
})

export const getOrdersHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    secondarySortByModifiedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    modifiedSince: v.optional(v.string()),
    createdSince: v.optional(v.string()),
  }),
})

export const postOrdersStatusHandler = defineHandler({ json: OrderSchema })

export const postOrdersStatusBatchHandler = defineHandler({
  json: v.object({
    historical: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
      ),
      v.metadata({ examples: [true] }),
    ),
    notifyUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Webhook URL to receive the status of the batch request'),
        v.metadata({ examples: ['https://en.wikipedia.org/wiki/Webhook'] }),
      ),
    ),
    orders: v.pipe(v.array(OrderSchema), v.description('array of order objects')),
  }),
  response: v.object({
    batchId: v.pipe(
      v.number(),
      v.description('Batch ID of the request'),
      v.metadata({ examples: ['1'] }),
    ),
    count: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of orders'),
        v.metadata({ examples: [17655] }),
      ),
    ),
  }),
})

export const postPaymentsRequestsHandler = defineHandler({
  json: v.object({
    cart: CartSchema,
    configuration: v.optional(ConfigurationSchema),
    contactId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Brevo ID of the contact requested to pay.\n'),
      v.metadata({ examples: [43] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of payment request.\n'),
        v.metadata({ examples: ['Shipping Cost for sending bottles to NYC'] }),
      ),
    ),
    notification: v.optional(NotificationSchema),
    reference: v.pipe(
      v.string(),
      v.description('Reference of the payment request, it will appear on the payment page.\n'),
      v.metadata({ examples: ['Invoice #INV0001'] }),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [122] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the payment request created'),
        v.metadata({ examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'] }),
      ),
    ),
  }),
})

export const getPaymentsRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({
    cart: CartSchema,
    configuration: v.optional(ConfigurationSchema),
    contactId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Brevo ID of the contact requested to pay.\n'),
        v.metadata({ examples: [43] }),
      ),
    ),
    notification: NotificationSchema,
    numberOfRemindersSent: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('number of reminders sent.\n'),
        v.metadata({ examples: [5] }),
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description('Reference of the payment request, it will appear on the payment page.\n'),
      v.metadata({ examples: ['Invoice #INV0001\n'] }),
    ),
    status: v.pipe(
      v.picklist(['created', 'sent', 'reminderSent', 'paid']),
      v.description('Status of the payment request.'),
      v.metadata({ examples: ['paid'] }),
    ),
  }),
})

export const deletePaymentsRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getProductsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    search: v.optional(v.string()),
    name: v.optional(v.string()),
    'price[lte]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'price[gte]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'price[lt]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'price[gt]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'price[eq]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'price[ne]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'alternativePrice[lte]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'alternativePrice[gte]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'alternativePrice[lt]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'alternativePrice[gt]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'alternativePrice[eq]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    'alternativePrice[ne]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    modifiedSince: v.optional(v.string()),
    createdSince: v.optional(v.string()),
    sortByField: v.optional(v.picklist(['created_at', 'name', 'price', 'id'])),
    isDeleted: v.optional(v.string()),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of products'),
      v.metadata({ examples: [17655] }),
    ),
    products: v.array(GetProductDetailsSchema),
  }),
})

export const postProductsHandler = defineHandler({
  json: v.object({
    brand: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Brand of the product'),
        v.metadata({ examples: ['Adidas'] }),
      ),
    ),
    categories: v.optional(
      v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
        ),
        v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(3000)),
        v.description('Description of the product'),
        v.metadata({ examples: ['Shoes for sports'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('Product ID for which you requested the details'),
      v.metadata({ examples: ['P11'] }),
    ),
    imageUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Absolute URL to the cover image of the product'),
        v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
      ),
    ),
    isDeleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description("product deleted from the shop's database"),
        v.metadata({ examples: [true] }),
      ),
    ),
    metaInfo: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
        v.description(
          'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
        ),
        v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
      ),
      v.metadata({ examples: ['Iphone 11'] }),
    ),
    parentId: v.optional(v.pipe(v.string(), v.description('Parent product id of the product'))),
    price: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Price of the product'),
      ),
    ),
    alternativePrice: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Alternative price of the product'),
      ),
    ),
    sku: v.optional(v.pipe(v.string(), v.description('Product identifier from the shop'))),
    stock: v.optional(
      v.pipe(
        v.number(),
        v.description("Current stock value of the product from the shop's database"),
        v.metadata({ examples: [100] }),
      ),
    ),
    updateEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Facilitate to update the existing product in the same request (updateEnabled = true)',
      ),
      v.metadata({ examples: [false] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL to the product'),
        v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of the product when a new product is created'),
        v.metadata({ examples: ['P11'] }),
      ),
    }),
  ),
})

export const postProductsBatchHandler = defineHandler({
  json: v.object({
    products: v.pipe(
      v.array(
        v.object({
          brand: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('Brand of the product'),
              v.metadata({ examples: ['Adidas'] }),
            ),
          ),
          categories: v.optional(
            v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
          ),
          deletedAt: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
              ),
              v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(3000)),
              v.description('Description of the product'),
              v.metadata({ examples: ['Shoes for sports'] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('Product ID for which you requested the details'),
            v.metadata({ examples: ['P11'] }),
          ),
          imageUrl: v.optional(
            v.pipe(
              v.string(),
              v.description('Absolute URL to the cover image of the product'),
              v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
            ),
          ),
          isDeleted: v.optional(
            v.pipe(
              v.boolean(),
              v.description("product deleted from the shop's database"),
              v.metadata({ examples: [true] }),
            ),
          ),
          metaInfo: v.optional(
            v.pipe(
              v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
              v.description(
                'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
              ),
              v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            ),
            v.metadata({ examples: ['Iphone 11'] }),
          ),
          parentId: v.optional(
            v.pipe(v.string(), v.description('Parent product id of the product')),
          ),
          price: v.optional(
            v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Price of the product'),
            ),
          ),
          alternativePrice: v.optional(
            v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Alternative price of the product'),
            ),
          ),
          sku: v.optional(v.pipe(v.string(), v.description('Product identifier from the shop'))),
          stock: v.optional(
            v.pipe(
              v.number(),
              v.description("Current stock value of the product from the shop's database"),
              v.metadata({ examples: [100] }),
            ),
          ),
          url: v.optional(
            v.pipe(
              v.string(),
              v.description('URL to the product'),
              v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
            ),
          ),
        }),
      ),
      v.description('array of products objects'),
    ),
    updateEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Facilitate to update the existing products in the same request (updateEnabled = true)',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      createdCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of the new created products'),
        v.metadata({ examples: [7] }),
      ),
      updatedCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of the existing products updated'),
        v.metadata({ examples: [5] }),
      ),
    }),
  ),
})

export const getProductsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetProductDetailsSchema,
})

export const postProductsIdAlertsTypeHandler = defineHandler({
  param: v.object({ id: v.string(), type: v.literal('back_in_stock') }),
  json: v.partial(
    v.object({
      contactIdentifiers: v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address of the contact'),
            v.metadata({ examples: ['elly@example.com'] }),
          ),
          ext_id: v.pipe(
            v.string(),
            v.description('Contact ID in your system'),
            v.metadata({ examples: ['ExternalId'] }),
          ),
          sms: v.pipe(
            v.string(),
            v.description('Sms of the contact'),
            v.metadata({ examples: ['+91xxxxxxxxxx'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getEventsHandler = defineHandler({
  query: v.object({
    contact_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    event_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    object_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: GetEventsListSchema,
})

export const postEventsHandler = defineHandler({
  json: v.object({
    contact_properties: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.string(), v.number(), v.boolean()])),
        v.description(
          'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
        ),
        v.metadata({ examples: [{ AGE: 32, GENDER: 'FEMALE' }] }),
      ),
    ),
    event_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
        ),
        v.metadata({ examples: ['2024-02-06T20:59:23.383Z'] }),
      ),
    ),
    event_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
      ),
      v.metadata({ examples: ['video_played'] }),
    ),
    event_properties: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.union([v.string(), v.number(), v.boolean(), v.object({}), v.array(v.any())]),
        ),
        v.description(
          'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
        ),
        v.metadata({
          examples: [
            {
              autoplayed: false,
              duration: 142,
              upload_date: '2023-11-24T12:09:10+01:00',
              video_description: 'Create your free account today!',
              video_title: 'Brevo — The most approachable CRM suite',
            },
          ],
        }),
      ),
    ),
    identifiers: v.pipe(
      v.pipe(
        v.partial(
          v.looseObject({
            contact_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
              ),
              v.metadata({ examples: [211] }),
            ),
            email_id: v.pipe(
              v.string(),
              v.description('Email Id associated with the event'),
              v.metadata({ examples: ['jane.doe@example.com'] }),
            ),
            ext_id: v.pipe(
              v.string(),
              v.description('ext_id associated with the event'),
              v.metadata({ examples: ['abc123'] }),
            ),
            landline_number_id: v.pipe(
              v.string(),
              v.description('landline_number associated with the event'),
              v.metadata({ examples: ['+91xxxxxxxxxx'] }),
            ),
            phone_id: v.pipe(
              v.string(),
              v.description('SMS associated with the event'),
              v.metadata({ examples: ['+91xxxxxxxxxx'] }),
            ),
            whatsapp_id: v.pipe(
              v.string(),
              v.description('whatsapp associated with the event'),
              v.metadata({ examples: ['+91xxxxxxxxxx'] }),
            ),
          }),
        ),
        v.check((input) => Object.keys(input).length >= 1),
      ),
      v.description(
        'Identifies the contact associated with the event. At least one identifier is required.',
      ),
    ),
    object: v.optional(
      v.pipe(
        v.partial(
          v.object({
            identifiers: v.pipe(
              v.partial(
                v.object({
                  ext_id: v.pipe(
                    v.string(),
                    v.description('External object ID'),
                    v.metadata({ examples: ['sub-59374-linwn'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Internal object ID'),
                    v.metadata({ examples: ['178140'] }),
                  ),
                }),
              ),
              v.description('Identifiers for the object.'),
            ),
            type: v.pipe(
              v.string(),
              v.description('Type of object (e.g., subscription, vehicle, etc.)'),
              v.metadata({ examples: ['subscription'] }),
            ),
          }),
        ),
        v.description(
          'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
        ),
      ),
    ),
  }),
})

export const postEventsBatchHandler = defineHandler({
  json: v.object({
    events: v.array(
      v.object({
        contact_properties: v.optional(
          v.pipe(
            v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
            v.description(
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            ),
            v.metadata({ examples: [{ AGE: 32, GENDER: 'FEMALE' }] }),
          ),
        ),
        event_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            ),
            v.metadata({ examples: ['2024-02-06T20:59:23.383Z'] }),
          ),
        ),
        event_name: v.pipe(
          v.string(),
          v.description(
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
          ),
          v.metadata({ examples: ['order_created'] }),
        ),
        event_properties: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.string(),
                v.pipe(v.number(), v.integer()),
                v.object({}),
                v.array(v.any()),
              ]),
            ),
            v.description(
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
            ),
            v.metadata({
              examples: [
                {
                  autoplayed: false,
                  duration: 142,
                  upload_date: '2023-11-24T12:09:10+01:00',
                  video_description: 'Create your free account today!',
                  video_title: 'Brevo — The most approachable CRM suite',
                },
              ],
            }),
          ),
        ),
        identifiers: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                contact_id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                  ),
                  v.metadata({ examples: [211] }),
                ),
                email_id: v.pipe(
                  v.string(),
                  v.description('Email Id associated with the event'),
                  v.metadata({ examples: ['jane.doe@example.com'] }),
                ),
                ext_id: v.pipe(
                  v.string(),
                  v.description('ext_id associated with the event'),
                  v.metadata({ examples: ['abc123'] }),
                ),
                landline_number_id: v.pipe(
                  v.string(),
                  v.description('landline_number associated with the event'),
                  v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                ),
                phone_id: v.pipe(
                  v.string(),
                  v.description('SMS associated with the event'),
                  v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                ),
                whatsapp_id: v.pipe(
                  v.string(),
                  v.description('whatsapp associated with the event'),
                  v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description(
            'Identifies the contact associated with the event. At least one identifier is required.',
          ),
        ),
        object: v.optional(
          v.pipe(
            v.partial(
              v.object({
                identifiers: v.pipe(
                  v.partial(
                    v.object({
                      ext_id: v.pipe(
                        v.string(),
                        v.description('External object ID'),
                        v.metadata({ examples: ['sub-59374-linwn'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Internal object ID'),
                        v.metadata({ examples: ['178140'] }),
                      ),
                    }),
                  ),
                  v.description('Identifiers for the object.'),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('Type of object (e.g., subscription, vehicle, etc.)'),
                  v.metadata({ examples: ['subscription'] }),
                ),
              }),
            ),
            v.description(
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
            ),
          ),
        ),
      }),
    ),
  }),
  response: v.union([BatchAcceptedResponseSchema, BatchEventsResponseSchema]),
})

export const getInboundEventsHandler = defineHandler({
  query: v.object({
    sender: v.optional(v.string()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(500n),
      ),
      '100',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      events: v.array(
        v.object({
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date when email was received on SMTP relay'),
          ),
          recipient: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Recipient’s email address'),
          ),
          sender: v.pipe(v.pipe(v.string(), v.email()), v.description('Sender’s email address')),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('UUID that can be used to fetch additional data'),
          ),
        }),
      ),
    }),
  ),
})

export const getInboundEventsUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  response: v.partial(
    v.object({
      attachments: v.pipe(
        v.array(
          v.partial(
            v.object({
              contentId: v.pipe(
                v.string(),
                v.description('value of the Content-ID header of the attachment.'),
              ),
              contentLength: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('size of the attachment in bytes'),
              ),
              contentType: v.pipe(
                v.string(),
                v.description('value of the Content-Type header of the attachment'),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'filename specified in the Content-Disposition header of the attachment',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'List of attachments of the email. This will be present only after the processing is done.',
        ),
      ),
      deliveredAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date when email was delivered successfully to the client’s webhook'),
      ),
      logs: v.pipe(
        v.array(
          v.partial(
            v.object({
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date of the event'),
              ),
              type: v.pipe(
                v.picklist(['received', 'processed', 'webhookFailed', 'webhookDelivered']),
                v.description('Type of the event'),
              ),
            }),
          ),
        ),
        v.description(
          'List of events/logs that describe the lifecycle of the email on the Brevo platform',
        ),
      ),
      messageId: v.pipe(
        v.string(),
        v.description(
          'Value of the Message-ID header. This will be present only after the processing is done.',
        ),
      ),
      receivedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date when email was received on SMTP relay'),
        v.metadata({ examples: ['2019-05-25T11:53:26Z'] }),
      ),
      recipient: v.pipe(v.pipe(v.string(), v.email()), v.description('Recipient’s email address')),
      sender: v.pipe(v.pipe(v.string(), v.email()), v.description('Sender’s email address')),
      subject: v.pipe(
        v.string(),
        v.description(
          'Value of the Subject header. This will be present only after the processing is done.',
        ),
      ),
    }),
  ),
})

export const getInboundAttachmentsDownloadTokenHandler = defineHandler({
  param: v.object({ downloadToken: v.string() }),
})

export const getLoyaltyBalanceProgramsPidActiveBalanceHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    sortField: v.optional(v.literal('createdAt')),
    sort: v.optional(v.picklist(['asc', 'desc'])),
    contactId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
    balanceDefinitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    includeInternal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total number of active balances.'),
        ),
        loyaltyProgramId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the loyalty program.'),
        ),
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unique identifier of the contact.'),
        ),
        balanceDefinitionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the balance definition.'),
        ),
        activeBalances: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Unique identifier of the balance entry.'),
                ),
                amount: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Current balance amount.'),
                ),
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the balance was created.'),
                ),
                expiresAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the balance expires (if applicable).'),
                ),
              }),
            ),
          ),
          v.description('List of active balances.'),
        ),
      }),
    ),
    v.description('Active balance response for a specific contact and balance definition.'),
  ),
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    sortField: v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    version: v.optional(v.picklist(['active', 'draft']), 'draft'),
  }),
  response: v.union([
    v.partial(
      v.object({
        items: v.pipe(
          v.array(BalanceDefinitionSchema),
          v.description('list of balance definitions'),
        ),
      }),
    ),
    ErrorModelSchema,
  ]),
})

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      balanceAvailabilityDurationModifier: v.optional(
        v.pipe(
          v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
          v.description('Defines when the balance expires within the selected duration.'),
        ),
      ),
      balanceAvailabilityDurationUnit: v.optional(
        v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description('Unit of time for balance validity.'),
        ),
      ),
      balanceAvailabilityDurationValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of time units before the balance expires.'),
        ),
      ),
      balanceExpirationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
          ),
        ),
      ),
      balanceOptionAmountOvertakingStrategy: v.optional(
        v.pipe(
          v.picklist(['strict', 'partial']),
          v.description('Defines whether partial credit is allowed when reaching max balance.'),
        ),
      ),
      balanceOptionCreditRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Defines rounding strategy for credit transactions.'),
        ),
      ),
      balanceOptionDebitRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Defines rounding strategy for debit transactions.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Short description of the balance definition.'),
        ),
      ),
      imageRef: v.optional(
        v.pipe(v.string(), v.description('URL of an optional image reference.')),
      ),
      maxAmount: v.optional(v.pipe(v.number(), v.description('Maximum allowable balance amount.'))),
      maxCreditAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum credit allowed per operation.')),
      ),
      maxDebitAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
      ),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              isInternal: v.pipe(
                v.boolean(),
                v.description('Indicates whether the balance definition is internal.'),
              ),
            }),
          ),
          v.description('Additional metadata for the balance definition.'),
          v.metadata({ examples: [{ isInternal: true }] }),
        ),
      ),
      minAmount: v.optional(v.pipe(v.number(), v.description('Minimum allowable balance amount.'))),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Name of the balance definition.'),
      ),
      unit: v.pipe(
        v.picklist([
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
        ]),
        v.description('Unit of balance measurement.'),
      ),
    }),
    v.description(
      'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
    ),
  ),
  response: BalanceDefinitionSchema,
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bdid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
  response: BalanceDefinitionSchema,
})

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bdid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      balanceAvailabilityDurationModifier: v.optional(
        v.pipe(
          v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
          v.description('Defines when the balance expires within the selected duration.'),
        ),
      ),
      balanceAvailabilityDurationUnit: v.optional(
        v.pipe(
          v.picklist(['day', 'week', 'month', 'year']),
          v.description('Unit of time for balance validity.'),
        ),
      ),
      balanceAvailabilityDurationValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of time units before the balance expires.'),
        ),
      ),
      balanceExpirationDate: v.optional(
        v.pipe(
          v.string(),
          v.description('Expiration date (`dd/mm` format) or empty if not applicable.'),
        ),
      ),
      balanceOptionAmountOvertakingStrategy: v.optional(
        v.pipe(
          v.picklist(['strict', 'partial']),
          v.description('Defines whether partial credit is allowed when reaching max balance.'),
        ),
      ),
      balanceOptionCreditRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Rounding strategy for credit transactions.'),
        ),
      ),
      balanceOptionDebitRounding: v.optional(
        v.pipe(
          v.picklist(['lower', 'upper', 'natural']),
          v.description('Rounding strategy for debit transactions.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Short description of the balance definition.'),
        ),
      ),
      imageRef: v.optional(
        v.pipe(v.string(), v.description('URL of an optional image reference.')),
      ),
      maxAmount: v.optional(v.pipe(v.number(), v.description('Maximum allowable balance amount.'))),
      maxCreditAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum credit allowed per operation.')),
      ),
      maxDebitAmountLimit: v.optional(
        v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
      ),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              isInternal: v.pipe(
                v.boolean(),
                v.description('Indicates whether the balance definition is internal.'),
              ),
            }),
          ),
          v.description('Optional metadata for the balance definition.'),
          v.metadata({ examples: [{ isInternal: true }] }),
        ),
      ),
      minAmount: v.optional(v.pipe(v.number(), v.description('Minimum allowable balance amount.'))),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Name of the balance definition.'),
      ),
      unit: v.pipe(
        v.picklist([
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
        ]),
        v.description('Unit of balance measurement.'),
      ),
    }),
    v.description(
      'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
    ),
  ),
  response: BalanceDefinitionSchema,
})

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bdid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bdid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      constraintType: v.pipe(
        v.picklist(['transaction', 'amount']),
        v.description('Defines whether the limit applies to transaction count or amount.'),
      ),
      durationUnit: v.pipe(
        v.picklist(['day', 'week', 'month', 'year']),
        v.description('Unit of time for which the limit is applicable.'),
      ),
      durationValue: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of time units for the balance limit.'),
      ),
      slidingSchedule: v.optional(
        v.pipe(v.boolean(), v.description('Determines if the limit resets on a rolling schedule.')),
      ),
      transactionType: v.pipe(
        v.picklist(['credit', 'debit']),
        v.description('Specifies whether the limit applies to credit or debit transactions.'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum allowed value for the specified constraint type.'),
      ),
    }),
    v.description('Payload for setting transaction or amount-based limits on a balance.'),
  ),
  response: BalanceLimitSchema,
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bdid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    blid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
  response: BalanceLimitSchema,
})

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bdid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    blid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      constraintType: v.pipe(
        v.picklist(['transaction', 'amount']),
        v.description('Defines whether the limit applies to transaction count or amount.'),
      ),
      durationUnit: v.pipe(
        v.picklist(['day', 'week', 'month', 'year']),
        v.description('Unit of time for which the limit is applicable.'),
      ),
      durationValue: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of time units for the balance limit.'),
      ),
      slidingSchedule: v.optional(
        v.pipe(v.boolean(), v.description('Determines if the limit resets on a rolling schedule.')),
      ),
      transactionType: v.pipe(
        v.picklist(['credit', 'debit']),
        v.description('Specifies whether the limit applies to credit or debit transactions.'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum allowed value for the specified constraint type.'),
      ),
    }),
    v.description(
      'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
    ),
  ),
  response: BalanceLimitSchema,
})

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler(
  {
    param: v.object({
      pid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bdid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      blid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  },
)

export const getLoyaltyBalanceProgramsPidContactBalancesHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    includeInternal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    sort: v.optional(v.picklist(['asc', 'desc'])),
    sortField: v.optional(v.picklist(['updatedAt', 'value'])),
    balanceDefinitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      balanceDefinitionId: v.string(),
      balances: v.array(
        v.partial(
          v.object({
            contactId: v.pipe(v.number(), v.integer()),
            loyaltySubscriptionId: v.string(),
            updatedAt: v.string(),
            value: v.number(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      loyaltyProgramId: v.string(),
    }),
  ),
})

export const postLoyaltyBalanceProgramsPidCreateOrderHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      amount: v.pipe(v.number(), v.description('Order amount (must be non-zero).')),
      balanceDefinitionId: v.pipe(
        v.string(),
        v.description('Unique identifier (UUID) of the associated balance definition.'),
      ),
      contactId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Unique identifier of the contact placing the order (must be ≥ 1).'),
      ),
      dueAt: v.pipe(
        v.string(),
        v.description('RFC3339 timestamp specifying when the order is due.'),
      ),
      expiresAt: v.optional(
        v.pipe(v.string(), v.description('Optional RFC3339 timestamp defining order expiration.')),
      ),
      meta: v.optional(
        v.pipe(v.any(), v.description('Optional metadata associated with the order.')),
      ),
      source: v.pipe(
        v.picklist(['engine', 'user']),
        v.description('Specifies the origin of the order.'),
      ),
    }),
    v.description('Payload for creating an order linked to a balance definition.'),
  ),
  response: v.pipe(
    v.object({
      amount: v.pipe(v.number(), v.description('Order amount (must not be zero).')),
      balanceDefinitionId: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional unique identifier (UUID) of the associated balance definition.'),
        ),
      ),
      contactId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Unique identifier of the contact placing the order (must be ≥ 1).'),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('RFC3339 timestamp indicating when the order was created.'),
      ),
      dueAt: v.pipe(
        v.string(),
        v.description('RFC3339 timestamp specifying when the order is due in the future.'),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional RFC3339 timestamp defining order expiration in the future.'),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('Unique identifier for the balance order.'))),
      loyaltyProgramId: v.pipe(
        v.string(),
        v.description('Unique identifier of the loyalty program associated with the order.'),
      ),
      meta: v.optional(
        v.pipe(v.any(), v.description('Optional metadata associated with the order.')),
      ),
      processedAt: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional RFC3339 timestamp indicating when the order was processed.'),
        ),
      ),
      transactionid: v.optional(
        v.pipe(v.string(), v.description('Optional reference to the associated transaction ID.')),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.description('RFC3339 timestamp indicating the last update to the order.'),
      ),
    }),
    v.description(
      'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
    ),
  ),
})

export const getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler = defineHandler({
  param: v.object({
    cid: v.string(),
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      includeInternal: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      loyaltyProgramId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the loyalty program.'),
      ),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the contact.'),
      ),
      balance: v.pipe(
        v.array(
          v.partial(
            v.object({
              balanceDefinitionId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Balance definition ID.'),
              ),
              value: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Aggregate balance value for this definition.'),
              ),
            }),
          ),
        ),
        v.description('Aggregate balance per balance definition.'),
      ),
    }),
  ),
})

export const postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    cid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      balanceDefinitionId: v.pipe(
        v.string(),
        v.description(
          'Unique identifier (UUID) of the balance definition associated with the new balance.',
        ),
      ),
    }),
    v.description('Payload for creating a new balance linked to a specific balance definition.'),
  ),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the balance.'),
      ),
      amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The current amount available in the balance.'),
      ),
      loyaltyProgramId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Loyalty program ID.'),
      ),
      organizationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Organization ID.'),
      ),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contact ID.'),
      ),
      balanceDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Balance definition ID.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the balance was created.'),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration timestamp of the balance.'),
      ),
      consumedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the balance was last consumed.'),
      ),
    }),
  ),
})

export const getLoyaltyBalanceProgramsPidTransactionHistoryHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    sortField: v.optional(v.literal('createdAt'), 'createdAt'),
    sort: v.optional(v.picklist(['asc', 'desc'])),
    contactId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
    balanceDefinitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.optional(v.picklist(['draft', 'completed', 'rejected', 'cancelled', 'expired'])),
    transactionType: v.optional(v.picklist(['credit', 'debit'])),
    loyaltySubscriptionId: v.optional(v.string()),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        balanceDefinitionId: v.pipe(
          v.string(),
          v.description('Unique identifier of the associated balance definition.'),
        ),
        contactId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the contact related to the transactions.'),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of transactions in the history.'),
        ),
        loyaltyProgramId: v.pipe(
          v.string(),
          v.description('Unique identifier of the associated loyalty program.'),
        ),
        transactionHistory: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  amount: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The transaction amount.'),
                  ),
                  transactionType: v.pipe(
                    v.picklist(['credit', 'debit']),
                    v.description('The type of the transaction.'),
                  ),
                  balanceExpirationDate: v.pipe(
                    v.string(),
                    v.description(
                      'Expiration date of the balance associated with this transaction.',
                    ),
                  ),
                  cancelledAt: v.pipe(
                    v.string(),
                    v.description('Timestamp when the transaction was canceled, if applicable.'),
                  ),
                  completedAt: v.pipe(
                    v.string(),
                    v.description('Timestamp when the transaction was successfully completed.'),
                  ),
                  createdAt: v.pipe(
                    v.string(),
                    v.description('Timestamp when the transaction was initiated.'),
                  ),
                  id: v.pipe(v.string(), v.description('Unique identifier of the transaction.')),
                  meta: v.pipe(
                    v.any(),
                    v.description('Optional metadata associated with the transaction.'),
                  ),
                  rejectReason: v.pipe(
                    v.string(),
                    v.description('Reason for rejection, if the transaction was declined.'),
                  ),
                  rejectedAt: v.pipe(
                    v.string(),
                    v.description('Timestamp when the transaction was rejected.'),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description(
                      'Current status of the transaction (e.g., pending, completed, rejected).',
                    ),
                  ),
                }),
              ),
              v.description(
                'Represents a record of a past transaction, including status and key timestamps.',
              ),
            ),
          ),
          v.description('List of past transactions associated with the balance.'),
        ),
      }),
    ),
    v.description(
      'Response containing transaction history details for a specific balance and contact.',
    ),
  ),
})

export const postLoyaltyBalanceProgramsPidTransactionsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      amount: v.pipe(
        v.number(),
        v.description(
          'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
        ),
      ),
      transactionType: v.optional(
        v.pipe(
          v.picklist(['credit', 'debit']),
          v.description(
            'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
          ),
        ),
      ),
      balanceDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier (UUID) of the associated balance definition.'),
      ),
      contactId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
          ),
        ),
      ),
      LoyaltySubscriptionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
          ),
        ),
      ),
      meta: v.optional(
        v.pipe(v.any(), v.description('Optional metadata associated with the transaction.')),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10)),
          v.description(
            'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
          ),
        ),
      ),
      eventTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
          ),
        ),
      ),
      autoComplete: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the transaction should be automatically completed.'),
        ),
      ),
      balanceExpiryInMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
          ),
        ),
      ),
    }),
    v.description(
      'Payload for creating a transaction, specifying balance details and optional expiration.',
    ),
  ),
  response: TransactionSchema,
})

export const postLoyaltyBalanceProgramsPidTransactionsTidCancelHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    tid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TransactionSchema,
})

export const postLoyaltyBalanceProgramsPidTransactionsTidCompleteHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    tid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TransactionSchema,
})

export const getLoyaltyConfigProgramsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort_field: v.picklist(['name', 'created_at', 'updated_at']),
      sort: v.picklist(['asc', 'desc']),
    }),
  ),
  response: v.partial(
    v.object({
      items: v.pipe(v.array(LoyaltyProgramSchema), v.description('Loyalty Program list')),
    }),
  ),
})

export const postLoyaltyConfigProgramsHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Optional description of the loyalty program (max 256 chars).'),
      ),
    ),
    documentId: v.optional(v.pipe(v.string(), v.description('Optional unique document ID.'))),
    meta: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description('Optional metadata related to the loyalty program.'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Required name of the loyalty program (max 128 chars).'),
    ),
  }),
  response: LoyaltyProgramSchema,
})

export const getLoyaltyConfigProgramsPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LoyaltyProgramSchema,
})

export const putLoyaltyConfigProgramsPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    description: v.optional(v.pipe(v.string(), v.description('Loyalty Program description'))),
    meta: v.optional(v.pipe(v.object({}), v.description('Loyalty Program meta data'))),
    name: v.pipe(v.string(), v.description('Loyalty Program name')),
  }),
  response: LoyaltyProgramSchema,
})

export const deleteLoyaltyConfigProgramsPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchLoyaltyConfigProgramsPidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Loyalty Program description')),
      meta: v.pipe(v.object({}), v.description('Loyalty Program meta data')),
      name: v.pipe(v.string(), v.description('Loyalty Program name')),
    }),
  ),
  response: LoyaltyProgramSchema,
})

export const getLoyaltyConfigProgramsPidAccountInfoHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      contactId: v.string(),
      params: v.string(),
      loyaltySubscriptionId: v.string(),
      includeInternal: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      balance: v.pipe(
        v.partial(
          v.object({
            balances: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    balanceDefinitionId: v.pipe(
                      v.string(),
                      v.description('Unique identifier for the balance definition).'),
                    ),
                    balanceDefinitionName: v.pipe(
                      v.string(),
                      v.description('Name of the balance definition.'),
                    ),
                    value: v.pipe(v.number(), v.description('The amount of the balance.')),
                  }),
                ),
              ),
              v.description('List of balance details associated with the contact.'),
            ),
            contactId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the contact.'),
            ),
            loyaltyProgramId: v.pipe(
              v.string(),
              v.description('Unique identifier of the loyalty program.'),
            ),
          }),
        ),
        v.description('Balance details for the subscription.'),
      ),
      loyaltyProgramName: v.pipe(v.string(), v.description('Name of the loyalty program.')),
      members: v.pipe(
        v.array(
          v.partial(
            v.object({
              createdAt: v.pipe(
                v.string(),
                v.description('Timestamp when the member was created.'),
              ),
              memberContactId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the member.'),
              ),
              updatedAt: v.pipe(
                v.string(),
                v.description('Timestamp when the member was last updated.'),
              ),
            }),
          ),
        ),
        v.description('List of members associated with the subscription.'),
      ),
      membership: v.pipe(
        v.partial(
          v.object({
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the subscription was created.'),
            ),
            loyaltySubscriptionId: v.pipe(
              v.string(),
              v.description('Unique identifier of the loyalty subscription.'),
            ),
            updatedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the subscription was last updated.'),
            ),
          }),
        ),
        v.description(
          'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
        ),
      ),
      reward: v.pipe(
        v.array(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('Reward code assigned to the contact.')),
              contactId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the contact.'),
              ),
              createdAt: v.pipe(
                v.string(),
                v.description('Timestamp when the reward was created.'),
              ),
              expirationDate: v.pipe(v.string(), v.description('Expiration date of the reward.')),
              id: v.pipe(v.string(), v.description('Unique identifier of the reward.')),
              loyaltyProgramId: v.pipe(
                v.string(),
                v.description('Unique identifier of the loyalty program.'),
              ),
              meta: v.pipe(
                v.record(v.string(), v.any()),
                v.description('Additional metadata related to the reward.'),
              ),
              publicDescription: v.pipe(
                v.string(),
                v.description(
                  'Customer-facing description of the reward, as configured on the reward definition.',
                ),
              ),
              rewardId: v.pipe(
                v.string(),
                v.description('Unique identifier of the reward definition.'),
              ),
              rewardName: v.pipe(
                v.string(),
                v.description(
                  'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                ),
              ),
              unit: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                ),
              ),
              updatedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the reward was last updated.'),
              ),
              validFrom: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date from which the voucher becomes valid.'),
              ),
              value: v.pipe(
                v.number(),
                v.description(
                  "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                ),
              ),
            }),
          ),
        ),
        v.description('List of rewards associated with the subscription.'),
      ),
      tier: v.pipe(
        v.array(
          v.partial(
            v.object({
              contactId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the contact.'),
              ),
              createdAt: v.pipe(v.string(), v.description('Timestamp when the tier was assigned.')),
              groupId: v.pipe(
                v.string(),
                v.description('Unique identifier of the group associated with the tier.'),
              ),
              groupName: v.pipe(
                v.string(),
                v.description('Name of the group associated with the tier.'),
              ),
              loyaltyProgramId: v.pipe(
                v.string(),
                v.description('Unique identifier of the loyalty program.'),
              ),
              meta: v.pipe(
                v.record(v.string(), v.any()),
                v.description('Additional metadata related to the tier.'),
              ),
              tierId: v.pipe(v.string(), v.description('Unique identifier of the tier.')),
              tierName: v.pipe(v.string(), v.description('Name of the tier.')),
              updatedAt: v.pipe(
                v.string(),
                v.description('Timestamp when the tier was last updated'),
              ),
            }),
          ),
        ),
        v.description('List of tier assignments for the subscription.'),
      ),
    }),
  ),
})

export const deleteLoyaltyConfigProgramsPidContactCidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    cid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postLoyaltyConfigProgramsPidPublishHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postLoyaltyConfigProgramsPidSubscriptionMembersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    contactId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Required if LoyaltySubscriptionId is not provided, must be greater than 0'),
      ),
    ),
    loyaltySubscriptionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Required if ContactId is not provided, max length 64'),
      ),
    ),
    memberContactIds: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
      v.description('Required, each item must be greater than or equal to 1'),
    ),
  }),
  response: v.partial(
    v.object({
      organizationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the organization.'),
      ),
      ownerContactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the subscription owner.'),
      ),
      memberContactIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('List of unique member contact IDs.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the subscription member was created.'),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the subscription member was last updated.'),
      ),
    }),
  ),
})

export const deleteLoyaltyConfigProgramsPidSubscriptionMembersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ memberContactIds: v.string() }),
})

export const postLoyaltyConfigProgramsPidSubscriptionsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    contactId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description('Required contact ID; must be greater than 0.'),
    ),
    loyaltySubscriptionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Optional subscription ID (max length 64).'),
      ),
    ),
    creationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
        ),
      ),
    ),
    meta: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description('Optional metadata associated with the subscription.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      organizationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the organization.'),
      ),
      loyaltyProgramId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the loyalty program.'),
      ),
      versionId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Version number of the subscription.'),
      ),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the contact.'),
      ),
      loyaltySubscriptionId: v.pipe(
        v.string(),
        v.description('Unique identifier of the subscription.'),
      ),
      meta: v.pipe(
        v.record(v.string(), v.any()),
        v.description('Metadata associated with the subscription.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the subscription was created.'),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the subscription was last updated.'),
      ),
    }),
  ),
})

export const getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    cpid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of codes'),
      ),
    }),
  ),
})

export const getLoyaltyOfferProgramsPidOffersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    state: v.optional(v.string(), 'all'),
    version: v.optional(v.picklist(['active', 'draft']), 'draft'),
  }),
  response: v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.partial(
            v.object({
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp for when this reward was created'),
              ),
              endDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp for when this reward attribution ended'),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier for the reward'),
              ),
              loyaltyProgramId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Loyalty Program to which current reward is associated'),
              ),
              name: v.pipe(v.string(), v.description('Name of the reward')),
              publicImage: v.pipe(v.string(), v.description('Public image of the reward')),
              startDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp for when this reward attribution started'),
              ),
              state: v.pipe(v.string(), v.description('State of the reward')),
              updatedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp for when this reward attribution was updated'),
              ),
            }),
          ),
        ),
        v.description('Items for the current reward'),
      ),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of the associated parameter in current reward'),
      ),
    }),
  ),
})

export const postLoyaltyOfferProgramsPidOffersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Internal name of the reward'),
    ),
    publicDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Public facing description of the reward'),
      ),
    ),
    publicImage: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the public image for the reward')),
    ),
    publicName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Public facing name of the reward'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the reward'),
      ),
      loyaltyProgramId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Loyalty program to which the reward belongs'),
      ),
      name: v.pipe(v.string(), v.description('Name of the reward')),
      publicDescription: v.pipe(v.string(), v.description('Public description of the reward')),
      publicImage: v.pipe(v.string(), v.description('Public image URL of the reward')),
      publicName: v.pipe(v.string(), v.description('Public name of the reward')),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the reward was created'),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the reward was last updated'),
      ),
    }),
  ),
})

export const postLoyaltyOfferProgramsPidRewardsAttributeHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Code generated to attribute reward to a contact'),
      ),
    ),
    contactId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Contact to attribute the reward'),
      ),
    ),
    expirationDate: v.optional(v.pipe(v.string(), v.description('Reward expiration date'))),
    loyaltySubscriptionId: v.optional(
      v.pipe(v.string(), v.description('One of contactId or loyaltySubscriptionId is required')),
    ),
    meta: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description('Offer meta information (key/value object)'),
      ),
    ),
    rewardId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Reward id'),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0.01), v.maxValue(99999999.99)),
        v.description('Value of the selected reward config'),
      ),
    ),
    validFrom: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Generated code')),
      consumedAt: v.pipe(v.string(), v.description('Timestamp for when this reward was consumed')),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Id of the contact that attributed the reward'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp for when this reward was created'),
      ),
      expirationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date of the reward'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier'),
      ),
      loyaltyProgramId: v.pipe(
        v.string(),
        v.description('Loyalty Program Id to which attributed reward belongs'),
      ),
      meta: v.pipe(
        v.record(v.string(), v.any()),
        v.description('Additional data to define the reward'),
      ),
      rewardId: v.pipe(v.string(), v.description('Unique identifier for the reward')),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp for when this reward was updated'),
      ),
      value: v.pipe(v.number(), v.description('Value of the selected reward config')),
      validFrom: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date from which the voucher becomes valid'),
      ),
    }),
  ),
})

export const postLoyaltyOfferProgramsPidRewardsRedeemHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      attributedRewardId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the attributed reward'),
      ),
      code: v.pipe(v.string(), v.description('Redemption code for the reward')),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Unique identifier for the contact'),
      ),
      loyaltySubscriptionId: v.pipe(
        v.string(),
        v.description('Identifier for the loyalty subscription'),
      ),
      meta: v.pipe(
        v.record(v.string(), v.any()),
        v.description('Additional metadata associated with the redeem request'),
      ),
      order: v.pipe(
        v.partial(
          v.object({
            amount: v.pipe(v.number(), v.description('Total amount of the order')),
            billing: v.pipe(
              v.partial(
                v.object({
                  address: v.pipe(v.string(), v.description('Address of the user')),
                  city: v.pipe(v.string(), v.description('City of the user')),
                  countryCode: v.pipe(v.string(), v.description('Country code of the user')),
                  paymentMethod: v.pipe(
                    v.string(),
                    v.description('Payment method opted by the user'),
                  ),
                  phone: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Phone number of the user'),
                  ),
                  postCode: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description("Postal Code of user's location"),
                  ),
                  region: v.pipe(v.string(), v.description('Region where user resides')),
                }),
              ),
              v.description('Billing information for the order'),
            ),
            contact_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Unique identifier for the contact'),
            ),
            coupons: v.pipe(
              v.array(v.string()),
              v.description('List of coupon codes applied to the order'),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the order was created'),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email address associated with the order'),
            ),
            id: v.pipe(v.string(), v.description('Unique identifier for the order')),
            identifiers: v.pipe(
              v.partial(
                v.object({
                  ext_id: v.pipe(v.string(), v.description('External identifier for the order')),
                  loyalty_subscription_id: v.pipe(
                    v.string(),
                    v.description('Identifier for the loyalty subscription'),
                  ),
                }),
              ),
              v.description('Additional identifiers for the order'),
            ),
            products: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    category: v.pipe(
                      v.array(v.string()),
                      v.description('List of categories the product belongs to'),
                    ),
                    price: v.pipe(v.number(), v.description('Price of the product')),
                    productId: v.pipe(
                      v.string(),
                      v.description('Unique identifier for the product'),
                    ),
                    quantity: v.pipe(v.number(), v.description('Quantity of the product')),
                    variantId: v.pipe(
                      v.string(),
                      v.description('Identifier for the product variant'),
                    ),
                  }),
                ),
              ),
              v.description('List of products in the order'),
            ),
            status: v.pipe(v.string(), v.description('Current status of the order')),
            storeId: v.pipe(
              v.string(),
              v.description('Identifier for the store where the order was placed'),
            ),
            updatedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the order was last updated'),
            ),
          }),
        ),
        v.description('Order details for the redemption'),
      ),
      rewardId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the reward'),
      ),
      ttl: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Time to live in seconds for the redemption request'),
      ),
      autoComplete: v.pipe(
        v.boolean(),
        v.description('Whether the redemption should be automatically completed'),
      ),
    }),
  ),
  response: RedeemSchema,
})

export const postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    tid: v.string(),
  }),
  response: RedeemSchema,
})

export const deleteLoyaltyOfferProgramsPidRewardsRevokeHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ attributedRewardIds: v.string() })),
})

export const postLoyaltyOfferProgramsPidRewardsValidateHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      attributedRewardId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the attributed reward'),
      ),
      code: v.pipe(v.string(), v.description('Validation code for the reward')),
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Unique identifier for the contact'),
      ),
      loyaltySubscriptionId: v.pipe(
        v.string(),
        v.description('Identifier for the loyalty subscription'),
      ),
      pointOfSellId: v.pipe(v.string(), v.description('Identifier for the point of sale')),
      rewardId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the reward'),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      authorize: v.pipe(v.boolean(), v.description('Boolean value to authorize a reward or not')),
    }),
  ),
})

export const getLoyaltyOfferProgramsPidRewardsRidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
  response: v.object({
    attributionPerConsumer: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of times a consumer can be attributed this reward'),
      ),
    ),
    balanceDefinitionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the balance definition'),
      ),
    ),
    code: v.optional(v.pipe(v.string(), v.description('Unique code for the reward'))),
    codeCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total number of codes generated'),
      ),
    ),
    codeGeneratorId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the code generator'),
      ),
    ),
    codePoolId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the code pool'),
      ),
    ),
    config: v.optional(v.pipe(v.string(), v.description('Configuration settings for the reward'))),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the reward was created'),
      ),
    ),
    disabledAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Disabled date of the reward'),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date of the reward validity'),
      ),
    ),
    expirationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date of the reward'),
      ),
    ),
    expirationModifier: v.pipe(
      v.optional(v.picklist(['startOfPeriod', 'endOfPeriod', 'noModification']), 'noModification'),
      v.description(
        'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
      ),
    ),
    expirationUnit: v.optional(
      v.pipe(
        v.string(),
        v.description("Unit of time for the rewards's availability (e.g., day/week/month/year)."),
      ),
    ),
    expirationValue: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of days/weeks/month/year for reward expiry'),
      ),
    ),
    generator: v.optional(
      v.pipe(
        v.partial(
          v.object({
            createdAt: v.pipe(v.string(), v.description('Timestamp when the reward was created')),
            description: v.pipe(
              v.string(),
              v.description('Public facing description of the reward'),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique identifier for the reward'),
            ),
            name: v.pipe(v.string(), v.description('Name of the reward')),
            pattern: v.pipe(v.string(), v.description('Generated pattern')),
            updatedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the reward was created'),
            ),
          }),
        ),
        v.description('object'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the reward'),
      ),
    ),
    limits: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the reward limit was created'),
              ),
              durationUnit: v.pipe(
                v.string(),
                v.description(
                  "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                ),
              ),
              durationValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of days/weeks/month/year for reward limit'),
              ),
              limitValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Value of the limit'),
              ),
              rewardLimitId: v.pipe(
                v.string(),
                v.description('Unique identifier for the reward limit'),
              ),
              slidingSchedule: v.pipe(
                v.boolean(),
                v.description(
                  'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                ),
              ),
              type: v.pipe(v.string(), v.description('Type of reward')),
              updatedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the reward limit was created'),
              ),
            }),
          ),
        ),
        v.description('Attribution / Redeem Limits for the reward'),
      ),
    ),
    loyaltyProgramId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the loyalty program to which the current reward belongs to'),
      ),
    ),
    meta: v.optional(
      v.pipe(v.record(v.string(), v.any()), v.description('Additional data for reward definition')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the reward'))),
    products: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              createdAt: v.pipe(
                v.string(),
                v.description('Timestamp when the product was created'),
              ),
              imageRef: v.pipe(v.string(), v.description('URL of the product image')),
              productId: v.pipe(v.string(), v.description('Unique identifier for the product')),
              value: v.pipe(v.string(), v.description('string')),
            }),
          ),
        ),
        v.description('Selected products for reward definition'),
      ),
    ),
    publicDescription: v.optional(
      v.pipe(v.string(), v.description('Public description for the reward')),
    ),
    publicImage: v.optional(v.pipe(v.string(), v.description('Public Image for the reward'))),
    publicName: v.optional(v.pipe(v.string(), v.description('Public name for the reward'))),
    redeemPerConsumer: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Defines the redeem limit for the consumer'),
      ),
    ),
    redeemRules: v.optional(
      v.pipe(v.array(v.string()), v.description('Rules defined to redeem a reward')),
    ),
    rewardConfigs: v.optional(
      v.pipe(
        v.partial(
          v.object({
            attribution: v.pipe(v.string(), v.description('Attribution config of the reward')),
            code: v.pipe(v.string(), v.description('Code config of the reward')),
            value: v.pipe(v.string(), v.description('Value config of the reward')),
          }),
        ),
        v.description('object'),
      ),
    ),
    rule: v.optional(
      v.pipe(
        v.partial(
          v.object({
            condition: v.pipe(
              RuleConditionResponseSchema,
              v.description('Selected rule condition'),
            ),
            createdAt: v.pipe(v.string(), v.description('Timestamp when the rule was created')),
            description: v.pipe(v.string(), v.description('Description of the rule')),
            event: v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('Name of the event')),
                  source: v.pipe(v.string(), v.description('Source of the event')),
                }),
              ),
              v.description('Selected event in the rule'),
            ),
            isInternal: v.pipe(
              v.boolean(),
              v.description("Metric to identify if it's an internal rule or not"),
            ),
            loyaltyProgramId: v.pipe(
              v.string(),
              v.description('Loyalty Program id to which current rule is associated'),
            ),
            loyaltyVersionId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Loyalty Version id to which current rule is associated'),
            ),
            meta: v.pipe(v.any(), v.description('Additional data to define the rule')),
            name: v.pipe(v.string(), v.description('Rule name')),
            results: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    action: v.pipe(v.string(), v.description('Action for the defined rule')),
                    parameters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the rule')),
                            value: v.pipe(
                              ValueResponseSchema,
                              v.description('Selected value of the parameter to define the rule'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Parameters to define the reward'),
                    ),
                    service: v.pipe(
                      v.string(),
                      v.description('Selected service to define the reward'),
                    ),
                  }),
                ),
              ),
              v.description('Results of the rule definition'),
            ),
            ruleId: v.pipe(v.string(), v.description('Unique identifier for the rule')),
            ruleType: v.pipe(v.string(), v.description('Type of the rule')),
            updatedAt: v.pipe(v.string(), v.description('Timestamp when the rule was updated')),
          }),
        ),
        v.description('Rule to define the reward'),
      ),
    ),
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date of attribution of the reward'),
      ),
    ),
    subtractBalanceDefinitionId: v.optional(
      v.pipe(
        v.string(),
        v.description('Id of the selected balance while redeeming / attributing a reward'),
      ),
    ),
    subtractBalanceStrategy: v.optional(
      v.pipe(
        v.string(),
        v.description('Strategy of the Balance while redeeming / attributing a reward'),
      ),
    ),
    subtractBalanceValue: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of balance to be selected while redeeming / attributing a reward'),
      ),
    ),
    subtractTotalBalance: v.optional(
      v.pipe(v.boolean(), v.description('Value to indicate to subtract full balance or not')),
    ),
    totalAttribution: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Defines the limit to which a consumer can attribute a reward'),
      ),
    ),
    totalRedeem: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Defines the limit to which a consumer can redeem a reward'),
      ),
    ),
    triggerId: v.optional(
      v.pipe(v.string(), v.description('Id of the Rule to be updated for that reward')),
    ),
    unit: v.optional(v.pipe(v.string(), v.description('Selected unit of the balance'))),
    updatedAt: v.optional(
      v.pipe(v.string(), v.description('Timestamp for when this reward was last updated.')),
    ),
    value: v.optional(
      v.pipe(v.number(), v.description('Value of metric in selected config for reward definition')),
    ),
    valueType: v.optional(
      v.pipe(v.string(), v.description('Type of config selected for reward definition')),
    ),
  }),
})

export const getLoyaltyOfferProgramsPidVouchersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    sortField: v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
    contactId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    metadata_key_value: v.optional(v.string()),
    rewardId: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      contactId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contact id associated with the current reward'),
      ),
      contactRewards: v.pipe(
        v.array(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('Generated code')),
              consumedAt: v.pipe(
                v.string(),
                v.description('Timestamp when the reward limit was consumed'),
              ),
              createdAt: v.pipe(
                v.string(),
                v.description('Timestamp when the reward limit was created'),
              ),
              expirationDate: v.pipe(v.string(), v.description('Reward expiration date')),
              id: v.pipe(v.string(), v.description('Unique identifier for the contact')),
              meta: v.pipe(
                v.record(v.string(), v.any()),
                v.description('Additional data for the reward'),
              ),
              rewardId: v.pipe(v.string(), v.description('Unique identifier for the reward')),
              unit: v.pipe(
                v.string(),
                v.description('Unit of the balance selected in the reward definition'),
              ),
              updatedAt: v.pipe(
                v.string(),
                v.description('Timestamp when the reward limit was updated'),
              ),
              value: v.pipe(v.number(), v.description('Value of the selected reward config')),
              validFrom: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date from which the voucher becomes valid'),
              ),
            }),
          ),
        ),
        v.description('List of all the rewards for current contact'),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of the rewards associated with the current contact'),
      ),
      loyaltyProgramId: v.pipe(v.string(), v.description('Loyalty Program Id for the contact')),
      loyaltySubscriptionId: v.pipe(
        v.string(),
        v.description('Loyalty Subscription Id for the contact'),
      ),
    }),
  ),
})

export const postLoyaltyTierProgramsPidContactsCidTiersTidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    cid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    tid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      contactId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Contact to which the tier is assigned'),
      ),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      groupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group Id to which the tier is associated'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the assigned tier'),
      ),
      loyaltyProgramId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Associated loyalty program Id'),
      ),
      meta: v.pipe(v.record(v.string(), v.any()), v.description('object')),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const getLoyaltyTierProgramsPidTierGroupsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
  response: v.partial(v.object({ items: v.array(TierGroupSchema) })),
})

export const postLoyaltyTierProgramsPidTierGroupsHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    downgradeStrategy: v.pipe(
      v.optional(
        v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
        'real_time',
      ),
      v.description(
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the tier group')),
    meta: v.optional(
      v.pipe(
        v.partial(
          v.looseObject({
            isInternal: v.pipe(
              v.boolean(),
              v.description('Indicates whether the tier group is internal.'),
            ),
          }),
        ),
        v.description('Additional metadata for the tier group.'),
        v.metadata({ examples: [{ isInternal: true }] }),
      ),
    ),
    tierOrder: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Order of the tiers in the group in ascending order'),
      ),
    ),
    upgradeStrategy: v.pipe(
      v.optional(
        v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
        'real_time',
      ),
      v.description(
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      ),
    ),
    upgradeSchedule: v.optional(
      v.pipe(
        v.partial(
          v.object({
            durationValue: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Duration value for the schedule.'),
            ),
            durationUnit: v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description('Duration unit for the schedule.'),
            ),
            durationModifier: v.pipe(
              v.picklist(['start_of_period', 'end_of_period']),
              v.description('Modifier for the duration.'),
            ),
            scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
          }),
        ),
        v.description(
          'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
        ),
      ),
    ),
    downgradeSchedule: v.optional(
      v.pipe(
        v.partial(
          v.object({
            durationValue: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Duration value for the schedule.'),
            ),
            durationUnit: v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description('Duration unit for the schedule.'),
            ),
            durationModifier: v.pipe(
              v.picklist(['start_of_period', 'end_of_period']),
              v.description('Modifier for the duration.'),
            ),
            scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
          }),
        ),
        v.description(
          'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
        ),
      ),
    ),
  }),
  response: TierGroupSchema,
})

export const getLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    gid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
  response: TierGroupSchema,
})

export const putLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    gid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    downgradeStrategy: v.pipe(
      v.optional(
        v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
        'real_time',
      ),
      v.description(
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the tier group')),
    meta: v.optional(
      v.pipe(
        v.partial(
          v.looseObject({
            isInternal: v.pipe(
              v.boolean(),
              v.description('Indicates whether the tier group is internal.'),
            ),
          }),
        ),
        v.description('Additional metadata for the tier group.'),
        v.metadata({ examples: [{ isInternal: true }] }),
      ),
    ),
    tierOrder: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Order of the tiers in the group in ascending order'),
      v.metadata({ examples: [[]] }),
    ),
    upgradeStrategy: v.pipe(
      v.optional(
        v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
        'real_time',
      ),
      v.description(
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      ),
    ),
  }),
  response: TierGroupSchema,
})

export const deleteLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    gid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.string(),
})

export const postLoyaltyTierProgramsPidTierGroupsGidTiersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    gid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    accessConditions: v.array(
      v.partial(
        v.object({
          balanceDefinitionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Balance definition identifier for accessing the tier'),
          ),
          minimumValue: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value required to access the tier'),
          ),
        }),
      ),
    ),
    imageRef: v.optional(v.pipe(v.string(), v.description('Image of the tier'))),
    name: v.pipe(v.string(), v.description('Name of the tier to be created')),
    tierRewards: v.optional(
      v.array(
        v.partial(
          v.object({
            rewardId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Reward unique identifier'),
            ),
          }),
        ),
      ),
    ),
  }),
  response: TierSchema,
})

export const getLoyaltyTierProgramsPidTiersHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
  response: v.partial(v.object({ items: v.array(TierSchema) })),
})

export const putLoyaltyTierProgramsPidTiersTidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    tid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    accessConditions: v.array(
      v.partial(
        v.object({
          balanceDefinitionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Balance definition identifier for accessing the tier'),
          ),
          minimumValue: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value required to access the tier'),
          ),
        }),
      ),
    ),
    imageRef: v.optional(v.pipe(v.string(), v.description('Image of the tier'))),
    name: v.pipe(v.string(), v.description('Name of the tier to be created')),
    tierRewards: v.array(
      v.partial(
        v.object({
          rewardId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Reward unique identifier'),
          ),
        }),
      ),
    ),
  }),
  response: TierSchema,
})

export const deleteLoyaltyTierProgramsPidTiersTidHandler = defineHandler({
  param: v.object({
    pid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    tid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.string(),
})

export const getWalletPassesPassIdInstallUrlContactIdHandler = defineHandler({
  param: v.object({
    passId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    contactId: v.string(),
  }),
  query: v.object({
    byExtId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: WalletPassInstallUrlSchema,
})

export const postWalletPassesInstallationIdRedeemHandler = defineHandler({
  param: v.object({
    installationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: WalletPassRedeemRequestSchema,
  response: WalletPassRedeemResponseSchema,
})

export const getAutomationCatalogHandler = defineHandler({
  query: v.partial(
    v.object({
      category: v.picklist([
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
      ]),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        triggers: v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description('The trigger type, as used in `triggers[].type`'),
                ),
                category: v.pipe(
                  v.string(),
                  v.description('Category of the type, as accepted by the `category` parameter'),
                  v.metadata({ examples: ['contacts'] }),
                ),
                description: v.string(),
                event_names: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'custom_event only. The custom events the account already receives; `event_name` must be one of them.',
                  ),
                ),
                readiness: v.pipe(
                  v.string(),
                  v.description(
                    'no_event_yet for order_created or cart_updated when eCommerce is active but the account has not received such an event yet; the automation starts with the first one. Absent otherwise.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Trigger types this account can use'),
        ),
        unavailable_triggers: v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(v.string(), v.description('The trigger type')),
                category: v.pipe(
                  v.string(),
                  v.description('Category of the type, as accepted by the `category` parameter'),
                  v.metadata({ examples: ['contacts'] }),
                ),
                requires: v.pipe(
                  v.string(),
                  v.description('What is missing, for example ecommerce_activation'),
                ),
                message: v.pipe(
                  v.string(),
                  v.description('What must be set up in Brevo before the trigger can be used.'),
                ),
              }),
            ),
          ),
          v.description(
            'Triggers this account cannot use yet, with what they need. Always present (empty when none).',
          ),
        ),
        steps: v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(v.string(), v.description('The step type, as used in `steps[].type`')),
                category: v.pipe(
                  v.string(),
                  v.description('Category of the type, as accepted by the `category` parameter'),
                  v.metadata({ examples: ['contacts'] }),
                ),
                description: v.string(),
                unavailable_fields: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Fields of this step that are not enabled for this account and are refused with `not_available`, for example ["auth", "headers"] on call_webhook when webhook authentication is not enabled. Absent when every field is available.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Step types this account can use'),
        ),
      }),
    ),
    v.description(
      'The trigger types and step types this account can use, each with its name and a short description.',
    ),
  ),
})

export const getAutomationCatalogTypeSchemaHandler = defineHandler({
  param: v.object({ type: v.pipe(v.string(), v.regex(/^[a-z][a-z0-9_]{0,63}$/)) }),
  response: v.pipe(
    v.partial(
      v.object({
        title: v.pipe(v.string(), v.description('The type name')),
        description: v.pipe(v.string(), v.description('What the trigger or step does')),
        'x-kind': v.pipe(v.picklist(['trigger', 'step']), v.description('trigger or step')),
        type: v.pipe(v.string(), v.description('Always object')),
        properties: v.pipe(
          v.any(),
          v.description('The fields of the trigger or step object, as JSON Schema'),
        ),
        required: v.pipe(v.array(v.string()), v.description('Fields that must be sent')),
        additionalProperties: v.pipe(
          v.boolean(),
          v.description('Always false. Unknown fields are refused.'),
        ),
      }),
    ),
    v.description(
      'JSON Schema of one trigger object (for `triggers[]`) or one step object (for `steps[]`), with `title` (the type), `description`, `x-kind` (`trigger` or `step`), `properties`, `required` and `additionalProperties: false`. A field with `x-lookup` takes an ID from another resource; the value names that lookup (see the operation description).\n',
    ),
  ),
})

export const getAutomationWorkflowsHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      status: v.picklist(['active', 'pause', 'inactive']),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      triggerTypes: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      total_workflows_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Number of automations that match the filters, whatever `limit` and `offset`',
        ),
      ),
      workflows: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'ID of the automation, for `GET /automation/workflows/{workflowId}` and `PUT /automation/workflows/{workflowId}`',
                ),
              ),
              name: v.pipe(v.string(), v.description('Name of the automation, as shown in Brevo')),
              status: v.pipe(
                v.string(),
                v.description('active, pause, or inactive (a draft or a stopped automation)'),
              ),
            }),
          ),
        ),
        v.description('The matching automations, newest first'),
      ),
    }),
  ),
})

export const postAutomationWorkflowsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
      v.metadata({ examples: ['Welcome series'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional internal description of the automation'),
        v.metadata({ examples: ['Welcomes new newsletter subscribers'] }),
      ),
    ),
    reentry: v.optional(
      v.pipe(
        v.partial(
          v.object({
            allowed: v.pipe(
              v.boolean(),
              v.description(
                'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
              ),
            ),
            delay: v.pipe(
              v.string(),
              v.description(
                'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
              ),
            ),
          }),
        ),
        v.description(
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
        ),
      ),
    ),
    triggers: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            type: v.pipe(
              v.picklist([
                'added_to_lists',
                'order_created',
                'cart_updated',
                'custom_event',
                'contact_match_one_segment',
                'anniversary',
                'page_visited',
                'removed_from_lists',
                'manual_trigger',
              ]),
              v.description('Trigger type, as listed by `GET /automation/catalog`'),
            ),
            lists: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description('List ID'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                ),
              ),
            ),
            event_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description(
                  'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                ),
              ),
            ),
            segment: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Segment ID'),
                  ),
                  name: v.pipe(v.string(), v.description('Segment name')),
                }),
                v.description(
                  'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                ),
              ),
            ),
            schedule: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                ),
              ),
            ),
            attribute: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                ),
              ),
            ),
            when: v.optional(
              v.pipe(
                v.picklist(['same_day', 'before_the_date', 'after_the_date']),
                v.description(
                  'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                ),
              ),
            ),
            offset: v.optional(
              v.pipe(
                v.object({
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('How many units before or after the date'),
                  ),
                  unit: v.pipe(
                    v.picklist(['day', 'week', 'month']),
                    v.description('Unit of duration'),
                  ),
                }),
                v.description(
                  'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(3),
      ),
      v.description(
        'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
      ),
    ),
    steps: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(
              v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,32}$/)),
              v.description(
                'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
              ),
              v.metadata({ examples: ['mail'] }),
            ),
            type: v.pipe(
              v.picklist([
                'send_email',
                'time_delay',
                'add_to_list',
                'remove_from_list',
                'update_contact_attribute',
                'call_webhook',
                'send_sms',
                'delete_contact',
                'blocklist_contact',
                'start_another_workflow',
                'go_to_step',
                'percentage_split',
              ]),
              v.description('Step type, as listed by `GET /automation/catalog`'),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The id of the step that runs after this one, or null for the last step. Always send it.',
              ),
            ),
            send_email: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                ),
              ),
            ),
            time_delay: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                ),
              ),
            ),
            add_to_list: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                ),
              ),
            ),
            remove_from_list: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                ),
              ),
            ),
            update_contact_attribute: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                ),
              ),
            ),
            call_webhook: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                ),
              ),
            ),
            send_sms: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                ),
              ),
            ),
            delete_contact: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                ),
              ),
            ),
            blocklist_contact: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                ),
              ),
            ),
            start_another_workflow: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                ),
              ),
            ),
            go_to_step: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                ),
              ),
            ),
            percentage_split: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(50),
      ),
      v.description(
        'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the new automation. The draft is listed in Brevo under Automations.'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Status of the new automation. Always a draft (inactive) until it is activated.',
        ),
      ),
      warnings: v.pipe(
        v.array(
          v.partial(
            v.object({
              path: v.pipe(
                v.string(),
                v.description(
                  'Where the problem is, for example steps[1].send_email.template_id or triggers[0]',
                ),
              ),
              code: v.pipe(
                v.string(),
                v.description(
                  'template_inactive, template_no_sender, reentry_recommended, event_data_unavailable, list_name_replaced, segment_name_replaced, unicode_needed or us_compliance_off',
                ),
              ),
              message: v.pipe(
                v.string(),
                v.description('What the warning means and how to resolve it'),
              ),
              template_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The template concerned (template warnings only)'),
              ),
            }),
          ),
        ),
        v.description(
          "Problems that do not block the draft but should be resolved before activating it, the same as validate returns, for example an email template that is inactive or has no sender, a recurring trigger without re-entry, or a list name replaced by the account's.",
        ),
      ),
      definition: v.pipe(
        AutomationWorkflowDefinitionSchema,
        v.description(
          'The new workflow, as `GET /automation/workflows/{workflowId}` returns it, with `editor_url`',
        ),
      ),
    }),
  ),
})

export const postAutomationWorkflowsValidateHandler = defineHandler({
  query: v.partial(
    v.object({
      workflow_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
      v.metadata({ examples: ['Welcome series'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional internal description of the automation'),
        v.metadata({ examples: ['Welcomes new newsletter subscribers'] }),
      ),
    ),
    reentry: v.optional(
      v.pipe(
        v.partial(
          v.object({
            allowed: v.pipe(
              v.boolean(),
              v.description(
                'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
              ),
            ),
            delay: v.pipe(
              v.string(),
              v.description(
                'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
              ),
            ),
          }),
        ),
        v.description(
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
        ),
      ),
    ),
    triggers: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.optional(
              v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.string()]),
                v.description(
                  'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                ),
                v.metadata({ examples: [1] }),
              ),
            ),
            type: v.pipe(
              v.picklist([
                'added_to_lists',
                'order_created',
                'cart_updated',
                'custom_event',
                'contact_match_one_segment',
                'anniversary',
                'page_visited',
                'removed_from_lists',
                'manual_trigger',
              ]),
              v.description('Trigger type, as listed by `GET /automation/catalog`'),
            ),
            lists: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description('List ID'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                ),
              ),
            ),
            event_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description(
                  'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                ),
              ),
            ),
            segment: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Segment ID'),
                  ),
                  name: v.pipe(v.string(), v.description('Segment name')),
                }),
                v.description(
                  'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                ),
              ),
            ),
            schedule: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                ),
              ),
            ),
            attribute: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                ),
              ),
            ),
            when: v.optional(
              v.pipe(
                v.picklist(['same_day', 'before_the_date', 'after_the_date']),
                v.description(
                  'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                ),
              ),
            ),
            offset: v.optional(
              v.pipe(
                v.object({
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('How many units before or after the date'),
                  ),
                  unit: v.pipe(
                    v.picklist(['day', 'week', 'month']),
                    v.description('Unit of duration'),
                  ),
                }),
                v.description(
                  'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(3),
      ),
      v.description(
        'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
      ),
    ),
    steps: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(
              v.union([v.pipe(v.number(), v.integer()), v.string()]),
              v.description(
                'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
              ),
              v.metadata({ examples: ['mail'] }),
            ),
            type: v.pipe(
              v.picklist([
                'send_email',
                'time_delay',
                'add_to_list',
                'remove_from_list',
                'update_contact_attribute',
                'call_webhook',
                'send_sms',
                'delete_contact',
                'blocklist_contact',
                'start_another_workflow',
                'go_to_step',
                'percentage_split',
              ]),
              v.description('Step type, as listed by `GET /automation/catalog`'),
            ),
            next: v.pipe(
              v.union([v.nullable(v.pipe(v.number(), v.integer())), v.nullable(v.string())]),
              v.description(
                'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
              ),
            ),
            send_email: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                ),
              ),
            ),
            time_delay: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                ),
              ),
            ),
            add_to_list: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                ),
              ),
            ),
            remove_from_list: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                ),
              ),
            ),
            update_contact_attribute: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                ),
              ),
            ),
            call_webhook: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                ),
              ),
            ),
            send_sms: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                ),
              ),
            ),
            delete_contact: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                ),
              ),
            ),
            blocklist_contact: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                ),
              ),
            ),
            start_another_workflow: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                ),
              ),
            ),
            go_to_step: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                ),
              ),
            ),
            percentage_split: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(50),
      ),
      v.description(
        'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
      ),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
        ),
      ),
    ),
    confirm_contact_exit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      valid: v.pipe(
        v.boolean(),
        v.description('True when `POST /automation/workflows` would accept this body'),
      ),
      errors: v.pipe(
        v.array(v.partial(v.object({ path: v.string(), code: v.string(), message: v.string() }))),
        v.description(
          'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` (required, invalid_value, invalid_graph, unknown_field (a key the request does not have; `version` or `confirm_contact_exit` without `workflow_id` means an update body: validate it with `workflow_id`), unknown_step, unsupported_type, restricted_by_plan, not_available, event_not_found, template_not_found; with `workflow_id` also version_required, version_conflict, unsupported_workflow, unknown_step_id, unknown_trigger_id, unsupported_setting and contacts_would_exit) and a `message`. Empty when valid.\n',
        ),
      ),
      warnings: v.pipe(
        v.array(
          v.partial(
            v.object({
              path: v.string(),
              code: v.string(),
              message: v.string(),
              template_id: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        v.description(
          "Problems that do not block the draft but should be resolved before activating it, each with `path`, `code` and `message`: template_inactive and template_no_sender (with `template_id`; a template made with `POST /smtp/templates` sends from the sender of its `senderId`, so pass an active sender from `GET /senders` when you make one), reentry_recommended (path triggers[i]) for an order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger when `reentry` is not allowed, because each contact will then run the workflow at most once, ever; list_name_replaced and segment_name_replaced (a list or segment name differs from the account's; the account's name is stored); unicode_needed (SMS content with characters outside the GSM 7-bit alphabet and unicode false); us_compliance_off (organisation_prefix or unsubscribe_instructions sent with manage_us_compliance false; they are not stored); event_data_unavailable (a call_webhook include_event_data, or SMS content with `{{ params.* }}` and no event_data, when not every trigger is an event: the event variables stay empty).\n",
        ),
      ),
      definition: v.pipe(
        AutomationWorkflowDefinitionSchema,
        v.description(
          'When valid, the automation as it would be created or, with `workflow_id`, as it would be after the edit. Its `version` is only a preview of the version after the edit; never send it as `version` (send `current_version`).',
        ),
      ),
      changes: v.pipe(
        v.any(),
        v.description(
          'With `workflow_id` only. What the edit would do, as `PUT /automation/workflows/{workflowId}` returns it (workflow name_changed, description_changed and reentry_changed; triggers and steps kept, changed, added, replaced, removed, moved, where moved is a subset of kept; templates copied and kept)',
        ),
      ),
      impact: v.pipe(
        v.any(),
        v.description(
          'With `workflow_id` only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts waiting on steps the edit removes from an active or paused automation; they would leave it',
        ),
      ),
      current_version: v.pipe(
        v.string(),
        v.description(
          "With `workflow_id`, always (valid or not). The automation's stored version, the one to send as `version` to `PUT /automation/workflows/{workflowId}`; when it differs from the `version` you sent, the answer has a version_conflict error.",
        ),
      ),
      unsupported: v.pipe(
        v.array(v.any()),
        v.description(
          'With `workflow_id`, on an unsupported_workflow error only. The parts the public API cannot express, each `{kind (trigger, step, condition or workflow, as for more than 3 entry triggers), id, type, reason}`; the automation can only be edited in the Brevo editor.',
        ),
      ),
    }),
  ),
})

export const getAutomationWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    workflowId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  query: v.partial(v.object({ format: v.literal('request') })),
  response: v.union([AutomationWorkflowDefinitionSchema, AutomationWorkflowEditableSchema]),
})

export const putAutomationWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    workflowId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Name of the automation, as shown in Brevo. 1 to 255 characters.'),
      v.metadata({ examples: ['Welcome series'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
        ),
        v.metadata({ examples: ['Welcomes new newsletter subscribers'] }),
      ),
    ),
    reentry: v.optional(
      v.pipe(
        v.partial(
          v.object({
            allowed: v.pipe(
              v.boolean(),
              v.description(
                'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
              ),
            ),
            delay: v.pipe(
              v.string(),
              v.description(
                'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
              ),
            ),
          }),
        ),
        v.description(
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
        ),
      ),
    ),
    triggers: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.optional(
              v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.string()]),
                v.description(
                  'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                ),
                v.metadata({ examples: [1] }),
              ),
            ),
            type: v.pipe(
              v.picklist([
                'added_to_lists',
                'order_created',
                'cart_updated',
                'custom_event',
                'contact_match_one_segment',
                'anniversary',
                'page_visited',
                'removed_from_lists',
                'manual_trigger',
              ]),
              v.description('Trigger type, as listed by `GET /automation/catalog`'),
            ),
            lists: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description('List ID'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                ),
              ),
            ),
            event_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description(
                  'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                ),
              ),
            ),
            segment: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Segment ID'),
                  ),
                  name: v.pipe(v.string(), v.description('Segment name')),
                }),
                v.description(
                  'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                ),
              ),
            ),
            schedule: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                ),
              ),
            ),
            attribute: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                ),
              ),
            ),
            when: v.optional(
              v.pipe(
                v.picklist(['same_day', 'before_the_date', 'after_the_date']),
                v.description(
                  'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                ),
              ),
            ),
            offset: v.optional(
              v.pipe(
                v.object({
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('How many units before or after the date'),
                  ),
                  unit: v.pipe(
                    v.picklist(['day', 'week', 'month']),
                    v.description('Unit of duration'),
                  ),
                }),
                v.description(
                  'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(3),
      ),
      v.description(
        'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
      ),
    ),
    steps: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(
              v.union([v.pipe(v.number(), v.integer()), v.string()]),
              v.description(
                'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
              ),
              v.metadata({ examples: [3] }),
            ),
            type: v.pipe(
              v.picklist([
                'send_email',
                'time_delay',
                'add_to_list',
                'remove_from_list',
                'update_contact_attribute',
                'call_webhook',
                'send_sms',
                'delete_contact',
                'blocklist_contact',
                'start_another_workflow',
                'go_to_step',
                'percentage_split',
              ]),
              v.description('Step type, as listed by `GET /automation/catalog`'),
            ),
            next: v.pipe(
              v.union([v.nullable(v.pipe(v.number(), v.integer())), v.nullable(v.string())]),
              v.description(
                'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
              ),
            ),
            send_email: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                ),
              ),
            ),
            time_delay: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                ),
              ),
            ),
            add_to_list: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                ),
              ),
            ),
            remove_from_list: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                ),
              ),
            ),
            update_contact_attribute: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                ),
              ),
            ),
            call_webhook: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                ),
              ),
            ),
            send_sms: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                ),
              ),
            ),
            delete_contact: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                ),
              ),
            ),
            blocklist_contact: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                ),
              ),
            ),
            start_another_workflow: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                ),
              ),
            ),
            go_to_step: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                ),
              ),
            ),
            percentage_split: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(50),
      ),
      v.description(
        'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
      ),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
      ),
      v.metadata({ examples: ['v1.b8ae68c34cca6767f93e7a371b35a9ec'] }),
    ),
    confirm_contact_exit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the automation'),
      ),
      status: v.pipe(v.string(), v.description('Status of the automation, unchanged by the edit')),
      version: v.pipe(
        v.string(),
        v.description(
          'The new version, the one `GET /automation/workflows/{workflowId}` now returns; send it with the next edit',
        ),
      ),
      warnings: v.pipe(
        v.array(
          v.partial(
            v.object({
              path: v.string(),
              code: v.string(),
              message: v.string(),
              template_id: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        v.description(
          'Problems that do not block, each with `path`, `code`, `message` and, for template warnings, `template_id`. The codes of validation with `workflow_id`, plus: `template_already_copied` (a step kept its copy of a template, so later edits of the source are not used); `contacts_may_exit` (steps of an active or paused workflow were removed, returned even when no contact was waiting on them); `restricted_by_plan`, `not_available`, `event_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `workflow_not_found` and `workflow_step_not_found` on a trigger or step the edit kept unchanged (create would refuse them); and `propagation_incomplete` (the change is saved but may take up to an hour to reach running contacts; sending the same edit again repairs it).',
        ),
      ),
      changes: v.pipe(
        v.any(),
        v.description(
          'What the edit did: `workflow` `{"name_changed", "description_changed", "reentry_changed"}`; `triggers` and `steps` each `{"kept", "changed", "added" [{ref, id, type}], "replaced" [{old_id, old_type, id, type}], "removed", "moved"}` (`moved` is a subset of `kept`: kept nodes now at another place in the chain); and `templates` `{"copied" [{step_id, source_template_id, template_id}], "kept" [{step_id, template_id}]}`',
        ),
      ),
      impact: v.pipe(
        v.any(),
        v.description(
          '`{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts that were waiting on removed steps of an active or paused automation',
        ),
      ),
      definition: v.pipe(
        AutomationWorkflowDefinitionSchema,
        v.description(
          'The workflow after the edit, as `GET /automation/workflows/{workflowId}` returns it',
        ),
      ),
    }),
  ),
})

export const getAutomationWorkflowsWorkflowIdMetricsHandler = defineHandler({
  param: v.object({
    workflowId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  query: v.partial(
    v.object({
      date_range: v.picklist(['last_7_days', 'last_30_days', 'last_90_days']),
      from_date: v.string(),
      to_date: v.string(),
      include: v.literal('steps'),
    }),
  ),
  response: AutomationWorkflowMetricsSchema,
})

export const putAutomationWorkflowsWorkflowIdStatusHandler = defineHandler({
  param: v.object({
    workflowId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  json: v.strictObject({
    status: v.pipe(
      v.picklist(['active', 'pause', 'inactive']),
      v.description(
        'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(v.boolean(), v.description('True when the status changed')),
      reason: v.pipe(v.string(), v.description('Why the status was not changed, when it was not')),
    }),
  ),
})

export const getEmailCampaignsHandler = defineHandler({
  query: v.object({
    type: v.optional(v.picklist(['classic', 'trigger'])),
    status: v.optional(
      v.picklist([
        'suspended',
        'archive',
        'sent',
        'queued',
        'draft',
        'inProcess',
        'inReview',
        'cancelling',
        'cancelled',
      ]),
    ),
    statistics: v.optional(v.picklist(['globalStats', 'linksStats', 'statsByDomain'])),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    excludeHtmlContent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
    excludePdfAttachment: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      campaigns: v.array(
        v.intersect([
          GetExtendedCampaignOverviewSchema,
          v.object({
            recipients: GetCampaignRecipientsSchema,
            shareLink: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Link to share the campaign on social medias'),
                v.metadata({ examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'] }),
              ),
            ),
            statistics: GetExtendedCampaignStatsSchema,
          }),
        ]),
      ),
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of Email campaigns retrieved'),
        v.metadata({ examples: [24] }),
      ),
    }),
  ),
})

export const postEmailCampaignsHandler = defineHandler({
  json: v.object({
    abTesting: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    attachmentUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
        ),
        v.metadata({ examples: ['https://attachment.domain.com'] }),
      ),
    ),
    emailExpirationDate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            duration: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(3600n),
              ),
              v.description(
                'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
              ),
              v.metadata({ examples: [30] }),
            ),
            unit: v.pipe(
              v.picklist(['days', 'weeks', 'months']),
              v.description('unit of the duration'),
              v.metadata({ examples: ['weeks'] }),
            ),
          }),
        ),
        v.description(
          'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
        ),
      ),
    ),
    footer: v.optional(
      v.pipe(
        v.string(),
        v.description('Footer of the email campaign'),
        v.metadata({ examples: ['[DEFAULT_FOOTER]'] }),
      ),
    ),
    header: v.optional(
      v.pipe(
        v.string(),
        v.description('Header of the email campaign'),
        v.metadata({ examples: ['[DEFAULT_HEADER]'] }),
      ),
    ),
    htmlContent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
        ),
        v.metadata({
          examples: [
            '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
          ],
        }),
      ),
    ),
    htmlUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
        ),
        v.metadata({ examples: ['https://html.domain.com'] }),
      ),
    ),
    increaseRate: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(100n),
        ),
        v.description(
          '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        ),
        v.metadata({ examples: [70] }),
      ),
    ),
    initialQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        ),
        v.metadata({ examples: [3000] }),
      ),
    ),
    inlineImageActivation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    ipWarmupEnable: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    mirrorActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Use true to enable the mirror link'),
        v.metadata({ examples: [true] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the campaign'),
      v.metadata({ examples: ['Newsletter - May 2017'] }),
    ),
    params: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
        ),
        v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
      ),
    ),
    previewText: v.optional(
      v.pipe(
        v.string(),
        v.description('Preview text or preheader of the email campaign'),
        v.metadata({ examples: ['Thanks for your order!'] }),
      ),
    ),
    recipients: v.optional(
      v.pipe(
        v.partial(
          v.object({
            exclusionListIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [8] }),
                ),
              ),
              v.description('List ids to exclude from the campaign'),
            ),
            exclusionSegmentIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [13] }),
                ),
              ),
              v.description('Segment ids which have to be excluded from a campaign.\n'),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [32] }),
                ),
              ),
              v.description(
                '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              ),
            ),
            segmentIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [23] }),
                ),
              ),
              v.description(
                '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              ),
            ),
          }),
        ),
        v.description('Segment ids and List ids to include/exclude from campaign'),
      ),
    ),
    replyTo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email on which the campaign recipients will be able to reply to'),
        v.metadata({ examples: ['support@myshop.com'] }),
      ),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
        ),
        v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
      ),
    ),
    sendAtBestTime: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Set this to true if you want to send your campaign at best time.'),
      v.metadata({ examples: [true] }),
    ),
    sender: v.pipe(
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
            ),
            v.metadata({ examples: ['newsletter@myshop.com'] }),
          ),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
            ),
            v.metadata({ examples: [3] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Sender Name'),
            v.metadata({ examples: ['Mary from MyShop'] }),
          ),
        }),
      ),
      v.description(
        'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
      ),
    ),
    splitRule: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(50n),
        ),
        v.description(
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
        ),
        v.metadata({ examples: ['Discover the New Collection !'] }),
      ),
    ),
    subjectA: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        v.metadata({ examples: ['Discover the New Collection!'] }),
      ),
    ),
    subjectB: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        v.metadata({ examples: ['Want to discover the New Collection?'] }),
      ),
    ),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Tag of the campaign'),
        v.metadata({ examples: ['Newsletter'] }),
      ),
    ),
    templateId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
        ),
      ),
    ),
    toField: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
        v.metadata({ examples: ['{FNAME} {LNAME}'] }),
      ),
    ),
    unsubscriptionPageId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
        ),
        v.metadata({ examples: ['62cbb7fabbe85021021aac52'] }),
      ),
    ),
    updateFormId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
        ),
        v.metadata({ examples: ['6313436b9ad40e23b371d095'] }),
      ),
    ),
    utmCampaign: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
        ),
        v.metadata({ examples: ['NL_05_2017'] }),
      ),
    ),
    utmContent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        v.metadata({ examples: ['hero_button'] }),
      ),
    ),
    utmId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
        ),
        v.metadata({ examples: ['promo_042'] }),
      ),
    ),
    utmMedium: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    utmSource: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
        ),
        v.metadata({ examples: ['brevo'] }),
      ),
    ),
    utmTerm: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        v.metadata({ examples: ['summer_sale'] }),
      ),
    ),
    winnerCriteria: v.optional(
      v.pipe(
        v.picklist(['open', 'click']),
        v.description(
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        ),
        v.metadata({ examples: ['open'] }),
      ),
    ),
    winnerDelay: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(168n),
        ),
        v.description(
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const postEmailCampaignsImagesHandler = defineHandler({
  json: v.object({
    imageUrl: v.pipe(
      v.string(),
      v.description(
        'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
      ),
      v.metadata({ examples: ['https://somedomain.com/image1.jpg'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
        ),
        v.metadata({ examples: ['product-banner.png'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('URL of the image uploaded'),
        v.metadata({
          examples: [
            'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
          ],
        }),
      ),
    }),
  ),
})

export const getEmailCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      statistics: v.picklist([
        'globalStats',
        'linksStats',
        'statsByDomain',
        'statsByDevice',
        'statsByBrowser',
      ]),
      excludeHtmlContent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    }),
  ),
  response: v.intersect([
    GetExtendedCampaignOverviewSchema,
    v.object({
      recipients: GetCampaignRecipientsSchema,
      statistics: GetExtendedCampaignStatsSchema,
    }),
  ]),
})

export const putEmailCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    abTesting: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    attachmentUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
        ),
        v.metadata({ examples: ['https://attachment.domain.com'] }),
      ),
    ),
    emailExpirationDate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            duration: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(3600n),
              ),
              v.description(
                'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
              ),
              v.metadata({ examples: [30] }),
            ),
            unit: v.pipe(
              v.picklist(['days', 'weeks', 'months']),
              v.description('unit of the duration'),
              v.metadata({ examples: ['weeks'] }),
            ),
          }),
        ),
        v.description(
          'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
        ),
      ),
    ),
    footer: v.optional(
      v.pipe(
        v.string(),
        v.description('Footer of the email campaign'),
        v.metadata({ examples: ['[DEFAULT_FOOTER]'] }),
      ),
    ),
    header: v.optional(
      v.pipe(
        v.string(),
        v.description('Header of the email campaign'),
        v.metadata({ examples: ['[DEFAULT_HEADER]'] }),
      ),
    ),
    htmlContent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
        ),
        v.metadata({
          examples: [
            '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
          ],
        }),
      ),
    ),
    htmlUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
        ),
        v.metadata({ examples: ['https://html.domain.com'] }),
      ),
    ),
    increaseRate: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(100n),
        ),
        v.description(
          'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        ),
        v.metadata({ examples: [70] }),
      ),
    ),
    initialQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        ),
        v.metadata({ examples: [3000] }),
      ),
    ),
    inlineImageActivation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    ipWarmupEnable: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    mirrorActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the campaign'),
        v.metadata({ examples: ['Newsletter - May 2017'] }),
      ),
    ),
    params: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
        ),
        v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
      ),
    ),
    previewText: v.optional(
      v.pipe(
        v.string(),
        v.description('Preview text or preheader of the email campaign'),
        v.metadata({ examples: ['Thanks for your order!'] }),
      ),
    ),
    recipients: v.optional(
      v.pipe(
        v.partial(
          v.object({
            exclusionListIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [8] }),
                ),
              ),
              v.description('List ids which have to be excluded from a campaign'),
            ),
            exclusionSegmentIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [13] }),
                ),
              ),
              v.description('Segment ids which have to be excluded from a campaign.\n'),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [32] }),
                ),
              ),
              v.description(
                'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
              ),
            ),
            segmentIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [23] }),
                ),
              ),
              v.description(
                '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
              ),
            ),
          }),
        ),
        v.description('Segment ids and List ids to include/exclude from campaign'),
      ),
    ),
    recurring: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
      ),
      v.metadata({ examples: [false] }),
    ),
    replyTo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email on which campaign recipients will be able to reply to'),
        v.metadata({ examples: ['support@myshop.com'] }),
      ),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
        ),
        v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
      ),
    ),
    sendAtBestTime: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    sender: v.optional(
      v.pipe(
        v.partial(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Sender email from which the campaign emails are sent'),
              v.metadata({ examples: ['newsletter@myshop.com'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
              ),
              v.metadata({ examples: [3] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Sender Name from which the campaign emails are sent'),
              v.metadata({ examples: ['Mary from MyShop'] }),
            ),
          }),
        ),
        v.description(
          'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        ),
      ),
    ),
    splitRule: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(50n),
        ),
        v.description(
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('Subject of the campaign'),
        v.metadata({ examples: ['Discover the New Collection !'] }),
      ),
    ),
    subjectA: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        v.metadata({ examples: ['Discover the New Collection!'] }),
      ),
    ),
    subjectB: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        ),
        v.metadata({ examples: ['Want to discover the New Collection?'] }),
      ),
    ),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Tag of the campaign'),
        v.metadata({ examples: ['Newsletter'] }),
      ),
    ),
    toField: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
        v.metadata({ examples: ['{FNAME} {LNAME}'] }),
      ),
    ),
    unsubscriptionPageId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
        ),
        v.metadata({ examples: ['62cbb7fabbe85021021aac52'] }),
      ),
    ),
    updateFormId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
        ),
        v.metadata({ examples: ['6313436b9ad40e23b371d095'] }),
      ),
    ),
    utmCampaign: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
        ),
        v.metadata({ examples: ['NL_05_2017'] }),
      ),
    ),
    utmContent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        v.metadata({ examples: ['hero_button'] }),
      ),
    ),
    utmId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
        ),
        v.metadata({ examples: ['promo_042'] }),
      ),
    ),
    utmMedium: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
    utmSource: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
        ),
        v.metadata({ examples: ['brevo'] }),
      ),
    ),
    utmTerm: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        ),
        v.metadata({ examples: ['summer_sale'] }),
      ),
    ),
    winnerCriteria: v.optional(
      v.pipe(
        v.picklist(['open', 'click']),
        v.description(
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        ),
        v.metadata({ examples: ['open'] }),
      ),
    ),
    winnerDelay: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(168n),
        ),
        v.description(
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
  }),
})

export const deleteEmailCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getEmailCampaignsCampaignIdAbTestCampaignResultHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      clickRate: v.pipe(
        v.string(),
        v.description('Click rate for current winning version'),
        v.metadata({ examples: ['70%'] }),
      ),
      clickedLinks: v.object({
        'Version A': AbTestVersionClicksSchema,
        'Version B': AbTestVersionClicksSchema,
      }),
      openRate: v.pipe(
        v.string(),
        v.description('Open rate for current winning version'),
        v.metadata({ examples: ['70%'] }),
      ),
      statistics: v.object({
        clicks: AbTestVersionStatsSchema,
        complaints: AbTestVersionStatsSchema,
        hardBounces: AbTestVersionStatsSchema,
        openers: AbTestVersionStatsSchema,
        softBounces: AbTestVersionStatsSchema,
        unsubscribed: AbTestVersionStatsSchema,
      }),
      winningCriteria: v.pipe(
        v.picklist(['Open', 'Click']),
        v.description('Criteria chosen for winning version (Open/Click)'),
        v.metadata({ examples: ['Open'] }),
      ),
      winningSubjectLine: v.pipe(
        v.string(),
        v.description('Subject Line of current winning version'),
        v.metadata({ examples: ['Subject Line A'] }),
      ),
      winningVersion: v.pipe(
        v.picklist(['notAvailable', 'pending', 'tie', 'A', 'B']),
        v.description(
          'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
        ),
        v.metadata({ examples: ['A'] }),
      ),
      winningVersionRate: v.pipe(
        v.string(),
        v.description('Open/Click rate for the winner version'),
        v.metadata({ examples: ['70%'] }),
      ),
    }),
  ),
})

export const postEmailCampaignsCampaignIdExportRecipientsHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    notifyURL: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
      ),
    ),
    recipientsType: v.pipe(
      v.picklist([
        'all',
        'nonClickers',
        'nonOpeners',
        'clickers',
        'openers',
        'softBounces',
        'hardBounces',
        'unsubscribed',
      ]),
      v.description('Type of recipients to export for a campaign'),
      v.metadata({ examples: ['openers'] }),
    ),
  }),
  response: v.object({
    processId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the process created'),
      v.metadata({ examples: [78] }),
    ),
  }),
})

export const postEmailCampaignsCampaignIdSendNowHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postEmailCampaignsCampaignIdSendReportHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SendReportSchema,
})

export const postEmailCampaignsCampaignIdSendTestHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SendTestEmailSchema,
})

export const getEmailCampaignsCampaignIdSharedUrlHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    sharedUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
      ),
      v.metadata({
        examples: [
          'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
        ],
      }),
    ),
  }),
})

export const putEmailCampaignsCampaignIdStatusHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdateCampaignStatusSchema,
})

export const getSmsCampaignsHandler = defineHandler({
  query: v.object({
    status: v.optional(
      v.picklist(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess']),
    ),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '500',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      campaigns: v.array(
        v.intersect([
          GetSmsCampaignOverviewSchema,
          v.object({
            recipients: GetCampaignRecipientsSchema,
            statistics: GetSmsCampaignStatsSchema,
          }),
        ]),
      ),
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of SMS campaigns retrieved'),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
})

export const postSmsCampaignsHandler = defineHandler({
  json: v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
      ),
      v.metadata({
        examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
      }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the campaign'),
      v.metadata({ examples: ['Spring Promo Code'] }),
    ),
    organisationPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        v.metadata({ examples: ['MyCompany'] }),
      ),
    ),
    recipients: v.optional(
      v.object({
        exclusionListIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('List Id to exclude from the campaign'),
                v.metadata({ examples: [15] }),
              ),
            ),
            v.description('List ids which have to be excluded from a campaign'),
          ),
        ),
        listIds: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('List Id to send the campaign to'),
              v.metadata({ examples: [54] }),
            ),
          ),
          v.description(
            'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          ),
        ),
      }),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        v.metadata({ examples: ['2017-05-05T12:30:00+02:00'] }),
      ),
    ),
    sender: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description(
        'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
      ),
      v.metadata({ examples: ['MyShop'] }),
    ),
    unicodeEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    unsubscribeInstruction: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
        v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getSmsCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.intersect([
    GetSmsCampaignOverviewSchema,
    v.object({
      recipients: v.pipe(
        v.partial(
          v.object({
            exclusionLists: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the exclusion list'),
                    v.metadata({ examples: [13] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the exclusion list'),
                    v.metadata({ examples: ['Exclusion List'] }),
                  ),
                }),
              ),
            ),
            lists: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID of the list'),
                    v.metadata({ examples: [21] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the list'),
                    v.metadata({ examples: ['Main List'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.description(
          'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
        ),
      ),
      statistics: GetSmsCampaignStatsSchema,
      tags: v.optional(
        v.pipe(
          v.array(
            v.pipe(v.string(), v.description('Tag name'), v.metadata({ examples: ['promo'] })),
          ),
          v.description(
            'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
          ),
        ),
      ),
    }),
  ]),
})

export const putSmsCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    content: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
        ),
        v.metadata({
          examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
        }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the campaign'),
        v.metadata({ examples: ['Spring Promo Code'] }),
      ),
    ),
    organisationPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        v.metadata({ examples: ['MyCompany'] }),
      ),
    ),
    recipients: v.optional(
      v.object({
        exclusionListIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('List Id to exclude from the campaign'),
                v.metadata({ examples: [15] }),
              ),
            ),
            v.description('List ids which have to be excluded from a campaign'),
          ),
        ),
        listIds: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('List Id to send the campaign to'),
              v.metadata({ examples: [54] }),
            ),
          ),
          v.description(
            'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          ),
        ),
      }),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        v.metadata({ examples: ['2017-05-05T12:30:00+02:00'] }),
      ),
    ),
    sender: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15)),
        v.description(
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        ),
        v.metadata({ examples: ['MyShop'] }),
      ),
    ),
    unicodeEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    unsubscribeInstruction: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
        v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
      ),
    ),
  }),
})

export const deleteSmsCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postSmsCampaignsCampaignIdExportRecipientsHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    notifyURL: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
      ),
    ),
    recipientsType: v.pipe(
      v.picklist(['all', 'delivered', 'answered', 'softBounces', 'hardBounces', 'unsubscribed']),
      v.description('Filter the recipients based on how they interacted with the campaign'),
      v.metadata({ examples: ['answered'] }),
    ),
  }),
  response: v.object({
    processId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Id of the process created'),
      v.metadata({ examples: [78] }),
    ),
  }),
})

export const postSmsCampaignsCampaignIdSendNowHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postSmsCampaignsCampaignIdSendReportHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SendReportSchema,
})

export const postSmsCampaignsCampaignIdSendTestHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.partial(
    v.object({
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
        ),
        v.metadata({ examples: ['33689965433'] }),
      ),
    }),
  ),
})

export const putSmsCampaignsCampaignIdStatusHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdateCampaignStatusSchema,
})

export const getWhatsappCampaignsHandler = defineHandler({
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      campaigns: v.array(
        v.object({
          campaignName: v.pipe(
            v.string(),
            v.description('Name of the WhatsApp Campaign'),
            v.metadata({ examples: ['Test Campaign'] }),
          ),
          campaignStatus: v.pipe(
            v.picklist([
              'draft',
              'scheduled',
              'pending',
              'approved',
              'running',
              'suspended',
              'rejected',
              'sent',
            ]),
            v.description('Status of the Whatsapp Campaign'),
            v.metadata({ examples: ['draft'] }),
          ),
          createdAt: v.pipe(
            v.string(),
            v.description(
              'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
          ),
          errorReason: v.optional(
            v.pipe(
              v.string(),
              v.description('Error Reason associated with the WhatsApp campaign sending'),
            ),
          ),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the WhatsApp Campaign'),
            v.metadata({ examples: [1672035851100690] }),
          ),
          invalidatedContacts: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Count of invalidated contacts'),
              v.metadata({ examples: [0] }),
            ),
          ),
          modifiedAt: v.pipe(
            v.string(),
            v.description(
              'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
          ),
          readPercentage: v.optional(
            v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Read percentage of the the whatsapp campaign created'),
              v.metadata({ examples: [28.57] }),
            ),
          ),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
            ),
            v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
          ),
          stats: v.optional(WhatsappCampStatsSchema),
          templateId: v.pipe(
            v.string(),
            v.description('Id of the WhatsApp template'),
            v.metadata({ examples: [637660278078655] }),
          ),
        }),
      ),
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of WhatsApp campaigns retrieved'),
        v.metadata({ examples: [40] }),
      ),
    }),
  ),
})

export const postWhatsappCampaignsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the WhatsApp campaign creation'),
      v.metadata({ examples: ['Test Campaign'] }),
    ),
    recipients: v.pipe(
      v.partial(
        v.object({
          excludedListIds: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [8] }),
              ),
            ),
            v.description('List ids to exclude from the campaign'),
          ),
          listIds: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [32] }),
              ),
            ),
            v.description(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          ),
          segments: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [23] }),
              ),
            ),
            v.description(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
          ),
        }),
      ),
      v.description('Segment ids and List ids to include/exclude from campaign'),
    ),
    scheduledAt: v.pipe(
      v.string(),
      v.description(
        'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
      ),
      v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
    ),
    templateId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the WhatsApp template in **approved** state'),
      v.metadata({ examples: [19] }),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getWhatsappCampaignsConfigHandler = defineHandler({
  response: v.partial(
    v.object({
      businessStatus: v.pipe(
        v.string(),
        v.description('Verification status information of the Business account'),
        v.metadata({ examples: ['verified'] }),
      ),
      phoneNumberNameStatus: v.pipe(
        v.picklist(['APPROVED', 'PENDING', 'REJECTED']),
        v.description('Status of the name associated with WhatsApp Phone number'),
        v.metadata({ examples: ['APPROVED'] }),
      ),
      phoneNumberQuality: v.pipe(
        v.picklist(['GREEN', 'YELLOW', 'RED']),
        v.description(
          'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
        ),
        v.metadata({ examples: ['GREEN'] }),
      ),
      sendingLimit: v.pipe(
        v.string(),
        v.description('Sending limit of the WhatsApp account'),
        v.metadata({ examples: ['TIER_1K'] }),
      ),
      whatsappBusinessAccountId: v.pipe(
        v.string(),
        v.description('Id of the WhatsApp business account'),
        v.metadata({ examples: [105569359072383] }),
      ),
      whatsappBusinessAccountStatus: v.pipe(
        v.picklist(['APPROVED', 'PENDING', 'REJECTED']),
        v.description('Status information related to WhatsApp Api account'),
        v.metadata({ examples: ['APPROVED'] }),
      ),
    }),
  ),
})

export const postWhatsappCampaignsTemplateHandler = defineHandler({
  json: v.object({
    bodyText: v.pipe(
      v.string(),
      v.description('Body of the template. **Maximum allowed characters are 1024**'),
      v.metadata({ examples: ['making it look like readable English'] }),
    ),
    category: v.pipe(
      v.picklist(['MARKETING', 'UTILITY']),
      v.description('Category of the template'),
      v.metadata({ examples: ['MARKETING'] }),
    ),
    headerText: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
        ),
        v.metadata({ examples: ['Test WhatsApp campaign'] }),
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description('Language of the template. For Example :\n**en** for English\n'),
      v.metadata({ examples: ['en'] }),
    ),
    mediaUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
        ),
        v.metadata({ examples: ['https://attachment.domain.com'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the template'),
      v.metadata({ examples: ['Test template'] }),
    ),
    source: v.optional(
      v.pipe(v.picklist(['Automation', 'Conversations']), v.description('source of the template')),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getWhatsappCampaignsTemplateListHandler = defineHandler({
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    source: v.optional(v.picklist(['Automation', 'Conversations'])),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of whatsApp templates retrieved'),
        v.metadata({ examples: [24] }),
      ),
      templates: v.array(
        v.object({
          category: v.pipe(
            v.string(),
            v.description('category of the template'),
            v.metadata({ examples: ['MARKETING'] }),
          ),
          createdAt: v.pipe(
            v.string(),
            v.description(
              'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
          ),
          errorReason: v.optional(
            v.pipe(
              v.string(),
              v.description('Error reason in the template creation'),
              v.metadata({ examples: ['NONE'] }),
            ),
          ),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the whatsApp template'),
            v.metadata({ examples: [235] }),
          ),
          language: v.pipe(
            v.string(),
            v.description('Language in which template exists'),
            v.metadata({ examples: ['en'] }),
          ),
          modifiedAt: v.pipe(
            v.string(),
            v.description(
              'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            ),
            v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the whatsApp template'),
            v.metadata({ examples: ['Test template'] }),
          ),
          status: v.pipe(
            v.string(),
            v.description('Status of the whatsApp template'),
            v.metadata({ examples: ['approved'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Type of the whatsApp template'),
            v.metadata({ examples: ['whatsapp'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postWhatsappCampaignsTemplateApprovalTemplateIdHandler = defineHandler({
  param: v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    campaignName: v.pipe(
      v.string(),
      v.description('Name of the WhatsApp Campaign'),
      v.metadata({ examples: ['Test Campaign'] }),
    ),
    campaignStatus: v.pipe(
      v.picklist([
        'draft',
        'scheduled',
        'pending',
        'approved',
        'running',
        'suspended',
        'rejected',
        'sent',
      ]),
      v.description('Status of the WhatsApp Campaign'),
      v.metadata({ examples: ['draft'] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
      v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the WhatsApp Campaign'),
      v.metadata({ examples: [1672035851100690] }),
    ),
    modifiedAt: v.pipe(
      v.string(),
      v.description(
        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      ),
      v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
        ),
        v.metadata({ examples: ['2017-06-01T12:30:00Z'] }),
      ),
    ),
    recipients: v.pipe(
      v.partial(
        v.object({
          excludedLists: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [45] }),
              ),
            ),
            v.description('List of excluded list IDs'),
          ),
          includedLists: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [22] }),
              ),
            ),
            v.description('List of included list IDs'),
          ),
          segments: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [23] }),
              ),
            ),
            v.description('List of segment IDs'),
          ),
          type: v.pipe(
            v.string(),
            v.description('Type of recipients (list or segment)'),
            v.metadata({ examples: ['list'] }),
          ),
        }),
      ),
      v.description('Recipients of the WhatsApp Campaign'),
    ),
    senderNumber: v.pipe(
      v.string(),
      v.description('Sender of the WhatsApp Campaign'),
      v.metadata({ examples: [9368207029] }),
    ),
    stats: v.optional(WhatsappCampStatsSchema),
    template: v.partial(
      v.object({
        body_variables: v.pipe(
          v.array(VariablesItemsSchema),
          v.description('array of variables item variables'),
        ),
        button_type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLIES'] })),
        category: v.pipe(
          v.string(),
          v.description('description of the template'),
          v.metadata({ examples: ['Marketing'] }),
        ),
        components: v.pipe(
          v.array(
            v.partial(
              v.object({
                text: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Life is a long lesson in humility'] }),
                ),
                type: v.pipe(v.string(), v.metadata({ examples: ['BODY'] })),
              }),
            ),
          ),
          v.description('array of component item objects'),
        ),
        contains_button: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        display_header: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        header_type: v.pipe(
          v.string(),
          v.description('type of header'),
          v.metadata({ examples: ['text'] }),
        ),
        header_variables: v.pipe(
          v.array(VariablesItemsSchema),
          v.description('array of variables item object'),
        ),
        hide_footer: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        language: v.pipe(
          v.string(),
          v.description('language of the template'),
          v.metadata({ examples: ['en_GB'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('name of the template'),
          v.metadata({ examples: ['wta107'] }),
        ),
      }),
    ),
  }),
})

export const putWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    campaignName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the campaign'),
        v.metadata({ examples: ['Test WhatsApp'] }),
      ),
    ),
    campaignStatus: v.pipe(
      v.optional(v.picklist(['scheduled', 'suspended']), 'scheduled'),
      v.description('Status of the campaign'),
      v.metadata({ examples: ['scheduled'] }),
    ),
    recipients: v.optional(
      v.pipe(
        v.partial(
          v.object({
            excludedListIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [8] }),
                ),
              ),
              v.description('List ids to exclude from the campaign'),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [32] }),
                ),
              ),
              v.description(
                '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              ),
            ),
            segments: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.metadata({ examples: [23] }),
                ),
              ),
              v.description(
                '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              ),
            ),
          }),
        ),
        v.description('Segment ids and List ids to include/exclude from campaign'),
      ),
    ),
    rescheduleFor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
        ),
        v.metadata({ examples: ['2017-06-01T12:30:00+02:00'] }),
      ),
    ),
  }),
})

export const deleteWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaignId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getCompaniesHandler = defineHandler({
  query: v.partial(
    v.object({
      'filters[attributes.name]': v.string(),
      linkedContactsIds: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      linkedDealsIds: v.string(),
      modifiedSince: v.string(),
      createdSince: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sort: v.picklist(['asc', 'desc']),
      sortBy: v.string(),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({ items: v.pipe(v.array(CompanySchema), v.description('List of companies')) }),
    ),
    v.description('List of companies'),
  ),
})

export const postCompaniesHandler = defineHandler({
  json: v.object({
    attributes: v.optional(
      v.pipe(
        v.object({}),
        v.description('Attributes for company creation'),
        v.metadata({
          examples: [
            {
              domain: 'https://example.com',
              industry: 'Fabric',
              owner: '60e68d60582a3b006f524197',
            },
          ],
        }),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Country code if phone_number is passed in attributes.'),
        v.metadata({ examples: [91] }),
      ),
    ),
    linkedContactsIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contact ids to be linked with company'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    ),
    linkedDealsIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Deal ids to be linked with company'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of company'),
      v.metadata({ examples: ['company'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique company id'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
      ),
    }),
    v.description('Created company id'),
  ),
})

export const postCompaniesImportHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.file(),
        v.description(
          'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      mapping: v.pipe(
        v.object({}),
        v.description(
          'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      processId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the import process'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
})

export const patchCompaniesLinkUnlinkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      linkContactIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contact ids for contacts to be linked with company'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      linkDealsIds: v.pipe(
        v.array(v.string()),
        v.description('Deal ids for deals to be linked with company'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
      unlinkContactIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contact ids for contacts to be unlinked from company'),
        v.metadata({ examples: [[4, 5, 6]] }),
      ),
      unlinkDealsIds: v.pipe(
        v.array(v.string()),
        v.description('Deal ids for deals to be unlinked from company'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
          ],
        }),
      ),
    }),
  ),
})

export const getCompaniesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CompanySchema,
})

export const deleteCompaniesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchCompaniesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      attributes: v.pipe(
        v.object({}),
        v.description('Attributes for company update'),
        v.metadata({
          examples: [
            {
              category: 'label_2',
              date: '2022-05-04T00:00:00+05:30',
              domain: 'xyz',
              industry: 'flipkart',
              number_of_contacts: 1,
              number_of_employees: 100,
              owner: '5b1a17d914b73d35a76ca0c7',
              phone_number: '81718441912',
              revenue: 10000.34222,
            },
          ],
        }),
      ),
      countryCode: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Country code if phone_number is passed in attributes.'),
        v.metadata({ examples: [91] }),
      ),
      linkedContactsIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      linkedDealsIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
        ),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of company'),
        v.metadata({ examples: ['company'] }),
      ),
    }),
  ),
  response: CompanySchema,
})

export const postCrmAttributesHandler = defineHandler({
  json: v.object({
    attributeType: v.pipe(
      v.picklist(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice']),
      v.description('The type of attribute (must be one of the defined enums)'),
      v.metadata({ examples: ['single-select'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the attribute'),
        v.metadata({ examples: ['This is a sample attribute description.'] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('The label for the attribute (max 50 characters, cannot be empty)'),
      v.metadata({ examples: ['Attribute Label'] }),
    ),
    objectType: v.pipe(
      v.picklist(['companies', 'deals']),
      v.description(
        'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
      ),
      v.metadata({ examples: ['companies'] }),
    ),
    optionsLabels: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Options for multi-choice or single-select attributes'),
        v.metadata({ examples: [['Option 1', 'Option 2', 'Option 3']] }),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique ID of the created attribute'),
      v.metadata({ examples: ['61a5cd07ca1347c82306ad07'] }),
    ),
  }),
})

export const deleteCrmAttributesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchCrmAttributesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.strictObject({
      label: v.pipe(
        v.string(),
        v.description('Attribute display label'),
        v.metadata({ examples: ['New label'] }),
      ),
      optionsLabels: v.pipe(
        v.array(
          v.strictObject({
            key: v.pipe(
              v.string(),
              v.description('Internal option identifier'),
              v.metadata({ examples: ['value_1'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('Display label for the option'),
              v.metadata({ examples: ['Updated value'] }),
            ),
          }),
        ),
        v.description('Updated labels for selectable options'),
      ),
      objectType: v.pipe(
        v.picklist(['companies', 'deals']),
        v.description(
          'The type of object the attribute belongs to, it cannot be updated after creation',
        ),
        v.metadata({ examples: ['companies'] }),
      ),
    }),
  ),
})

export const getCrmAttributesCompaniesHandler = defineHandler({
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            internalName: v.pipe(
              v.string(),
              v.description('Internal name of the attribute'),
              v.metadata({ examples: ['name'] }),
            ),
            attributeTypeName: v.pipe(
              v.string(),
              v.description('Type of the attribute'),
              v.metadata({ examples: ['text'] }),
            ),
            label: v.pipe(
              v.string(),
              v.description('Display label of the attribute'),
              v.metadata({ examples: ['Company Name'] }),
            ),
            attributeOptions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['custom key'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: ['custom label'] })),
                  }),
                ),
              ),
              v.description('Options for single-select or multi-choice attributes'),
            ),
            isRequired: v.pipe(
              v.boolean(),
              v.description('Whether this attribute is required'),
              v.metadata({ examples: [true] }),
            ),
            isValueReadonly: v.pipe(
              v.boolean(),
              v.description('Whether this attribute value is read-only'),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('Company attribute details'),
      ),
    ),
    v.description('List of company attributes'),
  ),
})

export const getCrmAttributesDealsHandler = defineHandler({
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            internalName: v.pipe(
              v.string(),
              v.description('Internal name of the attribute'),
              v.metadata({ examples: ['deal_name'] }),
            ),
            attributeTypeName: v.pipe(
              v.string(),
              v.description('Type of the attribute'),
              v.metadata({ examples: ['text'] }),
            ),
            label: v.pipe(
              v.string(),
              v.description('Display label of the attribute'),
              v.metadata({ examples: ['Deal Name'] }),
            ),
            attributeOptions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['custom key'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: ['custom label'] })),
                  }),
                ),
              ),
              v.description('Options for single-select or multi-choice attributes'),
            ),
            isRequired: v.pipe(
              v.boolean(),
              v.description('Whether this attribute is required'),
              v.metadata({ examples: [true] }),
            ),
            isValueReadonly: v.pipe(
              v.boolean(),
              v.description('Whether this attribute value is read-only'),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('Deal attribute details'),
      ),
    ),
    v.description('List of deal attributes'),
  ),
})

export const getCrmDealsHandler = defineHandler({
  query: v.object({
    'filters[attributes.deal_name]': v.optional(v.string()),
    'filters[attributes.deal_owner]': v.optional(v.string()),
    'filters[attributes.deal_stage]': v.optional(v.string()),
    'filters[attributes.pipeline]': v.optional(v.string()),
    'filters[linkedCompaniesIds]': v.optional(v.string()),
    'filters[linkedContactsIds]': v.optional(v.string()),
    modifiedSince: v.optional(v.string()),
    createdSince: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '50',
    ),
    sort: v.optional(v.picklist(['asc', 'desc'])),
    sortBy: v.optional(v.string()),
  }),
  response: v.pipe(
    v.partial(v.object({ items: v.pipe(v.array(DealSchema), v.description('List of deals')) })),
    v.description('List of Deals'),
  ),
})

export const postCrmDealsHandler = defineHandler({
  json: v.object({
    attributes: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        ),
        v.metadata({ examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }] }),
      ),
    ),
    linkedCompaniesIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Company ids to be linked with deal'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    ),
    linkedContactsIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contact ids to be linked with deal'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of deal'),
      v.metadata({ examples: ['Deal: Connect with company'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique deal id'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
      ),
    }),
    v.description('Created deal id'),
  ),
})

export const postCrmDealsImportHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.file(),
        v.description(
          'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      mapping: v.pipe(
        v.object({}),
        v.description(
          'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      processId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the import process'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
})

export const patchCrmDealsLinkUnlinkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      linkCompanyIds: v.pipe(
        v.array(v.string()),
        v.description('Company ids to be linked with deal'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
      linkContactIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contact ids for contacts to be linked with deal'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      unlinkCompanyIds: v.pipe(
        v.array(v.string()),
        v.description('Company ids to be unlinked from deal'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
          ],
        }),
      ),
      unlinkContactIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contact ids for contacts to be unlinked from deal'),
        v.metadata({ examples: [[4, 5, 6]] }),
      ),
    }),
  ),
})

export const getCrmDealsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DealSchema,
})

export const deleteCrmDealsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchCrmDealsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      attributes: v.pipe(
        v.object({}),
        v.description(
          'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        ),
        v.metadata({ examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }] }),
      ),
      linkedCompaniesIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
        ),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
      linkedContactsIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of deal'),
        v.metadata({ examples: ['Deal: Connect with client'] }),
      ),
    }),
  ),
})

export const getCrmFilesHandler = defineHandler({
  query: v.object({
    entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
    entityIds: v.optional(v.string()),
    dateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    dateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '50',
    ),
    sort: v.optional(v.picklist(['asc', 'desc'])),
  }),
  response: v.pipe(v.array(FileDataSchema), v.description('List of files')),
})

export const postCrmFilesHandler = defineHandler({
  form: v.object({
    companyId: v.optional(v.string()),
    contactId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    dealId: v.optional(v.string()),
    file: v.pipe(v.file(), v.description('File data to create a file.')),
  }),
  response: FileDataSchema,
})

export const getCrmFilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        fileUrl: v.pipe(
          v.string(),
          v.description('A unique link to download the requested file.'),
          v.metadata({
            examples: ['https://storage.googleapis.com/brevo-app-crm.......-sample.pdf'],
          }),
        ),
      }),
    ),
    v.description('Downloadable file link'),
  ),
})

export const deleteCrmFilesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getCrmFilesIdDataHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: FileDataSchema,
})

export const getCrmNotesHandler = defineHandler({
  query: v.object({
    entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
    entityIds: v.optional(v.string()),
    dateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    dateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '50',
    ),
    sort: v.optional(v.picklist(['asc', 'desc'])),
  }),
  response: v.pipe(v.array(NoteSchema), v.description('List of notes')),
})

export const postCrmNotesHandler = defineHandler({
  json: NoteDataSchema,
  response: v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Unique note Id'),
          v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
        ),
      }),
    ),
    v.description('Created Note ID'),
  ),
})

export const getCrmNotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NoteSchema,
})

export const deleteCrmNotesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchCrmNotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: NoteDataSchema,
})

export const getCrmPipelineDetailsHandler = defineHandler({ response: PipelineSchema })

export const getCrmPipelineDetailsAllHandler = defineHandler({ response: PipelinesSchema })

export const getCrmPipelineDetailsPipelineIDHandler = defineHandler({
  param: v.object({ pipelineID: v.string() }),
  response: PipelinesSchema,
})

export const getCrmTasksHandler = defineHandler({
  query: v.object({
    'filter[type]': v.optional(v.string()),
    'filter[status]': v.optional(v.picklist(['done', 'undone'])),
    'filter[date]': v.optional(v.picklist(['overdue', 'today', 'tomorrow', 'week', 'range'])),
    'filter[assignTo]': v.optional(v.string()),
    'filter[contacts]': v.optional(v.string()),
    'filter[deals]': v.optional(v.string()),
    'filter[companies]': v.optional(v.string()),
    dateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    dateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '50',
    ),
    sort: v.optional(v.picklist(['asc', 'desc'])),
    sortBy: v.optional(v.string()),
  }),
  response: v.pipe(
    v.partial(v.object({ items: v.pipe(v.array(TaskSchema), v.description('List of tasks')) })),
    v.description('List of tasks'),
  ),
})

export const postCrmTasksHandler = defineHandler({
  json: v.object({
    assignToId: v.optional(
      v.pipe(
        v.string(),
        v.description('To assign a task to a user you can use either the account email or ID.'),
        v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
      ),
    ),
    companiesIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Companies ids for companies a task is linked to'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    ),
    contactsIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact ids for contacts linked to this task'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Task due date and time'),
      v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
    ),
    dealsIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Deal ids for deals a task is linked to'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
    ),
    done: v.optional(
      v.pipe(v.boolean(), v.description('Task marked as done'), v.metadata({ examples: [false] })),
    ),
    duration: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('Duration of task in milliseconds [1 minute = 60000 ms]'),
        v.metadata({ examples: [600000] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of task'),
      v.metadata({ examples: ['Task: Connect with client'] }),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description('Notes added to a task'),
        v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
      ),
    ),
    reminder: v.optional(TaskReminderSchema),
    taskTypeId: v.pipe(
      v.string(),
      v.description('Id for type of task e.g Call / Email / Meeting etc.'),
      v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique task id'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
      ),
    }),
    v.description('Task Details'),
  ),
})

export const getCrmTasksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TaskSchema,
})

export const deleteCrmTasksIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchCrmTasksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      assignToId: v.pipe(
        v.string(),
        v.description('To assign a task to a user you can use either the account email or ID.'),
        v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
      ),
      companiesIds: v.pipe(
        v.array(v.string()),
        v.description('Companies ids for companies a task is linked to'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
      contactsIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Contact ids for contacts linked to this task'),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Task date/time'),
        v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
      ),
      dealsIds: v.pipe(
        v.array(v.string()),
        v.description('Deal ids for deals a task is linked to'),
        v.metadata({
          examples: [
            ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
          ],
        }),
      ),
      done: v.pipe(
        v.boolean(),
        v.description('Task marked as done'),
        v.metadata({ examples: [false] }),
      ),
      duration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Duration of task in milliseconds [1 minute = 60000 ms]'),
        v.metadata({ examples: [600000] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of task'),
        v.metadata({ examples: ['Task: Connect with client'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Notes added to a task'),
        v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
      ),
      reminder: TaskReminderSchema,
      taskTypeId: v.pipe(
        v.string(),
        v.description('Id for type of task e.g Call / Email / Meeting etc.'),
        v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
      ),
    }),
  ),
})

export const getCrmTasktypesHandler = defineHandler({
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Id of task type'),
            v.metadata({ examples: ['61a88a2eb7a574180261234'] }),
          ),
          title: v.pipe(
            v.string(),
            v.description('Title of task type'),
            v.metadata({ examples: ['Email'] }),
          ),
        }),
      ),
    ),
    v.description('List of task types'),
  ),
})

export const postWhatsappSendMessageHandler = defineHandler({
  json: v.union([
    v.object({
      contactNumbers: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('WhatsApp Number with country code. Example, 85264318721'),
            v.metadata({ examples: [919876543210] }),
          ),
        ),
        v.description('List of phone numbers of the contacts'),
      ),
      params: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
          ),
          v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
        ),
      ),
      senderNumber: v.pipe(
        v.string(),
        v.description('WhatsApp Number with country code. Example, 85264318721'),
        v.metadata({ examples: [919876543210] }),
      ),
      templateId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the template to send'),
        v.metadata({ examples: [123] }),
      ),
    }),
    v.object({
      contactNumbers: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('WhatsApp Number with country code. Example, 85264318721'),
            v.metadata({ examples: [919876543210] }),
          ),
        ),
        v.description('List of phone numbers of the contacts'),
      ),
      senderNumber: v.pipe(
        v.string(),
        v.description('WhatsApp Number with country code. Example, 85264318721'),
        v.metadata({ examples: [919876543210] }),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
        ),
        v.metadata({ examples: ['Hi! There i am a message'] }),
      ),
    }),
  ]),
  response: v.object({
    messageId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      v.description('messageId of sent message'),
      v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
    ),
  }),
})

export const getWhatsappStatisticsEventsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(10000n),
      ),
      '2500',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    contactNumber: v.optional(v.string()),
    event: v.optional(
      v.picklist(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce']),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      events: v.array(
        v.object({
          body: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Text of the reply (will be there only in case of `reply` event with text)',
              ),
              v.metadata({ examples: ['Hi! I am a reply'] }),
            ),
          ),
          contactNumber: v.pipe(
            v.string(),
            v.description('WhatsApp Number with country code. Example, 85264318721'),
            v.metadata({ examples: [919876543210] }),
          ),
          date: v.pipe(
            v.string(),
            v.description('UTC date-time on which the event has been generated'),
            v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
          ),
          event: v.pipe(
            v.picklist([
              'sent',
              'delivered',
              'read',
              'error',
              'unsubscribe',
              'reply',
              'soft-bounce',
            ]),
            v.description('Event which occurred'),
            v.metadata({ examples: ['delivered'] }),
          ),
          mediaUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'Url of the media reply (will be there only in case of `reply` event with media)',
              ),
              v.metadata({ examples: ['https://example.com/media.png'] }),
            ),
          ),
          messageId: v.pipe(
            v.string(),
            v.description('Message ID which generated the event'),
            v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
          ),
          reason: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
              ),
              v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
            ),
          ),
          senderNumber: v.pipe(
            v.string(),
            v.description('WhatsApp Number with country code. Example, 85264318721'),
            v.metadata({ examples: [919876543210] }),
          ),
        }),
      ),
    }),
  ),
})

export const getSmtpBlockedContactsHandler = defineHandler({
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    senders: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      contacts: v.array(
        v.object({
          blockedAt: v.pipe(
            v.string(),
            v.description('Date when the contact was blocked or unsubscribed on'),
            v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address of the blocked or unsubscribed contact'),
            v.metadata({ examples: ['john.smith@example.com'] }),
          ),
          reason: v.pipe(
            v.partial(
              v.object({
                code: v.pipe(
                  v.picklist([
                    'unsubscribedViaMA',
                    'unsubscribedViaEmail',
                    'adminBlocked',
                    'unsubscribedViaApi',
                    'hardBounce',
                    'contactFlaggedAsSpam',
                  ]),
                  v.description(
                    'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                  ),
                  v.metadata({ examples: ['AdminBlocked'] }),
                ),
                message: v.pipe(
                  v.string(),
                  v.description(
                    'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                  ),
                  v.metadata({ examples: ['Admin blocked'] }),
                ),
              }),
            ),
            v.description('Reason for blocking / unsubscribing'),
            v.metadata({ examples: ['Admin blocked'] }),
          ),
          senderEmail: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Sender email address of the blocked or unsubscribed contact'),
            v.metadata({ examples: ['john.smith@example.com'] }),
          ),
        }),
      ),
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of blocked or unsubscribed contact'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const deleteSmtpBlockedContactsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
})

export const getSmtpBlockedDomainsHandler = defineHandler({
  response: v.object({
    domains: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('name of blocked domain'),
          v.metadata({ examples: ['contact.com'] }),
        ),
      ),
      v.description('List of all blocked domains'),
    ),
  }),
})

export const postSmtpBlockedDomainsHandler = defineHandler({
  json: v.object({
    domain: v.pipe(
      v.string(),
      v.description('name of the domain to be blocked'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
})

export const deleteSmtpBlockedDomainsDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
})

export const postSmtpDeleteHardbouncesHandler = defineHandler({
  json: v.partial(
    v.object({
      contactEmail: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Target a specific email address'),
        v.metadata({ examples: ['alex76@example.com'] }),
      ),
      endDate: v.pipe(
        v.string(),
        v.description(
          'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
        ),
        v.metadata({ examples: ['2017-01-31'] }),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
        ),
        v.metadata({ examples: ['2016-12-31'] }),
      ),
    }),
  ),
})

export const postSmtpEmailHandler = defineHandler({
  json: v.partial(
    v.object({
      attachment: v.pipe(
        v.array(
          v.partial(
            v.object({
              content: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
                ),
                v.description('Base64-encoded attachment data'),
                v.metadata({ examples: ['b3JkZXIucGRm'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Attachment filename. Required when `content` is provided.\n'),
                v.metadata({ examples: ['myAttachment.png'] }),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Absolute URL of the attachment. Local file paths are not supported.\n',
                ),
                v.metadata({ examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'] }),
              ),
            }),
          ),
        ),
        v.description(
          'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
        ),
      ),
      batchId: v.pipe(
        v.string(),
        v.description(
          'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
        ),
        v.metadata({ examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'] }),
      ),
      bcc: v.pipe(
        v.array(
          v.object({
            contactPixelTrackingConsent: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('BCC recipient email address'),
              v.metadata({ examples: ['helen9766@example.com'] }),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                ),
                v.metadata({ examples: ['Helen'] }),
              ),
            ),
            removeTrackingPixel: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        v.description(
          'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
        ),
      ),
      cc: v.pipe(
        v.array(
          v.object({
            contactPixelTrackingConsent: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('CC recipient email address'),
              v.metadata({ examples: ['ann6533@example.com'] }),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Display name of the CC recipient. Maximum length is 70 characters.\n',
                ),
                v.metadata({ examples: ['Ann'] }),
              ),
            ),
            removeTrackingPixel: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        v.description(
          'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
        ),
      ),
      headers: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
        ),
        v.metadata({
          examples: [
            {
              'X-Mailin-custom': 'some_custom_header',
              idempotencyKey: 'abc-123',
              'sender.ip': '1.2.3.4',
            },
          ],
        }),
      ),
      htmlContent: v.pipe(
        v.string(),
        v.description(
          'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
        ),
        v.metadata({
          examples: [
            '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
          ],
        }),
      ),
      messageVersions: v.pipe(
        v.array(
          v.object({
            bcc: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    contactPixelTrackingConsent: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('BCC recipient email address'),
                      v.metadata({ examples: ['helen9766@example.com'] }),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                        ),
                        v.metadata({ examples: ['Helen'] }),
                      ),
                    ),
                    removeTrackingPixel: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                ),
              ),
            ),
            cc: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    contactPixelTrackingConsent: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('CC recipient email address'),
                      v.metadata({ examples: ['ann6533@example.com'] }),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Display name of the CC recipient. Maximum length is 70 characters.\n',
                        ),
                        v.metadata({ examples: ['Ann'] }),
                      ),
                    ),
                    removeTrackingPixel: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                ),
              ),
            ),
            htmlContent: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                ),
                v.metadata({
                  examples: [
                    '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                  ],
                }),
              ),
            ),
            params: v.optional(
              v.pipe(
                v.record(v.string(), v.any()),
                v.description(
                  'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                ),
                v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
              ),
            ),
            replyTo: v.optional(
              v.pipe(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address in reply to'),
                    v.metadata({ examples: ['ann6533@example.com'] }),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Display name for the reply-to address. Maximum length is 70 characters.\n',
                      ),
                      v.metadata({ examples: ['Ann'] }),
                    ),
                  ),
                }),
                v.description(
                  'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                ),
              ),
            ),
            subject: v.optional(
              v.pipe(
                v.string(),
                v.description('Email subject line for this message version\n'),
                v.metadata({ examples: ['Login Email confirmation'] }),
              ),
            ),
            textContent: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                ),
                v.metadata({
                  examples: [
                    'Please confirm your email address by clicking on the link https://text.domain.com',
                  ],
                }),
              ),
            ),
            to: v.pipe(
              v.array(
                v.object({
                  contactPixelTrackingConsent: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the recipient'),
                    v.metadata({ examples: ['jimmy98@example.com'] }),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Display name of the recipient. Maximum length is 70 characters.\n',
                      ),
                      v.metadata({ examples: ['Jimmy'] }),
                    ),
                  ),
                  removeTrackingPixel: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of recipient objects. Each object contains an email address and an optional display name.\n',
              ),
            ),
          }),
        ),
        v.description(
          'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
        ),
      ),
      params: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
        ),
        v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
      ),
      replyTo: v.pipe(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address in reply to'),
            v.metadata({ examples: ['ann6533@example.com'] }),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Display name for the reply-to address. Maximum length is 70 characters.\n',
              ),
              v.metadata({ examples: ['Ann'] }),
            ),
          ),
        }),
        v.description(
          'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
        ),
      ),
      scheduledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
        ),
        v.metadata({ examples: ['2022-04-05T12:30:00+02:00'] }),
      ),
      sender: v.pipe(
        v.partial(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Sender email address. Required when `id` is not provided.'),
              v.metadata({ examples: ['no-reply@myshop.com'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
              ),
              v.metadata({ examples: [2] }),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
              ),
              v.metadata({ examples: ['Mary from MyShop'] }),
            ),
          }),
        ),
        v.description(
          'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Email subject line. Required when `templateId` is not provided.\n'),
        v.metadata({ examples: ['Login Email confirmation'] }),
      ),
      tags: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['tag1'] }))),
        v.description('Array of tags for categorizing and filtering emails'),
      ),
      templateId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Template identifier'),
        v.metadata({ examples: [2] }),
      ),
      textContent: v.pipe(
        v.string(),
        v.description(
          'Plain text body content of the email. Ignored when `templateId` is provided.\n',
        ),
        v.metadata({
          examples: [
            'Please confirm your email address by clicking on the link https://text.domain.com',
          ],
        }),
      ),
      to: v.pipe(
        v.array(
          v.object({
            contactPixelTrackingConsent: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email address of the recipient'),
              v.metadata({ examples: ['jimmy98@example.com'] }),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description('Display name of the recipient. Maximum length is 70 characters.\n'),
                v.metadata({ examples: ['Jimmy'] }),
              ),
            ),
            removeTrackingPixel: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        v.description(
          'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
        ),
      ),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description('Message ID of the transactional email sent'),
          v.metadata({ examples: ['<201798300811.5787683@relay.domain.com>'] }),
        ),
        messageIds: v.array(
          v.pipe(
            v.string(),
            v.description('Message ID for each version of the transactional email sent'),
            v.metadata({
              examples: [
                [
                  '<201798300811.5787683@relay.domain.com>',
                  '<201798300811.5787683@relay.domain.com>',
                ],
              ],
            }),
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        batchId: v.pipe(
          v.string(),
          v.description('Batch identifier for the scheduled transactional email'),
          v.metadata({ examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'] }),
        ),
        messageId: v.pipe(
          v.string(),
          v.description('Message ID of the transactional email scheduled'),
          v.metadata({ examples: ['<201798300811.5787683@relay.domain.com>'] }),
        ),
        messageIds: v.array(
          v.pipe(
            v.string(),
            v.description('Message ID for each version of the transactional email scheduled'),
          ),
        ),
      }),
    ),
  ]),
})

export const deleteSmtpEmailIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.string() }),
})

export const getSmtpEmailStatusIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.string() }),
  query: v.object({
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    status: v.optional(v.picklist(['processed', 'inProgress', 'queued'])),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(500n),
      ),
      '100',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: v.union([
    v.partial(
      v.object({
        batches: v.array(
          v.object({
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Datetime on which the batch was scheduled'),
            ),
            scheduledAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Datetime for which the batch was scheduled'),
            ),
            status: v.pipe(
              v.picklist(['inProgress', 'queued', 'processed', 'error']),
              v.description('Current status of the scheduled batch'),
            ),
          }),
        ),
        count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of batches')),
      }),
    ),
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime on which the email was scheduled'),
      ),
      scheduledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime for which the email was scheduled'),
      ),
      status: v.pipe(
        v.picklist(['inProgress', 'queued', 'processed', 'error']),
        v.description('Current status of the scheduled email'),
      ),
    }),
  ]),
})

export const getSmtpEmailsHandler = defineHandler({
  query: v.object({
    email: v.optional(v.string()),
    templateId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    messageId: v.optional(v.string()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(1000n),
      ),
      '500',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Total number of transactional emails available on your account according to the passed filter',
        ),
        v.metadata({ examples: [5] }),
      ),
      transactionalEmails: v.array(
        v.object({
          date: v.pipe(
            v.string(),
            v.description('Date on which transactional email was sent'),
            v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address to which transactional email has been sent'),
            v.metadata({ examples: ['john.smith@example.com'] }),
          ),
          from: v.optional(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email address of the sender from which the email was sent'),
              v.metadata({ examples: ['diana.doe@example.com'] }),
            ),
          ),
          messageId: v.pipe(
            v.string(),
            v.description('Message Id of the sent email'),
            v.metadata({ examples: ['<201798300811.5700093@relay.domain.com>'] }),
          ),
          subject: v.pipe(
            v.string(),
            v.description('Subject of the sent email'),
            v.metadata({ examples: ['Summer Camp'] }),
          ),
          tags: v.optional(
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['tag1'] }))),
              v.description('Tags used for your email'),
            ),
          ),
          templateId: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Id of the template'),
              v.metadata({ examples: [2] }),
            ),
          ),
          uuid: v.pipe(
            v.string(),
            v.description('Unique id of the email sent to a particular contact'),
            v.metadata({ examples: ['5a78c-209ok98262910-s99a341'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getSmtpEmailsUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  response: v.object({
    attachmentCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of the attachments that were sent in the email'),
        v.metadata({ examples: [2] }),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description('Actual content of the transactional email that has been sent'),
        v.metadata({
          examples: [
            '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
          ],
        }),
      ),
    ),
    date: v.pipe(
      v.string(),
      v.description('Date on which transactional email was sent'),
      v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email address to which transactional email has been sent'),
      v.metadata({ examples: ['abc@example.com'] }),
    ),
    events: v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the event that occurred on the sent email'),
            v.metadata({ examples: ['delivered'] }),
          ),
          time: v.pipe(
            v.string(),
            v.description('Time at which the event occurred'),
            v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
          ),
        }),
      ),
      v.description('Series of events which occurred on the transactional email'),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Subject of the sent email'),
      v.metadata({ examples: ['Summer Camp'] }),
    ),
    templateId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Id of the template'),
        v.metadata({ examples: [2] }),
      ),
    ),
  }),
})

export const deleteSmtpLogIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.string() }),
  query: v.partial(v.object({ from_date: v.string(), to_date: v.string() })),
})

export const getSmtpStatisticsAggregatedReportHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.string(),
      endDate: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(90n),
      ),
      tag: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      blocked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of blocked contact emails for the timeframe'),
        v.metadata({ examples: [2] }),
      ),
      clicks: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of clicks for the timeframe'),
        v.metadata({ examples: [12] }),
      ),
      delivered: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of delivered emails for the timeframe'),
        v.metadata({ examples: [249] }),
      ),
      hardBounces: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of hardbounces for the timeframe'),
        v.metadata({ examples: [1] }),
      ),
      invalid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of invalid emails for the timeframe'),
        v.metadata({ examples: [0] }),
      ),
      opens: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of openings for the timeframe'),
        v.metadata({ examples: [47] }),
      ),
      range: v.pipe(
        v.string(),
        v.description('Time frame of the report'),
        v.metadata({ examples: ['2016-09-08|2017-04-06'] }),
      ),
      requests: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of requests for the timeframe'),
        v.metadata({ examples: [263] }),
      ),
      softBounces: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of softbounces for the timeframe'),
        v.metadata({ examples: [4] }),
      ),
      spamReports: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of complaint (spam report) for the timeframe'),
        v.metadata({ examples: [0] }),
      ),
      uniqueClicks: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of unique clicks for the timeframe'),
        v.metadata({ examples: [8] }),
      ),
      uniqueOpens: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of unique openings for the timeframe'),
        v.metadata({ examples: [37] }),
      ),
      unsubscribed: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of unsubscribed emails for the timeframe'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
})

export const getSmtpStatisticsEventsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(5000n),
      ),
      '2500',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(90n),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.email())),
    event: v.optional(
      v.picklist([
        'bounces',
        'hardBounces',
        'softBounces',
        'delivered',
        'spam',
        'requests',
        'opened',
        'clicks',
        'invalid',
        'deferred',
        'blocked',
        'unsubscribed',
        'error',
        'loadedByProxy',
      ]),
    ),
    tags: v.optional(v.string()),
    messageId: v.optional(v.string()),
    templateId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      events: v.array(
        v.object({
          date: v.pipe(
            v.string(),
            v.description('UTC date-time on which the event has been generated'),
            v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address which generates the event'),
            v.metadata({ examples: ['john.smith@example.com'] }),
          ),
          event: v.pipe(
            v.picklist([
              'bounces',
              'hardBounces',
              'softBounces',
              'delivered',
              'spam',
              'requests',
              'opened',
              'clicks',
              'invalid',
              'deferred',
              'blocked',
              'unsubscribed',
              'error',
              'loadedByProxy',
            ]),
            v.description('Event which occurred'),
            v.metadata({ examples: ['delivered'] }),
          ),
          from: v.optional(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Sender email from which the emails are sent'),
              v.metadata({ examples: ['john@example.com'] }),
            ),
          ),
          ip: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
              ),
              v.metadata({ examples: ['165.87.3.15'] }),
            ),
          ),
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The link which is sent to the user (only available if the event is requests or opened or clicks)',
              ),
              v.metadata({ examples: ['https://www.someexamplelink.com'] }),
            ),
          ),
          messageId: v.pipe(
            v.string(),
            v.description('Message ID which generated the event'),
            v.metadata({ examples: ['<201798300811.5787683@relay.domain.com>'] }),
          ),
          reason: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Reason of bounce (only available if the event is hardbounce or softbounce)',
              ),
              v.metadata({ examples: ['Error connection timeout'] }),
            ),
          ),
          subject: v.optional(
            v.pipe(
              v.string(),
              v.description('Subject of the event'),
              v.metadata({ examples: ['Sib client test'] }),
            ),
          ),
          tag: v.optional(
            v.pipe(
              v.string(),
              v.description('Tag of the email which generated the event'),
              v.metadata({ examples: ['OrderConfirmation'] }),
            ),
          ),
          templateId: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the template (only available if the email is template based)'),
              v.metadata({ examples: [4] }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getSmtpStatisticsReportsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(30n),
      ),
      '10',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(30n),
      ),
    ),
    tag: v.optional(v.string()),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      reports: v.array(
        v.object({
          blocked: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of blocked emails for the date'),
            v.metadata({ examples: [0] }),
          ),
          clicks: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of clicks for the date'),
            v.metadata({ examples: [6] }),
          ),
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Date of the statistics'),
            v.metadata({ examples: ['2017-04-06'] }),
          ),
          delivered: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of delivered emails for the date'),
            v.metadata({ examples: [63] }),
          ),
          hardBounces: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of hardbounces for the date'),
            v.metadata({ examples: [1] }),
          ),
          invalid: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of invalid emails for the date'),
            v.metadata({ examples: [0] }),
          ),
          opens: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of openings for the date'),
            v.metadata({ examples: [58] }),
          ),
          requests: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of requests for the date'),
            v.metadata({ examples: [65] }),
          ),
          softBounces: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of softbounces for the date'),
            v.metadata({ examples: [1] }),
          ),
          spamReports: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of complaints (spam reports) for the date'),
            v.metadata({ examples: [0] }),
          ),
          uniqueClicks: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of unique clicks for the date'),
            v.metadata({ examples: [5] }),
          ),
          uniqueOpens: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of unique openings for the date'),
            v.metadata({ examples: [52] }),
          ),
          unsubscribed: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of unsubscribed emails for the date'),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
    }),
  ),
})

export const postSmtpTemplatePreviewHandler = defineHandler({
  json: v.union([v.any(), v.any()]),
  response: v.partial(
    v.object({
      fromEmail: v.pipe(
        v.string(),
        v.description('Sender email address'),
        v.metadata({ examples: ['nikon.doe@example.com'] }),
      ),
      fromName: v.pipe(
        v.string(),
        v.description('Sender Name'),
        v.metadata({ examples: ['Nikon doe'] }),
      ),
      html: v.pipe(
        v.string(),
        v.description('Html content of the template'),
        v.metadata({
          examples: [
            '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
          ],
        }),
      ),
      previewText: v.pipe(
        v.string(),
        v.description('Preview text of the template'),
        v.metadata({ examples: ['Preview text'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('subject of the template'),
        v.metadata({ examples: ['Template preview subject'] }),
      ),
      usedFeedNames: v.pipe(
        v.array(v.pipe(v.string(), v.description('feeds alias used in the template'))),
        v.metadata({ examples: [['feed_1', 'feed_2']] }),
      ),
    }),
  ),
})

export const getSmtpTemplatesHandler = defineHandler({
  query: v.object({
    templateStatus: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(1000n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    editorType: v.optional(v.literal('richTextEditor')),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of transactional email templates'),
        v.metadata({ examples: [1] }),
      ),
      templates: v.array(GetSmtpTemplateOverviewSchema),
    }),
  ),
})

export const postSmtpTemplatesHandler = defineHandler({
  json: v.object({
    attachmentUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
        ),
        v.metadata({ examples: ['https://attachment.domain.com'] }),
      ),
    ),
    htmlContent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
        ),
        v.metadata({
          examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
        }),
      ),
    ),
    htmlUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
        ),
        v.metadata({ examples: ['https://html.domain.com'] }),
      ),
    ),
    isActive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Status of template. isActive = true means template is active and isActive = false means template is inactive',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    replyTo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email on which campaign recipients will be able to reply to'),
        v.metadata({ examples: ['support@myshop.com'] }),
      ),
    ),
    sender: v.pipe(
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email of the sender'),
            v.metadata({ examples: ['contact@myshop.com'] }),
          ),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
            ),
            v.metadata({ examples: [3] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the sender. **If not passed, will be set to default**\n'),
            v.metadata({ examples: ['Mary from MyShop'] }),
          ),
        }),
      ),
      v.description(
        'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      ),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Subject of the template'),
      v.metadata({ examples: ['Thanks for your purchase !'] }),
    ),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Tag of the template'),
        v.metadata({ examples: ['OrderConfirmation'] }),
      ),
    ),
    templateName: v.pipe(
      v.string(),
      v.description('Name of the template'),
      v.metadata({ examples: ['Order Confirmation - EN'] }),
    ),
    toField: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
        v.metadata({ examples: ['{FNAME} {LNAME}'] }),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the object created'),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getSmtpTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    templateId: v.union([
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.string(),
    ]),
  }),
  response: GetSmtpTemplateOverviewSchema,
})

export const putSmtpTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    templateId: v.union([
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.string(),
    ]),
  }),
  json: v.partial(
    v.object({
      attachmentUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
        ),
        v.metadata({ examples: ['https://attachment.domain.com'] }),
      ),
      htmlContent: v.pipe(
        v.string(),
        v.description(
          '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
        ),
        v.metadata({
          examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
        }),
      ),
      htmlUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
        ),
        v.metadata({ examples: ['https://html.domain.com'] }),
      ),
      isActive: v.pipe(
        v.boolean(),
        v.description(
          'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
        ),
        v.metadata({ examples: [true] }),
      ),
      replyTo: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email on which campaign recipients will be able to reply to'),
        v.metadata({ examples: ['support@myshop.com'] }),
      ),
      sender: v.pipe(
        v.partial(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email of the sender'),
              v.metadata({ examples: ['contact@myshop.com'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
              ),
              v.metadata({ examples: [3] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the sender'),
              v.metadata({ examples: ['Mary from MyShop'] }),
            ),
          }),
        ),
        v.description(
          'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Subject of the email'),
        v.metadata({ examples: ['Thanks for your purchase !'] }),
      ),
      tag: v.pipe(
        v.string(),
        v.description('Tag of the template'),
        v.metadata({ examples: ['OrderConfirmation'] }),
      ),
      templateName: v.pipe(
        v.string(),
        v.description('Name of the template'),
        v.metadata({ examples: ['Order Confirmation - EN'] }),
      ),
      toField: v.pipe(
        v.string(),
        v.description(
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        ),
        v.metadata({ examples: ['{FNAME} {LNAME}'] }),
      ),
    }),
  ),
})

export const deleteSmtpTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postSmtpTemplatesTemplateIdSendTestHandler = defineHandler({
  param: v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SendTestEmailSchema,
})

export const postTransactionalSMSSendHandler = defineHandler({
  json: SendTransacSmsSchema,
  response: v.object({
    messageId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1511882900176220] }),
    ),
  }),
})

export const postTransactionalSMSSmsHandler = defineHandler({
  json: SendTransacSmsSchema,
  response: v.object({
    messageId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1511882900176220] }),
    ),
    reference: v.pipe(v.string(), v.metadata({ examples: ['ab1cde2fgh3i4jklmno'] })),
    remainingCredits: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Remaining SMS credits of the user'),
        v.metadata({ examples: [82.85] }),
      ),
    ),
    smsCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Count of SMS's to send multiple text messages"),
        v.metadata({ examples: [2] }),
      ),
    ),
    usedCredits: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('SMS credits used per text message'),
        v.metadata({ examples: [0.7] }),
      ),
    ),
  }),
})

export const getTransactionalSMSStatisticsAggregatedReportHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.string(),
      endDate: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tag: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      accepted: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of accepted SMS for the timeframe'),
        v.metadata({ examples: [252] }),
      ),
      blocked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of blocked contact for the timeframe'),
        v.metadata({ examples: [2] }),
      ),
      delivered: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of delivered SMS for the timeframe'),
        v.metadata({ examples: [249] }),
      ),
      hardBounces: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of hardbounces for the timeframe'),
        v.metadata({ examples: [1] }),
      ),
      range: v.pipe(
        v.string(),
        v.description('Time frame of the report'),
        v.metadata({ examples: ['2016-09-08|2017-04-06'] }),
      ),
      rejected: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of rejected SMS for the timeframe'),
        v.metadata({ examples: [8] }),
      ),
      replied: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of answered SMS for the timeframe'),
        v.metadata({ examples: [12] }),
      ),
      requests: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of requests for the timeframe'),
        v.metadata({ examples: [263] }),
      ),
      skipped: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of skipped SMS for the timeframe'),
        v.metadata({ examples: [1] }),
      ),
      softBounces: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of softbounces for the timeframe'),
        v.metadata({ examples: [4] }),
      ),
      unsubscribed: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of unsubscription for the timeframe'),
        v.metadata({ examples: [6] }),
      ),
    }),
  ),
})

export const getTransactionalSMSStatisticsEventsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    phoneNumber: v.optional(v.string()),
    event: v.optional(
      v.picklist([
        'bounces',
        'hardBounces',
        'softBounces',
        'delivered',
        'sent',
        'accepted',
        'unsubscription',
        'replies',
        'blocked',
        'rejected',
        'skipped',
      ]),
    ),
    tags: v.optional(v.string()),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      events: v.array(
        v.partial(
          v.object({
            date: v.pipe(
              v.string(),
              v.description('UTC date-time on which the event has been generated'),
              v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
            ),
            event: v.pipe(
              v.picklist([
                'bounces',
                'hardBounces',
                'softBounces',
                'delivered',
                'sent',
                'accepted',
                'unsubscription',
                'replies',
                'blocked',
                'rejected',
                'skipped',
              ]),
              v.description('Event which occurred'),
              v.metadata({ examples: ['accepted'] }),
            ),
            messageId: v.pipe(
              v.string(),
              v.description('Message ID which generated the event'),
              v.metadata({ examples: ['1472640582425378'] }),
            ),
            phoneNumber: v.pipe(
              v.string(),
              v.description('Phone number which has generated the event'),
              v.metadata({ examples: [189001094] }),
            ),
            reason: v.pipe(
              v.string(),
              v.description(
                'Reason of bounce (only available if the event is hardbounce or softbounce)',
              ),
              v.metadata({
                examples: [
                  'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                ],
              }),
            ),
            reply: v.string(),
            tag: v.pipe(
              v.string(),
              v.description('Tag of the SMS which generated the event'),
              v.metadata({ examples: ['CabWaiting'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getTransactionalSMSStatisticsReportsHandler = defineHandler({
  query: v.object({
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    tag: v.optional(v.string()),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      reports: v.array(
        v.partial(
          v.object({
            accepted: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of accepted SMS for the date'),
              v.metadata({ examples: [85] }),
            ),
            blocked: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of blocked contact for the date'),
              v.metadata({ examples: [0] }),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Date for which statistics are retrieved'),
              v.metadata({ examples: ['2017-03-17'] }),
            ),
            delivered: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of delivered SMS for the date'),
              v.metadata({ examples: [85] }),
            ),
            hardBounces: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of hardbounces for the date'),
              v.metadata({ examples: [1] }),
            ),
            rejected: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of rejected SMS for the date'),
              v.metadata({ examples: [1] }),
            ),
            replied: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of answered SMS for the date'),
              v.metadata({ examples: [2] }),
            ),
            requests: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of requests for the date'),
              v.metadata({ examples: [87] }),
            ),
            skipped: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of skipped SMS for the date'),
              v.metadata({ examples: [1] }),
            ),
            softBounces: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of softbounces for the date'),
              v.metadata({ examples: [1] }),
            ),
            unsubscribed: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Number of unsubscription for the date'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getTransactionalSMSTemplatesHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(100n),
      ),
      '50',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of transactional sms templates'),
        v.metadata({ examples: [1] }),
      ),
      templates: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the template'),
              v.metadata({ examples: [4] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the template'),
              v.metadata({ examples: ['Order Confirmation - EN'] }),
            ),
            short_url_enabled: v.pipe(
              v.boolean(),
              v.description('URL shortening is enabled'),
              v.metadata({ examples: [false] }),
            ),
            message: v.pipe(
              v.string(),
              v.description('message content for the sms'),
              v.metadata({ examples: ['Thanks for your order !'] }),
            ),
            compliance: v.pipe(
              v.partial(
                v.object({
                  compliance_toggle: v.pipe(
                    v.boolean(),
                    v.description('US compliance is enabled.'),
                    v.metadata({ examples: [true] }),
                  ),
                  organisation_prefix: v.pipe(
                    v.string(),
                    v.description(
                      'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                    ),
                    v.metadata({ examples: ['BREVO'] }),
                  ),
                  stop_keyword: v.pipe(
                    v.string(),
                    v.description(
                      'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                    ),
                    v.metadata({ examples: ['STOP'] }),
                  ),
                }),
              ),
              v.description('Manage US compliance'),
            ),
            encryption: v.pipe(v.boolean(), v.description('Enable Unicode encryption.')),
            unicode_sms: v.pipe(
              v.boolean(),
              v.description('Support unicode characters in the sms.'),
              v.metadata({ examples: [true] }),
            ),
            media_file: v.pipe(
              v.string(),
              v.description('file name of the media.'),
              v.metadata({ examples: ['brv-logo.png'] }),
            ),
            media_file_size: v.pipe(
              v.string(),
              v.description('file size in bytes.'),
              v.metadata({ examples: [39752] }),
            ),
            media_url: v.pipe(
              v.string(),
              v.description('URL of the image.'),
              v.metadata({
                examples: [
                  'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                ],
              }),
            ),
            createdAt: v.pipe(
              v.string(),
              v.description('Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
              v.metadata({ examples: ['2025-05-01T12:30:00Z'] }),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.description('Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
              v.metadata({ examples: ['2025-05-01T12:30:00Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})
