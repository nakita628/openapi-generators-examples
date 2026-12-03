import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'errorModel' }),
)

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const GetSsoTokenSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('Session token, it will remain valid for 15 days.'),
      v.metadata({ examples: ['ede520dxxxxxxxxxxxx76d631fba2'] }),
    ),
  }),
  v.metadata({ ref: 'getSsoToken' }),
)

export type GetSsoToken = v.InferOutput<typeof GetSsoTokenSchema>

export const InviteuserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'inviteuser' }),
)

export type Inviteuser = v.InferOutput<typeof InviteuserSchema>

export const GetWebhookSchema = v.pipe(
  v.object({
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
        v.description(
          'Batching configuration of the webhook, we send batched webhooks if its\ntrue',
        ),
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
  }),
  v.metadata({ ref: 'getWebhook' }),
)

export type GetWebhook = v.InferOutput<typeof GetWebhookSchema>

export const ConsentGroupItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ConsentGroupItem' }),
)

export type ConsentGroupItem = v.InferOutput<typeof ConsentGroupItemSchema>

export const GetContactDetailsSchema = v.pipe(
  v.object({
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
      v.description(
        'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
      ),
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
  }),
  v.metadata({ ref: 'getContactDetails' }),
)

export type GetContactDetails = v.InferOutput<typeof GetContactDetailsSchema>

export const GetContactsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getContacts' }),
)

export type GetContacts = v.InferOutput<typeof GetContactsSchema>

export const ContactErrorModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'contactErrorModel' }),
)

export type ContactErrorModel = v.InferOutput<typeof ContactErrorModelSchema>

export const GetFolderSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'getFolder' }),
)

export type GetFolder = v.InferOutput<typeof GetFolderSchema>

export const CreateUpdateFolderSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the folder'),
        v.metadata({ examples: ['Wordpress Contacts'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'createUpdateFolder' }),
)

export type CreateUpdateFolder = v.InferOutput<typeof CreateUpdateFolderSchema>

export const GetListSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'getList' }),
)

export type GetList = v.InferOutput<typeof GetListSchema>

export const GetCampaignStatsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getCampaignStats' }),
)

export type GetCampaignStats = v.InferOutput<typeof GetCampaignStatsSchema>

export const PostContactInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'postContactInfo' }),
)

export type PostContactInfo = v.InferOutput<typeof PostContactInfoSchema>

export const ConsentGroupSchema = v.pipe(
  v.pipe(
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
        v.description(
          'UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        ),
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
  ),
  v.metadata({ ref: 'ConsentGroup' }),
)

export type ConsentGroup = v.InferOutput<typeof ConsentGroupSchema>

export const ConsentGroupsListResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ConsentGroupsListResponse' }),
)

export type ConsentGroupsListResponse = v.InferOutput<typeof ConsentGroupsListResponseSchema>

export const CreateConsentGroupRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateConsentGroupRequest' }),
)

export type CreateConsentGroupRequest = v.InferOutput<typeof CreateConsentGroupRequestSchema>

export const UpdateConsentGroupRequestSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Request body for updating a consent group. At least one field must be provided.',
    ),
  ),
  v.metadata({ ref: 'UpdateConsentGroupRequest' }),
)

export type UpdateConsentGroupRequest = v.InferOutput<typeof UpdateConsentGroupRequestSchema>

export const ConversationsMessageSchema = v.pipe(
  v.pipe(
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
          v.description(
            'The type of message content (e.g. for integration-specific message types).',
          ),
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
  ),
  v.metadata({ ref: 'ConversationsMessage' }),
)

export type ConversationsMessage = v.InferOutput<typeof ConversationsMessageSchema>

export const GetCategoryDetailsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getCategoryDetails' }),
)

export type GetCategoryDetails = v.InferOutput<typeof GetCategoryDetailsSchema>

export const GetCouponCollectionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getCouponCollection' }),
)

export type GetCouponCollection = v.InferOutput<typeof GetCouponCollectionSchema>

export const ConversionSourceMetricsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConversionSourceMetrics' }),
)

export type ConversionSourceMetrics = v.InferOutput<typeof ConversionSourceMetricsSchema>

export const OrderSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const CartSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'cart' }),
)

export type Cart = v.InferOutput<typeof CartSchema>

export const ConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'configuration' }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const NotificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const GetProductDetailsSchema = v.pipe(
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
      v.description(
        'S3 thumbnail url of original image in 120x120 dimension for analytics section',
      ),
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
  }),
  v.metadata({ ref: 'getProductDetails' }),
)

export type GetProductDetails = v.InferOutput<typeof GetProductDetailsSchema>

export const GetEventsListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'getEventsList' }),
)

export type GetEventsList = v.InferOutput<typeof GetEventsListSchema>

export const BatchAcceptedResponseSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Response returned when all events in the batch are accepted for async processing',
    ),
  ),
  v.metadata({ ref: 'batchAcceptedResponse' }),
)

export type BatchAcceptedResponse = v.InferOutput<typeof BatchAcceptedResponseSchema>

export const BatchEventsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'batchEventsResponse' }),
)

export type BatchEventsResponse = v.InferOutput<typeof BatchEventsResponseSchema>

export const BalanceDefinitionSchema = v.pipe(
  v.partial(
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
      description: v.pipe(
        v.string(),
        v.description('Short description of the balance definition.'),
      ),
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
      maxDebitAmountLimit: v.pipe(
        v.number(),
        v.description('Maximum debit allowed per operation.'),
      ),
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
  ),
  v.metadata({ ref: 'balanceDefinition' }),
)

export type BalanceDefinition = v.InferOutput<typeof BalanceDefinitionSchema>

export const BalanceLimitSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'balanceLimit' }),
)

export type BalanceLimit = v.InferOutput<typeof BalanceLimitSchema>

export const TransactionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const LoyaltyProgramSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'loyaltyProgram' }),
)

export type LoyaltyProgram = v.InferOutput<typeof LoyaltyProgramSchema>

export const RedeemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'redeem' }),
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

export const NodeResponseSchema: v.GenericSchema<NodeResponseType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'nodeResponse' }),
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

export const ValueResponseSchema: v.GenericSchema<ValueResponseType> = v.pipe(
  v.partial(
    v.object({
      array: v.pipe(
        v.array(v.lazy(() => ValueResponseSchema)),
        v.description('Array values to define the rule'),
      ),
      boolean: v.pipe(v.boolean(), v.description('Boolean values for rule definition')),
      contactProperty: v.pipe(v.string(), v.description('string')),
      date: v.pipe(v.string(), v.description('Selected date for rule definition')),
      eventProperty: v.pipe(
        v.string(),
        v.description('Selected event property for rule definition'),
      ),
      expression: v.pipe(
        NodeResponseSchema,
        v.description('Created expression for rule definition'),
      ),
      number: v.pipe(v.number(), v.description('Boolean values for rule definition')),
      string: v.pipe(v.string(), v.description('String values for rule definition')),
    }),
  ),
  v.metadata({ ref: 'valueResponse' }),
)

export type ValueResponse = v.InferOutput<typeof ValueResponseSchema>

type RuleConditionResponseType = {
  and?: RuleConditionResponseType[] | undefined
  lhs?: v.InferOutput<typeof ValueResponseSchema> | undefined
  op?: string | undefined
  or?: RuleConditionResponseType[] | undefined
  rhs?: v.InferOutput<typeof ValueResponseSchema> | undefined
}

export const RuleConditionResponseSchema: v.GenericSchema<RuleConditionResponseType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ruleConditionResponse' }),
)

export type RuleConditionResponse = v.InferOutput<typeof RuleConditionResponseSchema>

export const TierGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'tierGroup' }),
)

export type TierGroup = v.InferOutput<typeof TierGroupSchema>

export const TierSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'tier' }),
)

export type Tier = v.InferOutput<typeof TierSchema>

export const WalletPassInstallUrlSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
      ),
      v.metadata({ examples: ['https://wallet.brevo.com/pass/eyJhbGciOiJ...'] }),
    ),
  }),
  v.metadata({ ref: 'walletPassInstallUrl' }),
)

export type WalletPassInstallUrl = v.InferOutput<typeof WalletPassInstallUrlSchema>

export const WalletPassRedeemRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'walletPassRedeemRequest' }),
)

export type WalletPassRedeemRequest = v.InferOutput<typeof WalletPassRedeemRequestSchema>

export const WalletPassRedeemResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'walletPassRedeemResponse' }),
)

export type WalletPassRedeemResponse = v.InferOutput<typeof WalletPassRedeemResponseSchema>

export const AutomationWorkflowDefinitionSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.string(),
          v.description('Internal description of the automation, when it has one'),
        ),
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
  ),
  v.metadata({ ref: 'automationWorkflowDefinition' }),
)

export type AutomationWorkflowDefinition = v.InferOutput<typeof AutomationWorkflowDefinitionSchema>

export const AutomationWorkflowEditableSchema = v.pipe(
  v.pipe(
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
                      v.description(
                        'Path of the trigger or step in `request`, for example steps[2]',
                      ),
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
  ),
  v.metadata({ ref: 'automationWorkflowEditable' }),
)

export type AutomationWorkflowEditable = v.InferOutput<typeof AutomationWorkflowEditableSchema>

export const AutomationChannelMetricsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'automationChannelMetrics' }),
)

export type AutomationChannelMetrics = v.InferOutput<typeof AutomationChannelMetricsSchema>

export const AutomationWorkflowMetricsSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'automationWorkflowMetrics' }),
)

export type AutomationWorkflowMetrics = v.InferOutput<typeof AutomationWorkflowMetricsSchema>

export const GetExtendedCampaignOverviewSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'getExtendedCampaignOverview' }),
)

export type GetExtendedCampaignOverview = v.InferOutput<typeof GetExtendedCampaignOverviewSchema>

export const GetCampaignRecipientsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getCampaignRecipients' }),
)

export type GetCampaignRecipients = v.InferOutput<typeof GetCampaignRecipientsSchema>

export const GetDeviceBrowserStatsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getDeviceBrowserStats' }),
)

export type GetDeviceBrowserStats = v.InferOutput<typeof GetDeviceBrowserStatsSchema>

export const GetExtendedCampaignStatsSchema = v.pipe(
  v.object({
    campaignStats: v.pipe(
      v.array(GetCampaignStatsSchema),
      v.description('List-wise statistics of the campaign.'),
    ),
    globalStats: v.pipe(
      GetCampaignStatsSchema,
      v.description('Overall statistics of the campaign'),
    ),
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
  }),
  v.metadata({ ref: 'getExtendedCampaignStats' }),
)

export type GetExtendedCampaignStats = v.InferOutput<typeof GetExtendedCampaignStatsSchema>

export const AbTestVersionClicksSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'abTestVersionClicks' }),
)

export type AbTestVersionClicks = v.InferOutput<typeof AbTestVersionClicksSchema>

export const AbTestVersionStatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'abTestVersionStats' }),
)

export type AbTestVersionStats = v.InferOutput<typeof AbTestVersionStatsSchema>

export const SendReportSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'sendReport' }),
)

export type SendReport = v.InferOutput<typeof SendReportSchema>

export const SendTestEmailSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'sendTestEmail' }),
)

export type SendTestEmail = v.InferOutput<typeof SendTestEmailSchema>

export const PostSendFailedSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'postSendFailed' }),
)

export type PostSendFailed = v.InferOutput<typeof PostSendFailedSchema>

export const UpdateCampaignStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'updateCampaignStatus' }),
)

export type UpdateCampaignStatus = v.InferOutput<typeof UpdateCampaignStatusSchema>

export const GetSmsCampaignOverviewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getSmsCampaignOverview' }),
)

export type GetSmsCampaignOverview = v.InferOutput<typeof GetSmsCampaignOverviewSchema>

export const GetSmsCampaignStatsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'getSmsCampaignStats' }),
)

export type GetSmsCampaignStats = v.InferOutput<typeof GetSmsCampaignStatsSchema>

export const WhatsappCampStatsSchema = v.pipe(
  v.object({
    delivered: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    notSent: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
    read: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    sent: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    unsubscribe: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
  }),
  v.metadata({ ref: 'WhatsappCampStats' }),
)

export type WhatsappCampStats = v.InferOutput<typeof WhatsappCampStatsSchema>

export const VariablesItemsSchema = v.pipe(
  v.partial(
    v.object({
      datatype: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
      default: v.pipe(v.string(), v.metadata({ examples: ['INVALID_HEADER'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['FIRSTNAME'] })),
    }),
  ),
  v.metadata({ ref: 'variablesItems' }),
)

export type VariablesItems = v.InferOutput<typeof VariablesItemsSchema>

export const CompanySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Company' }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const DealSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Deal' }),
)

export type Deal = v.InferOutput<typeof DealSchema>

export const FileDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FileData' }),
)

export type FileData = v.InferOutput<typeof FileDataSchema>

export const NoteSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Note' }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const NoteDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NoteData' }),
)

export type NoteData = v.InferOutput<typeof NoteDataSchema>

export const PipelineSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Pipeline' }),
)

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const PipelinesSchema = v.pipe(
  v.pipe(v.array(PipelineSchema), v.description('List of pipeline')),
  v.metadata({ ref: 'Pipelines' }),
)

export type Pipelines = v.InferOutput<typeof PipelinesSchema>

export const TaskSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Task' }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskReminderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TaskReminder' }),
)

export type TaskReminder = v.InferOutput<typeof TaskReminderSchema>

export const GetSmtpTemplateOverviewSchema = v.pipe(
  v.object({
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
      v.metadata({
        examples: ['Your order n°xxxxx has been confirmed. Thanks for your purchase.'],
      }),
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
  }),
  v.metadata({ ref: 'getSmtpTemplateOverview' }),
)

export type GetSmtpTemplateOverview = v.InferOutput<typeof GetSmtpTemplateOverviewSchema>

export const SendTransacSmsSchema = v.pipe(
  v.intersect([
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
          templateId: v.optional(
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
          ),
        }),
        v.description('Send SMS using direct content.'),
      ),
    ]),
  ]),
  v.metadata({ ref: 'sendTransacSms' }),
)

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
      schema: resolver(
        v.object({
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
      ),
    },
  },
  description: 'bad request',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: resolver(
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
            v.description('ID of the object created'),
            v.metadata({ examples: [5] }),
          ),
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
            v.description('Id of the process created'),
            v.metadata({ examples: [78] }),
          ),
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
