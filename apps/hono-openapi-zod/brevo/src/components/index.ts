import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ErrorModelSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'Error code displayed in case of a failure',
        examples: ['method_not_allowed'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Readable message associated to the failure',
        examples: ['POST Method is not allowed on this path'],
      }),
  })
  .meta({ ref: 'errorModel' })

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const GetSsoTokenSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'Session token, it will remain valid for 15 days.',
        examples: ['ede520dxxxxxxxxxxxx76d631fba2'],
      }),
  })
  .meta({ ref: 'getSsoToken' })

export type GetSsoToken = z.infer<typeof GetSsoTokenSchema>

export const InviteuserSchema = z
  .object({
    all_features_access: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'All access to the features', examples: [true] }),
    email: z
      .email()
      .meta({
        description: 'Email address for the organization',
        examples: ['inviteuser@example.com'],
      }),
    privileges: z.array(
      z
        .object({
          feature: z
            .enum([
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
            ])
            .meta({ description: 'Feature name', examples: ['email_campaigns'] })
            .exactOptional(),
          permissions: z
            .array(
              z
                .enum([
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
                ])
                .meta({ examples: ["'create_edit_delete', 'send_schedule_suspend'"] }),
            )
            .meta({ description: 'Permissions for a given feature' })
            .exactOptional(),
        })
        .meta({
          description: 'Privileges given to the user',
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
  })
  .meta({ ref: 'inviteuser' })

export type Inviteuser = z.infer<typeof InviteuserSchema>

export const GetWebhookSchema = z
  .object({
    auth: z
      .object({})
      .meta({
        description: 'Authentication header to be send with the webhook requests',
        examples: [{ token: 'test-auth-token1234', type: 'bearer' }],
      })
      .exactOptional(),
    batched: z
      .boolean()
      .meta({
        description: 'Batching configuration of the webhook, we send batched webhooks if its\ntrue',
        examples: [true],
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2016-12-01T12:50:00Z'],
      }),
    description: z
      .string()
      .meta({
        description: 'Description of the webhook',
        examples: ['Webhook triggered on campaign openings'],
      }),
    events: z.array(
      z
        .string()
        .meta({
          description: 'Events which will trigger the webhook when they occure',
          examples: ['opens,clicks'],
        }),
    ),
    headers: z
      .array(
        z
          .object({})
          .meta({
            description: 'Headers send with the requests to the webhook',
            examples: [{ key: 'cf-secret', value: 'test-header-value' }],
          }),
      )
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the webhook', examples: [654] }),
    modifiedAt: z
      .string()
      .meta({
        description: 'Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T13:15:00Z'],
      }),
    type: z
      .enum(['marketing', 'transactional', 'inbound'])
      .meta({
        description: 'Type of webhook (marketing, transactional, or inbound)',
        examples: ['marketing'],
      }),
    domain: z
      .string()
      .meta({
        description: 'Inbound domain of the webhook, only returned for inbound type webhooks',
        examples: ['example.com'],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] }),
  })
  .meta({ ref: 'getWebhook' })

export type GetWebhook = z.infer<typeof GetWebhookSchema>

export const ConsentGroupItemSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the consent group', examples: [42] }),
    status: z
      .enum(['subscribed', 'unsubscribed'])
      .meta({
        description: "The contact's subscription status within this consent group",
        examples: ['subscribed'],
      }),
  })
  .meta({ description: "A contact's membership status in a single consent group." })
  .meta({ ref: 'ConsentGroupItem' })

export type ConsentGroupItem = z.infer<typeof ConsentGroupItemSchema>

export const GetContactDetailsSchema = z
  .object({
    attributes: z
      .object({})
      .meta({
        description: 'Set of attributes of the contact',
        examples: [{ email: 'joe@example.com', name: 'Joe' }],
      }),
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    email: z
      .email()
      .meta({
        description: 'Email address of the contact for which you requested the details',
        examples: ['john.smith@example.com'],
      })
      .exactOptional(),
    emailBlacklisted: z
      .boolean()
      .meta({
        description:
          'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
        examples: [false],
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'ID of the contact for which you requested the details',
        examples: [32],
      }),
    listIds: z.array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'List(s) in which the contact is included' }),
    ),
    listUnsubscribed: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'List(s) in which the contact is included (only available if unsubscription per list is activated for the account)',
          }),
      )
      .exactOptional(),
    modifiedAt: z
      .string()
      .meta({
        description: 'Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    smsBlacklisted: z
      .boolean()
      .meta({
        description: 'Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted)',
        examples: [true],
      }),
    whatsappBlacklisted: z
      .boolean()
      .meta({
        description:
          'Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted)',
        examples: [false],
      }),
    consentGroups: z
      .array(ConsentGroupItemSchema)
      .meta({
        description:
          'Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'getContactDetails' })

export type GetContactDetails = z.infer<typeof GetContactDetailsSchema>

export const GetContactsSchema = z
  .object({
    contacts: z.array(GetContactDetailsSchema),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of contacts', examples: [17655] }),
  })
  .meta({ ref: 'getContacts' })

export type GetContacts = z.infer<typeof GetContactsSchema>

export const ContactErrorModelSchema = z
  .object({
    code: z
      .enum([
        'invalid_parameter',
        'missing_parameter',
        'document_not_found',
        'account_in_process',
        'duplicate_parameter',
        'method_not_allowed',
        'out_of_range',
      ])
      .meta({
        description: 'Error code displayed in case of a failure',
        examples: ['duplicate_parameter'],
      }),
    message: z
      .string()
      .meta({
        description: 'Readable message associated to the failure',
        examples: ['email is already associated with another Contact'],
      }),
    metadata: z
      .object({})
      .meta({
        description: 'Additional information about the error',
        examples: [{ duplicate_identifiers: ['email'] }],
      })
      .exactOptional(),
  })
  .meta({ ref: 'contactErrorModel' })

export type ContactErrorModel = z.infer<typeof ContactErrorModelSchema>

export const GetFolderSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the folder', examples: [2] }),
    name: z.string().meta({ description: 'Name of the folder', examples: ['Magento Customers'] }),
    totalBlacklisted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of blacklisted contacts in the folder', examples: [32] }),
    totalSubscribers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of contacts in the folder', examples: [19777] }),
    uniqueSubscribers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unique contacts in the folder', examples: [16222] }),
  })
  .meta({ ref: 'getFolder' })

export type GetFolder = z.infer<typeof GetFolderSchema>

export const CreateUpdateFolderSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the folder', examples: ['Wordpress Contacts'] })
      .exactOptional(),
  })
  .meta({ ref: 'createUpdateFolder' })

export type CreateUpdateFolder = z.infer<typeof CreateUpdateFolderSchema>

export const GetListSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the list', examples: [23] }),
    name: z
      .string()
      .meta({ description: 'Name of the list', examples: ['Magento Customers - EN'] }),
    totalBlacklisted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of blacklisted contacts in the list', examples: [13] }),
    totalSubscribers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of contacts in the list', examples: [1776] }),
    uniqueSubscribers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unique contacts in the list', examples: [1789] }),
  })
  .meta({ ref: 'getList' })

export type GetList = z.infer<typeof GetListSchema>

export const GetCampaignStatsSchema = z
  .object({
    appleMppOpens: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Numbers of times your email has been opened automatically through Apple MPP.',
        examples: [10],
      }),
    clickers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of total clicks for the campaign', examples: [2665] }),
    complaints: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of complaints (Spam reports) for the campaign', examples: [1] }),
    deferred: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of deferred emails for the campaign', examples: [30] })
      .exactOptional(),
    delivered: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of delivered emails for the campaign', examples: [19765] }),
    estimatedViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails',
        examples: [560],
      })
      .exactOptional(),
    hardBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of hard bounces for the campaign', examples: [87] }),
    listId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'List Id of email campaign (only in case of get email campaign(s)(not for global stats))',
        examples: [2],
      })
      .exactOptional(),
    opensRate: z
      .float32()
      .meta({
        description:
          'Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens.',
        examples: [29.54],
      }),
    returnBounce: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Total number of non-delivered campaigns for a particular campaign id.',
        examples: [5],
      })
      .exactOptional(),
    sent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of sent emails for the campaign', examples: [19887] }),
    softBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of softbounce for the campaign', examples: [100] }),
    trackableViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Recipients without any privacy protection option enabled in their email email client',
        examples: [5661],
      }),
    trackableViewsRate: z
      .float32()
      .meta({
        description:
          'Rate of recipients without any privacy protection option enabled in their email client',
        examples: [23.45],
      })
      .exactOptional(),
    uniqueClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unique clicks for the campaign', examples: [2300] }),
    uniqueViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unique openings for the campaign', examples: [7779] }),
    unsubscriptions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unsubscription for the campaign', examples: [2] }),
    viewed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of openings for the campaign', examples: [8999] }),
  })
  .meta({ ref: 'getCampaignStats' })

export type GetCampaignStats = z.infer<typeof GetCampaignStatsSchema>

export const PostContactInfoSchema = z
  .object({
    contacts: z.object({
      failure: z
        .xor([
          z.array(
            z
              .email()
              .meta({
                description:
                  "Email addresses which can not be imported/removed, could be already in/out list and/or doesn't exist",
                examples: ['jeff32@example.com, jim56@example.com'],
              }),
          ),
          z.array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  "IDs which can not be imported/removed, could be already in/out list and/or doesn't exist",
                examples: ['5, 6'],
              }),
          ),
        ])
        .exactOptional(),
      processId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Id of the process created to remove contacts from list when user opts for "all" option.',
          examples: [78],
        })
        .exactOptional(),
      success: z
        .xor([
          z
            .array(
              z
                .email()
                .meta({ description: 'Email addresses which are successfully imported/removed' }),
            )
            .meta({ examples: ['jeff32@example.com, jim56@example.com'] }),
          z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'IDs which are successfully imported/removed' }),
            )
            .meta({ examples: ['1, 2'] }),
        ])
        .exactOptional(),
      total: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Displays the count of total number of contacts removed from list when user opts for "all" option.',
          examples: [27],
        })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'postContactInfo' })

export type PostContactInfo = z.infer<typeof PostContactInfoSchema>

export const ConsentGroupSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the consent group', examples: [1] }),
    name: z
      .string()
      .meta({ description: 'Display name of the consent group', examples: ['Newsletter EU'] }),
    description: z
      .string()
      .meta({
        description: 'Optional description of the consent group',
        examples: ['Consent group for EU newsletter subscribers'],
      })
      .exactOptional(),
    signupMode: z
      .enum(['manual', 'automatic'])
      .meta({
        description:
          'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
        examples: ['manual'],
      }),
    contactsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of contacts currently in this consent group',
        examples: [1234],
      }),
    isDefault: z
      .boolean()
      .meta({
        description: 'Whether this is a system-created default consent group',
        examples: [false],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2024-01-15T10:00:00Z'],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2024-06-01T08:30:00Z'],
      }),
  })
  .meta({
    description: 'A consent group representing a category of contact opt-in/opt-out preferences.',
  })
  .meta({ ref: 'ConsentGroup' })

export type ConsentGroup = z.infer<typeof ConsentGroupSchema>

export const ConsentGroupsListResponseSchema = z
  .object({
    consentGroups: z
      .array(ConsentGroupSchema)
      .meta({ description: 'List of consent groups matching the filter' }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of consent groups matching the filter', examples: [5] }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of results returned', examples: [10] }),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of results skipped', examples: [0] }),
  })
  .meta({ description: 'Paginated list of consent groups.' })
  .meta({ ref: 'ConsentGroupsListResponse' })

export type ConsentGroupsListResponse = z.infer<typeof ConsentGroupsListResponseSchema>

export const CreateConsentGroupRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Unique name for the consent group (max 255 characters)',
        examples: ['Newsletter EU'],
      }),
    description: z
      .string()
      .meta({
        description: 'Optional description (max 500 characters)',
        examples: ['Consent group for EU newsletter subscribers'],
      })
      .exactOptional(),
    signupMode: z
      .enum(['manual', 'automatic'])
      .meta({
        description:
          'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
        examples: ['manual'],
      }),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating a consent group.' })
  .meta({ ref: 'CreateConsentGroupRequest' })

export type CreateConsentGroupRequest = z.infer<typeof CreateConsentGroupRequestSchema>

export const UpdateConsentGroupRequestSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'New name for the consent group (max 255 characters)' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'New description (max 500 characters)' })
      .exactOptional(),
    signupMode: z
      .enum(['manual', 'automatic'])
      .meta({ description: 'New signup mode' })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description: 'Request body for updating a consent group. At least one field must be provided.',
  })
  .meta({ ref: 'UpdateConsentGroupRequest' })

export type UpdateConsentGroupRequest = z.infer<typeof UpdateConsentGroupRequestSchema>

export const ConversationsMessageSchema = z
  .object({
    agentId: z
      .string()
      .meta({
        description:
          'ID of the agent on whose behalf the message was sent (only in messages sent by an agent).',
        examples: ['d9nKoegKSjmCtyK78'],
      })
      .exactOptional(),
    agentName: z
      .string()
      .meta({
        description:
          'Agent’s name as displayed to the visitor. Only in the messages sent by an agent.',
        examples: ['Liz'],
      })
      .exactOptional(),
    agentUserpic: z
      .string()
      .meta({
        description: 'Only set if the agent has uploaded a profile picture.',
        examples: ['https://www.brevo.com/'],
      })
      .exactOptional(),
    attachments: z
      .array(
        z.object({
          name: z.string().meta({ description: 'The name of the file.' }).exactOptional(),
          link: z.string().meta({ description: 'The URL of the file.' }).exactOptional(),
          mimeType: z.string().meta({ description: 'The MIME type of the file.' }).exactOptional(),
          isImage: z.boolean().meta({ description: '`true` for images.' }).exactOptional(),
          isSticker: z.boolean().meta({ description: '`true` for sticker files.' }).exactOptional(),
          isInline: z.boolean().meta({ description: '`true` for inline files.' }).exactOptional(),
          inlineId: z.string().meta({ description: 'The ID of the inline file.' }).exactOptional(),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The size of the file in bytes.' })
            .exactOptional(),
          imageInfo: z
            .object({
              width: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'Width of the image in pixels.' })
                .exactOptional(),
              height: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'Height of the image in pixels.' })
                .exactOptional(),
              previewLink: z
                .string()
                .meta({ description: 'URL of the image preview.' })
                .exactOptional(),
            })
            .meta({ description: 'Image information (only present for image files).' })
            .exactOptional(),
          isAllowedFileType: z
            .boolean()
            .meta({ description: 'Whether the file extension is allowed for download.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of file attachments.' })
      .exactOptional(),
    bcc: z
      .array(z.object({ email: z.string().exactOptional(), name: z.string().exactOptional() }))
      .meta({
        description:
          'An array containing details of the blind carbon copy (BCC) recipients (applicable only to messages in email threads).',
      })
      .exactOptional(),
    cc: z
      .array(z.object({ email: z.string().exactOptional(), name: z.string().exactOptional() }))
      .meta({
        description:
          'An array containing details of the carbon copy (CC) recipients (applicable only to messages in email threads).',
      })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Timestamp in milliseconds.', examples: [1470222622433] })
      .exactOptional(),
    file: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the file.', examples: ['conversations.png'] })
          .exactOptional(),
        link: z
          .string()
          .meta({
            description: 'URL of the file.',
            examples: ['https://ucarecdn.com/cee5c10c-8302-45c1-b1fb-43860ca941a9/'],
          })
          .exactOptional(),
        mimeType: z.string().meta({ description: 'MIME type of the file.' }).exactOptional(),
        isImage: z
          .boolean()
          .meta({ description: 'Whether the file is an image.', examples: [true] })
          .exactOptional(),
        isSticker: z
          .boolean()
          .meta({ description: 'Whether the file is a sticker.' })
          .exactOptional(),
        isInline: z.boolean().meta({ description: 'Whether the file is inline.' }).exactOptional(),
        inlineId: z.string().meta({ description: 'The ID of the inline file.' }).exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Size in bytes.', examples: [15538] })
          .exactOptional(),
        imageInfo: z
          .object({
            width: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'Width of the image in pixels.', examples: [1129] })
              .exactOptional(),
            height: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'Height of the image in pixels.', examples: [525] })
              .exactOptional(),
            previewLink: z
              .string()
              .meta({
                description: 'URL of the image preview.',
                examples: [
                  'https://ucarecdn.com/03cd56cd-1de9-4f65-996d-08afdf27fa1b/-/preview/800x800/-/quality/better/',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'Image info, present when the file is an image.' })
          .exactOptional(),
        isAllowedFileType: z
          .boolean()
          .meta({ description: 'Whether the file extension is allowed for download.' })
          .exactOptional(),
      })
      .exactOptional(),
    forwardedToSourceStatus: z
      .object({ error: z.string().exactOptional(), isSuccess: z.boolean().exactOptional() })
      .meta({ description: 'Status of the message forwarding to the source.' })
      .exactOptional(),
    from: z
      .object({ email: z.string().exactOptional(), name: z.string().exactOptional() })
      .meta({
        description:
          'An object containing details about the email sender (applicable only to messages in email threads).',
      })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description: 'The HTML content of the message.',
        examples: ['Good morning!<br>How can I help you?'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Message ID. It can be used for further manipulations with the message.',
        examples: ['eYBEm3gq3zc5ayE2g'],
      })
      .exactOptional(),
    integrations: z.object({}).meta({ description: 'Integration details.' }).exactOptional(),
    isBot: z
      .boolean()
      .meta({ description: '`true` for automated messages generated by an AI bot.' })
      .exactOptional(),
    isMissed: z
      .boolean()
      .meta({ description: '`true` for missed and offline messages.', examples: [false] })
      .exactOptional(),
    isMissedByVisitor: z
      .boolean()
      .meta({
        description: '`true` for unread agent’s messages in finished chats.',
        examples: [false],
      })
      .exactOptional(),
    isPushed: z
      .boolean()
      .meta({ description: '`true` for pushed messages', examples: [true] })
      .exactOptional(),
    isTrigger: z
      .boolean()
      .meta({
        description:
          '`true` for automatic messages from “Targeted chats & triggers” and API (https://developers.brevo.com/docs/javascript-api-reference#sendautomessage)',
        examples: [false],
      })
      .exactOptional(),
    rawUnsafeHtml: z
      .string()
      .meta({
        description: 'Unescaped HTML content of the message (may include unsafe HTML).',
        examples: ['Good morning!<br>How can I help you?'],
      })
      .exactOptional(),
    receivedFrom: z
      .string()
      .meta({
        description:
          'In two-way integrations, messages sent via REST API can be marked with receivedFrom property and then filtered out when received in a webhook to avoid infinite loop.',
        examples: ['SuperAwesomeHelpdesk'],
      })
      .exactOptional(),
    replyTo: z
      .object({ email: z.string().exactOptional(), name: z.string().exactOptional() })
      .meta({
        description:
          'An object containing details of the reply-to email address (applicable only to messages in email threads).',
      })
      .exactOptional(),
    sourceMessageId: z
      .string()
      .meta({ description: 'The ID of the message assigned by the integration source.' })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The subject line of the email message (only for messages sent to email threads).',
        examples: ['Invitation to a meeting'],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message text or name of the attached file',
        examples: ['Good morning! How can I help you?'],
      })
      .exactOptional(),
    to: z
      .array(z.object({ email: z.string().exactOptional(), name: z.string().exactOptional() }))
      .meta({
        description:
          'An array containing details of the recipients (applicable only to messages in email threads).',
      })
      .exactOptional(),
    type: z
      .enum(['agent', 'visitor'])
      .meta({
        description: '`"agent"` for agents’ messages, `"visitor"` for visitors’ messages.',
        examples: ['agent'],
      })
      .exactOptional(),
    isSentViaJsApi: z
      .boolean()
      .meta({ description: '‘`true` if the message was sent via JavaScript API.’' })
      .exactOptional(),
    messageType: z
      .string()
      .meta({
        description: 'The type of message content (e.g. for integration-specific message types).',
      })
      .exactOptional(),
    isForward: z
      .boolean()
      .meta({ description: '‘`true` if the message is a forwarded message.’' })
      .exactOptional(),
    source: z
      .object({})
      .meta({ description: 'Source information for the message.' })
      .exactOptional(),
    visitorId: z
      .string()
      .meta({ description: 'visitor’s ID', examples: ['kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg'] })
      .exactOptional(),
  })
  .meta({ description: 'a Conversations message' })
  .meta({ ref: 'ConversationsMessage' })

export type ConversationsMessage = z.infer<typeof ConversationsMessageSchema>

export const GetCategoryDetailsSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    id: z
      .string()
      .meta({ description: 'Category ID for which you requested the details', examples: ['C11'] }),
    isDeleted: z
      .boolean()
      .meta({ description: "category deleted from the shop's database", examples: [true] }),
    modifiedAt: z
      .string()
      .meta({
        description: 'Last modification UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    name: z
      .string()
      .meta({
        description: 'Name of the category for which you requested the details',
        examples: ['Electronics'],
      }),
    url: z
      .string()
      .meta({
        description: 'URL to the category',
        examples: ['http://mydomain.com/category/clothing'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'getCategoryDetails' })

export type GetCategoryDetails = z.infer<typeof GetCategoryDetailsSchema>

export const GetCouponCollectionSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Datetime on which the collection was created.',
        examples: ['2023-01-06T05:03:47.053000000Z'],
      }),
    defaultCoupon: z
      .string()
      .meta({ description: 'The default coupon of the collection.', examples: ['10 OFF'] }),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Expiration date for the coupon collection in RFC3339 format.',
        examples: ['2024-01-01T00:00:00Z'],
      })
      .exactOptional(),
    id: z
      .uuidv4()
      .meta({
        description: 'The id of the collection.',
        examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the collection.', examples: ['SummerPromotions'] }),
    remainingCoupons: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of coupons that have not been sent yet.', examples: [5000] }),
    remainingCouponsAlert: z
      .int()
      .meta({
        description:
          'If present, an email notification is going to be sent when the total number of available coupons falls below the defined threshold.',
        examples: [5],
      })
      .exactOptional(),
    remainingDaysAlert: z
      .int()
      .meta({
        description:
          'If present, an email notification is going to be sent the defined amount of days before to the expiration date.',
        examples: [5],
      })
      .exactOptional(),
    totalCoupons: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of coupons in the collection.', examples: [10000] }),
  })
  .meta({ ref: 'getCouponCollection' })

export type GetCouponCollection = z.infer<typeof GetCouponCollectionSchema>

export const ConversionSourceMetricsSchema = z
  .object({
    averageBasket: z.float32(),
    conversionSource: z.enum([
      'email_campaign',
      'sms_campaign',
      'automation_workflow_email',
      'automation_workflow_sms',
    ]),
    id: z.number(),
    ordersCount: z.number(),
    revenue: z.float32(),
  })
  .meta({ ref: 'ConversionSourceMetrics' })

export type ConversionSourceMetrics = z.infer<typeof ConversionSourceMetricsSchema>

export const OrderSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description:
          'Total amount of the order, including all shipping expenses, tax and the price of items.',
        examples: [308.42],
      }),
    billing: z
      .object({
        address: z
          .string()
          .meta({
            description: 'Full billing address.',
            examples: ['15 Somewhere Road, Brynmenyn'],
          })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: 'Exact city of the address.', examples: ['Basel'] })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'Billing country name.', examples: ['Canada'] })
          .exactOptional(),
        countryCode: z
          .string()
          .meta({ description: 'Billing country 2-letter ISO code.', examples: ['CA'] })
          .exactOptional(),
        paymentMethod: z
          .string()
          .meta({
            description: 'How the visitor will pay for the item(s), e.g. paypal, check, etc.',
            examples: ['PayPal'],
          })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'Billing phone number.', examples: ['01559 032133'] })
          .exactOptional(),
        postCode: z
          .string()
          .meta({ description: 'Postcode for delivery and billing.', examples: ['4052'] })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description: 'Exact region (state/province) for delivery and billing.',
            examples: ['Northwestern Switzerland'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Billing details of an order.' })
      .exactOptional(),
    coupons: z
      .array(z.string())
      .meta({
        description: 'Coupons applied to the order. Stored case insensitive.',
        examples: [['EASTER15OFF']],
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description:
          'Event occurrence UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when order is actually created.',
        examples: ['2021-07-29T20:59:23.383Z'],
      }),
    id: z.string().meta({ description: 'Unique ID of the order.', examples: ['14'] }),
    identifiers: z
      .object({
        email_id: z
          .string()
          .meta({
            description: 'Email of the contact associated with the order',
            examples: ['example@brevo.com'],
          })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({ description: 'ext_id associated with the order', examples: ['ext_id_1'] })
          .exactOptional(),
        loyalty_subscription_id: z
          .string()
          .meta({
            description: 'loyalty_subscription_id associated with the order',
            examples: ['loyalty_id_1'],
          })
          .exactOptional(),
        phone_id: z
          .string()
          .meta({
            description: 'Phone number of the contact associated with the order',
            examples: ['01559 032133'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Identifies the contact associated with the order.' })
      .exactOptional(),
    metaInfo: z
      .record(z.string(), z.xor([z.string(), z.int(), z.boolean()]))
      .meta({
        description:
          'Meta data of order to store additional detail such as custom message, customer type, source.',
        examples: [
          {
            customer_loyalty_tier: 'Gold',
            gift_message: 'Happy Birthday!',
            order_source: 'Website',
          },
        ],
      })
      .exactOptional(),
    products: z.array(
      z
        .object({
          price: z
            .number()
            .meta({ description: 'The price of a unit of product', examples: [99.99] }),
          productId: z.string().meta({ description: 'ID of the product.', examples: ['P1'] }),
          variantId: z
            .string()
            .meta({ description: 'Product ID of the red color shirts.', examples: ['P100'] })
            .exactOptional(),
          quantity: z
            .int()
            .meta({
              description:
                '**Required if quantityFloat is empty.**\n\nNumber of product units added to the cart (whole numbers only, e.g., 10)\n',
              examples: [10],
            })
            .exactOptional(),
          quantityFloat: z
            .number()
            .meta({
              description:
                '**Required if quantity is empty.**\n\nNumber of product units added to the cart(supports decimals, e.g., 20.52)\n',
              examples: [20.52],
            })
            .exactOptional(),
        })
        .meta({ description: 'Details for the Products in an order.' }),
    ),
    status: z.string().meta({ description: 'State of the order.', examples: ['completed'] }),
    storeId: z
      .string()
      .meta({ description: 'ID of store where the order is placed', examples: ['ST-21'] })
      .exactOptional(),
    updatedAt: z
      .string()
      .meta({
        description:
          'Event updated UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when the status of the order is actually changed/updated.',
        examples: ['2021-07-30T10:59:23.383Z'],
      }),
  })
  .meta({ ref: 'order' })

export type Order = z.infer<typeof OrderSchema>

export const CartSchema = z
  .object({
    currency: z
      .literal('EUR')
      .meta({ description: 'Currency code for the payment amount.\n', examples: ['EUR'] }),
    specificAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Payment amount, in cents. e.g. if you want to request €12.00, then the amount in cents is 1200.\n',
        examples: [1200],
      }),
  })
  .meta({ description: 'Specify the payment currency and amount.\n' })
  .meta({ ref: 'cart' })

export type Cart = z.infer<typeof CartSchema>

export const ConfigurationSchema = z
  .object({
    customSuccessUrl: z
      .url()
      .meta({
        description: 'Absolute URL of the custom success page.\n',
        examples: ['https://my-company.com/payment-success'],
      }),
  })
  .meta({
    description:
      'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
  })
  .meta({ ref: 'configuration' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const NotificationSchema = z
  .object({
    channel: z
      .literal('email')
      .meta({ description: 'Channel used to send the notifications.\n', examples: ['email'] }),
    text: z
      .string()
      .meta({
        description:
          'Use this field if you want to give more context to your contact about the payment request.\n',
        examples: ['Please pay for your yoga class.'],
      }),
  })
  .meta({
    description:
      'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
  })
  .meta({ ref: 'notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const GetProductDetailsSchema = z
  .object({
    brand: z
      .string()
      .max(128)
      .meta({ description: 'Brand of the product', examples: ['Adidas'] })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({ description: 'Category ID-s of the product' })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    description: z
      .string()
      .max(3000)
      .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Product ID for which you requested the details', examples: ['P11'] }),
    imageUrl: z
      .string()
      .meta({
        description: 'Absolute URL to the cover image of the product',
        examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
      })
      .exactOptional(),
    isDeleted: z
      .boolean()
      .meta({
        description: "Product deleted from the shop's database but not from Brevo",
        examples: [true],
      })
      .exactOptional(),
    metaInfo: z
      .object({})
      .meta({
        description:
          'Meta data of product such as description, vendor, producer, stock level, etc.',
        examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
      })
      .exactOptional(),
    modifiedAt: z
      .string()
      .meta({
        description: 'Last modification UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    name: z
      .string()
      .meta({
        description: 'Name of the product for which you requested the details',
        examples: ['Iphone 11'],
      }),
    parentId: z.string().meta({ description: 'Parent product id of the product' }).exactOptional(),
    price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
    alternativePrice: z
      .float32()
      .meta({ description: 'Alternative price of the product' })
      .exactOptional(),
    s3Original: z.string().meta({ description: 'S3 url of original image' }).exactOptional(),
    s3ThumbAnalytics: z
      .string()
      .meta({
        description:
          'S3 thumbnail url of original image in 120x120 dimension for analytics section',
      }),
    s3ThumbEditor: z
      .string()
      .meta({
        description: 'S3 thumbnail url of original image in 600x400 dimension for editor section',
      }),
    sku: z.string().meta({ description: 'Product identifier from the shop' }).exactOptional(),
    stock: z
      .number()
      .meta({
        description: "Current stock value of the product from the shop's database",
        examples: [100],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL to the product',
        examples: ['http://mydomain.com/product/electronics/product1'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'getProductDetails' })

export type GetProductDetails = z.infer<typeof GetProductDetailsSchema>

export const GetEventsListSchema = z
  .object({
    events: z
      .array(
        z.object({
          contact_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Contact ID associated with the event' })
            .exactOptional(),
          event_date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date and time of the event' })
            .exactOptional(),
          event_name: z.string().meta({ description: 'Name of the event' }).exactOptional(),
          event_filter_id: z
            .string()
            .meta({ description: 'Filter ID of the event' })
            .exactOptional(),
          object_type: z
            .string()
            .meta({ description: 'Object type associated with the event' })
            .exactOptional(),
          event_properties: z
            .any()
            .meta({ description: 'Event-level custom properties' })
            .exactOptional(),
          contact_properties: z
            .any()
            .meta({ description: 'Contact-level properties at time of event' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of matching events ordered by event_date descending' })
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total count of events matching the filters (use for pagination)' }),
  })
  .meta({ description: 'Response containing a list of events and the total count for pagination' })
  .meta({ ref: 'getEventsList' })

export type GetEventsList = z.infer<typeof GetEventsListSchema>

export const BatchAcceptedResponseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'Confirmation message indicating the batch was accepted',
        examples: ['Batch accepted. Valid events have been added to the processing queue.'],
      }),
    count: z.int32().meta({ description: 'Number of events queued for processing', examples: [7] }),
  })
  .meta({
    description: 'Response returned when all events in the batch are accepted for async processing',
  })
  .meta({ ref: 'batchAcceptedResponse' })

export type BatchAcceptedResponse = z.infer<typeof BatchAcceptedResponseSchema>

export const BatchEventsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Status of the batch request' }),
    total_events: z.int32().meta({ description: 'Total number of events submitted in the batch' }),
    successful_events: z
      .int32()
      .meta({ description: 'Number of events that were successfully processed' }),
    failed_events: z.int32().meta({ description: 'Number of events that failed to be processed' }),
    errors: z
      .array(
        z.object({
          eventIndex: z
            .array(z.int32())
            .meta({ description: 'Index positions (0-based) of the events that caused the error' })
            .exactOptional(),
          message: z.string().meta({ description: 'Description of the error' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of errors for the failed events' }),
  })
  .meta({ description: 'Response returned when a batch of events is processed' })
  .meta({ ref: 'batchEventsResponse' })

export type BatchEventsResponse = z.infer<typeof BatchEventsResponseSchema>

export const BalanceDefinitionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the balance definition.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the balance definition.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Short description of the balance definition.' })
      .exactOptional(),
    imageRef: z.url().meta({ description: 'Optional image reference URL.' }).exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional metadata for the balance definition.' })
      .exactOptional(),
    unit: z
      .enum([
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
      ])
      .meta({ description: 'Unit of balance measurement.' })
      .exactOptional(),
    minAmount: z.number().meta({ description: 'Minimum allowable balance.' }).exactOptional(),
    maxAmount: z.number().meta({ description: 'Maximum allowable balance.' }).exactOptional(),
    maxCreditAmountLimit: z
      .number()
      .meta({ description: 'Maximum credit allowed per operation.' })
      .exactOptional(),
    maxDebitAmountLimit: z
      .number()
      .meta({ description: 'Maximum debit allowed per operation.' })
      .exactOptional(),
    balanceOptionAmountOvertakingStrategy: z
      .enum(['strict', 'partial'])
      .meta({
        description:
          'Partial enables partial credit of balance if maximum balance limit is reached. Strict enables rejection of a transaction if it will breach the max balance limit.',
      })
      .exactOptional(),
    balanceOptionCreditRounding: z
      .enum(['lower', 'upper', 'natural'])
      .meta({ description: 'Rounding strategy for credit transactions.' })
      .exactOptional(),
    balanceOptionDebitRounding: z
      .enum(['lower', 'upper', 'natural'])
      .meta({ description: 'Rounding strategy for debit transactions.' })
      .exactOptional(),
    balanceAvailabilityDurationValue: z
      .int()
      .meta({ description: 'Number of time units before the balance expires.' })
      .exactOptional(),
    balanceAvailabilityDurationUnit: z
      .enum(['day', 'week', 'month', 'year'])
      .meta({ description: 'Unit of time for the balance availability duration.' })
      .exactOptional(),
    balanceAvailabilityDurationModifier: z
      .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
      .meta({
        description:
          'Modifier for balance availability duration. startOfPeriod causes expiry at the start of the period, endOfPeriod at the end. noModification uses the exact duration from the credit date.',
      })
      .exactOptional(),
    balanceExpirationDate: z
      .string()
      .meta({
        description:
          'Fixed expiration date in dd/mm format. The balance expires when this date next appears in the calendar. Only one of balanceExpirationDate or balance availability duration fields can be used.',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of balance definition creation.' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last update.' })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of balance definition deletion (nullable).' })
      .exactOptional(),
  })
  .meta({ ref: 'balanceDefinition' })

export type BalanceDefinition = z.infer<typeof BalanceDefinitionSchema>

export const BalanceLimitSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the balance limit.' }).exactOptional(),
    balanceDefinitionId: z.uuid().meta({ description: 'Balance definition ID.' }).exactOptional(),
    transactionType: z
      .enum(['credit', 'debit'])
      .meta({ description: 'Specifies whether the limit applies to credit or debit transactions.' })
      .exactOptional(),
    constraintType: z
      .enum(['transaction', 'amount'])
      .meta({ description: 'Defines the type of constraint (transaction count or amount).' })
      .exactOptional(),
    durationValue: z
      .int()
      .meta({ description: 'Number of time units the balance limit applies to.' })
      .exactOptional(),
    durationUnit: z
      .enum(['hour', 'day', 'week', 'month', 'year'])
      .meta({ description: 'Time unit for the balance limit.' })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The maximum allowed value for the defined constraint.' })
      .exactOptional(),
    slidingSchedule: z
      .boolean()
      .meta({
        description: 'Indicates if the limit resets periodically based on a sliding schedule.',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the balance limit was created.' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last update to the balance limit.' })
      .exactOptional(),
  })
  .meta({ ref: 'balanceLimit' })

export type BalanceLimit = z.infer<typeof BalanceLimitSchema>

export const TransactionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier (UUID) of the transaction.' })
      .exactOptional(),
    amount: z.float32().meta({ description: 'The transaction amount.' }).exactOptional(),
    balance: z
      .float32()
      .meta({
        description:
          "The contact's total balance for this balance definition after the transaction was applied. Only returned when the transaction actually updated the balance (i.e. it was completed or auto-completed).",
      })
      .exactOptional(),
    transactionType: z
      .enum(['credit', 'debit'])
      .meta({ description: 'The type of the transaction.' })
      .exactOptional(),
    meta: z
      .any()
      .meta({ description: 'Optional metadata associated with the transaction.' })
      .exactOptional(),
    status: z
      .enum(['draft', 'completed', 'rejected', 'cancelled', 'expired'])
      .meta({ description: 'The current status of the transaction.' })
      .exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Unique identifier (UUID) of the associated loyalty program.' })
      .exactOptional(),
    balanceDefinitionId: z
      .uuid()
      .meta({ description: 'Unique identifier (UUID) of the associated balance definition.' })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the contact associated with the transaction.' })
      .exactOptional(),
    eventTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional timestamp indicating when the transaction event occurred (ISO 8601 format).',
      })
      .exactOptional(),
    rejectReason: z
      .string()
      .meta({ description: 'Reason for rejection if the transaction was declined (nullable).' })
      .exactOptional(),
    rejectedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the transaction was rejected (nullable).' })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiry date of the transaction (nullable).' })
      .exactOptional(),
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the transaction was completed (nullable).' })
      .exactOptional(),
    cancelledAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the transaction was canceled (nullable).' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the transaction was created.' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the transaction was last updated.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a transaction involving a balance, including status and timestamps.',
  })
  .meta({ ref: 'transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const LoyaltyProgramSchema = z
  .object({
    id: z.uuid().meta({ description: 'Loyalty Program unique identifier.' }).exactOptional(),
    name: z.string().meta({ description: 'Loyalty Program name.' }).exactOptional(),
    description: z.string().meta({ description: 'Loyalty Program description.' }).exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Loyalty Program metadata.' })
      .exactOptional(),
    state: z
      .enum(['inactive', 'active', 'draft'])
      .meta({ description: 'Current state of the loyalty program.' })
      .exactOptional(),
    subscriptionPoolId: z
      .uuid()
      .meta({ description: 'Loyalty Program subscription pool ID.' })
      .exactOptional(),
    subscriptionGeneratorId: z
      .uuid()
      .meta({ description: 'Loyalty Program subscription generator ID.' })
      .exactOptional(),
    pattern: z.string().meta({ description: 'Subscription code pattern.' }).exactOptional(),
    codeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of available subscription codes.' })
      .exactOptional(),
    documentId: z.uuid().meta({ description: 'Associated document identifier.' }).exactOptional(),
    birthdayAttribute: z
      .string()
      .meta({ description: 'Contact attribute name used for birthday tracking.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the loyalty program was created.' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the loyalty program was last modified.' })
      .exactOptional(),
  })
  .meta({ ref: 'loyaltyProgram' })

export type LoyaltyProgram = z.infer<typeof LoyaltyProgramSchema>

export const RedeemSchema = z
  .object({
    cancelledAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the redemption was cancelled' })
      .exactOptional(),
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the redemption was completed' })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the contact' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the redemption was created' })
      .exactOptional(),
    debitTransactionId: z
      .uuid()
      .meta({ description: 'Unique identifier for the debit transaction' })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the redemption expires' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the redemption' }).exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Unique identifier for the loyalty program' })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional metadata associated with the redemption' })
      .exactOptional(),
    rejectReason: z
      .string()
      .meta({ description: 'Reason for rejection if the redemption was rejected' })
      .exactOptional(),
    rejectedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the redemption was rejected' })
      .exactOptional(),
    rewardAttributionId: z
      .uuid()
      .meta({ description: 'Unique identifier for the reward attribution' })
      .exactOptional(),
    status: z.string().meta({ description: 'Current status of the redemption' }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the redemption was last updated' })
      .exactOptional(),
  })
  .meta({ ref: 'redeem' })

export type Redeem = z.infer<typeof RedeemSchema>

type NodeResponseType = {
  args?: NodeResponseType[]
  array?: NodeResponseType[]
  boolean?: boolean
  description?: string
  float?: number
  int?: number
  op?: string
  string?: string
}

export const NodeResponseSchema: z.ZodType<NodeResponseType> = z
  .object({
    args: z
      .array(z.lazy(() => NodeResponseSchema))
      .meta({ description: 'array[object]' })
      .exactOptional(),
    array: z
      .array(z.lazy(() => NodeResponseSchema))
      .meta({ description: 'Array values for rule definition' })
      .exactOptional(),
    boolean: z
      .boolean()
      .meta({ description: 'Boolean values for rule definition' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for rule definition' })
      .exactOptional(),
    float: z.float64().meta({ description: 'Float values for rule definition' }).exactOptional(),
    int: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'int64' })
      .exactOptional(),
    op: z.string().meta({ description: 'Operator selected for rule definition' }).exactOptional(),
    string: z.string().meta({ description: 'Boolean values for rule definition' }).exactOptional(),
  })
  .meta({ ref: 'nodeResponse' })

export type NodeResponse = z.infer<typeof NodeResponseSchema>

type ValueResponseType = {
  array?: ValueResponseType[]
  boolean?: boolean
  contactProperty?: string
  date?: string
  eventProperty?: string
  expression?: z.infer<typeof NodeResponseSchema>
  number?: number
  string?: string
}

export const ValueResponseSchema: z.ZodType<ValueResponseType> = z
  .object({
    array: z
      .array(z.lazy(() => ValueResponseSchema))
      .meta({ description: 'Array values to define the rule' })
      .exactOptional(),
    boolean: z
      .boolean()
      .meta({ description: 'Boolean values for rule definition' })
      .exactOptional(),
    contactProperty: z.string().meta({ description: 'string' }).exactOptional(),
    date: z.string().meta({ description: 'Selected date for rule definition' }).exactOptional(),
    eventProperty: z
      .string()
      .meta({ description: 'Selected event property for rule definition' })
      .exactOptional(),
    expression: NodeResponseSchema.meta({
      description: 'Created expression for rule definition',
    }).exactOptional(),
    number: z.float64().meta({ description: 'Boolean values for rule definition' }).exactOptional(),
    string: z.string().meta({ description: 'String values for rule definition' }).exactOptional(),
  })
  .meta({ ref: 'valueResponse' })

export type ValueResponse = z.infer<typeof ValueResponseSchema>

type RuleConditionResponseType = {
  and?: RuleConditionResponseType[]
  lhs?: z.infer<typeof ValueResponseSchema>
  op?: string
  or?: RuleConditionResponseType[]
  rhs?: z.infer<typeof ValueResponseSchema>
}

export const RuleConditionResponseSchema: z.ZodType<RuleConditionResponseType> = z
  .object({
    and: z
      .array(z.lazy(() => RuleConditionResponseSchema))
      .meta({ description: 'Metric to indicate AND between rules' })
      .exactOptional(),
    lhs: ValueResponseSchema.meta({ description: 'Condition of the rule' }).exactOptional(),
    op: z.string().meta({ description: 'Selected operator for the rule' }).exactOptional(),
    or: z
      .array(z.lazy(() => RuleConditionResponseSchema))
      .meta({ description: 'Metric to indicate OR between rules' })
      .exactOptional(),
    rhs: ValueResponseSchema.meta({ description: 'Action of the rule' }).exactOptional(),
  })
  .meta({ ref: 'ruleConditionResponse' })

export type RuleConditionResponse = z.infer<typeof RuleConditionResponseSchema>

export const TierGroupSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the tier group was created' })
      .exactOptional(),
    downgradeStrategy: z
      .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
      .default('real_time')
      .meta({
        description:
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Tier group unique identifier' }).exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Associated loyalty program Id' })
      .exactOptional(),
    name: z.string().meta({ description: 'Tier group name' }).exactOptional(),
    tierOrder: z
      .array(z.uuid())
      .meta({ description: 'Order of the tiers in the group in ascending order', examples: [[]] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the tier group was last updated' })
      .exactOptional(),
    upgradeStrategy: z
      .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
      .default('real_time')
      .meta({
        description:
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      })
      .exactOptional(),
    upgradeSchedule: z
      .object({
        strategy: z.string().meta({ description: 'Schedule strategy type.' }).exactOptional(),
        durationValue: z
          .int()
          .meta({ description: 'Duration value for the schedule.' })
          .exactOptional(),
        durationUnit: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({ description: 'Duration unit for the schedule.' })
          .exactOptional(),
        durationModifier: z
          .enum(['start_of_period', 'end_of_period'])
          .meta({ description: 'Modifier for the duration.' })
          .exactOptional(),
        scheduledDate: z
          .string()
          .meta({ description: 'Scheduled date in DD/MM format.' })
          .exactOptional(),
      })
      .meta({ description: 'Schedule configuration for tier upgrades.' })
      .exactOptional(),
    downgradeSchedule: z
      .object({
        strategy: z.string().meta({ description: 'Schedule strategy type.' }).exactOptional(),
        durationValue: z
          .int()
          .meta({ description: 'Duration value for the schedule.' })
          .exactOptional(),
        durationUnit: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({ description: 'Duration unit for the schedule.' })
          .exactOptional(),
        durationModifier: z
          .enum(['start_of_period', 'end_of_period'])
          .meta({ description: 'Modifier for the duration.' })
          .exactOptional(),
        scheduledDate: z
          .string()
          .meta({ description: 'Scheduled date in DD/MM format.' })
          .exactOptional(),
      })
      .meta({ description: 'Schedule configuration for tier downgrades.' })
      .exactOptional(),
  })
  .meta({ ref: 'tierGroup' })

export type TierGroup = z.infer<typeof TierGroupSchema>

export const TierSchema = z
  .object({
    accessConditions: z
      .array(
        z.object({
          balanceDefinitionId: z
            .uuid()
            .meta({ description: 'Balance definition identifier' })
            .exactOptional(),
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          minimumValue: z
            .int()
            .meta({ description: 'Minimum value required to access this tier' })
            .exactOptional(),
          updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .meta({ description: 'Conditions required to access this tier' })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    groupId: z.uuid().meta({ description: 'Associated group Id' }).exactOptional(),
    imageRef: z.string().meta({ description: 'Tier image reference' }).exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Associated loyalty program Id' })
      .exactOptional(),
    name: z.string().meta({ description: 'Tier name' }).exactOptional(),
    tierId: z.uuid().meta({ description: 'Tier id' }).exactOptional(),
    tierRewards: z
      .array(
        z.object({
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          rewardId: z
            .uuid()
            .meta({ description: 'Reward to be attributed on tier assignment' })
            .exactOptional(),
          updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .meta({ description: 'Rewards associated with this tier' })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'tier' })

export type Tier = z.infer<typeof TierSchema>

export const WalletPassInstallUrlSchema = z
  .object({
    url: z
      .url()
      .meta({
        description:
          'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
        examples: ['https://wallet.brevo.com/pass/eyJhbGciOiJ...'],
      }),
  })
  .meta({ ref: 'walletPassInstallUrl' })

export type WalletPassInstallUrl = z.infer<typeof WalletPassInstallUrlSchema>

export const WalletPassRedeemRequestSchema = z
  .object({
    amountSpent: z
      .float32()
      .meta({
        description:
          'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
        examples: [45.99],
      })
      .exactOptional(),
    customData: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
        examples: [{ register_id: 'POS-12', cashier: 'Alice' }],
      })
      .exactOptional(),
    eventTag: z
      .string()
      .meta({
        description:
          'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
        examples: ['Summer2026'],
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
        examples: ['Mall of America, Minneapolis'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'walletPassRedeemRequest' })

export type WalletPassRedeemRequest = z.infer<typeof WalletPassRedeemRequestSchema>

export const WalletPassRedeemResponseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'Human-readable confirmation message.',
        examples: ['Installation redeemed successfully'],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the scan/redemption was recorded.',
        examples: [true],
      }),
  })
  .meta({ ref: 'walletPassRedeemResponse' })

export type WalletPassRedeemResponse = z.infer<typeof WalletPassRedeemResponseSchema>

export const AutomationWorkflowDefinitionSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the automation' }),
    name: z.string().meta({ description: 'Name of the automation' }),
    description: z
      .string()
      .meta({ description: 'Internal description of the automation, when it has one' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Identifies the current content of the automation; `PUT /automation/workflows/{workflowId}` needs it',
      }),
    status: z
      .enum(['active', 'pause', 'inactive'])
      .meta({ description: 'active, pause, or inactive (a draft or a stopped automation)' }),
    editor: z
      .string()
      .meta({ description: 'Editor the automation was built with' })
      .exactOptional(),
    editor_url: z
      .string()
      .meta({
        description:
          'Link that opens the automation in the Brevo automation editor; left out when not available',
      })
      .exactOptional(),
    triggers: z
      .array(
        z.looseObject({
          id: z
            .int()
            .meta({
              description:
                "Trigger id. Send it back as the trigger's `id` in `PUT /automation/workflows/{workflowId}` to keep the trigger.",
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'Trigger type; `custom_event` for a custom event, whatever editor made it',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: 'Where the event comes from, for example custom' })
            .exactOptional(),
          reentry: z
            .object({
              allowed: z
                .boolean()
                .meta({ description: 'False: each contact runs the workflow at most once, ever' })
                .exactOptional(),
              delay: z
                .string()
                .meta({
                  description:
                    'Minimum time before a contact can enter again, ISO 8601; left out when none',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Whether a contact can enter the automation again. The same for every trigger of the workflow.',
            })
            .exactOptional(),
          event_name: z
            .string()
            .meta({ description: "custom_event only. The custom event's name." })
            .exactOptional(),
          lists: z
            .array(z.any())
            .meta({ description: 'Lists that start the automation, each `{"id", "name"}`' })
            .exactOptional(),
          segment: z.any().meta({ description: 'The segment `{"id", "name"}`' }).exactOptional(),
          schedule: z
            .any()
            .meta({
              description:
                'When the trigger runs, as written to `POST /automation/workflows` (day_of_week is ISO, 1=Monday ... 7=Sunday)',
            })
            .exactOptional(),
          attribute: z
            .string()
            .meta({ description: 'anniversary only. The date attribute.' })
            .exactOptional(),
          when: z
            .string()
            .meta({ description: 'anniversary only. same_day, before_the_date or after_the_date.' })
            .exactOptional(),
          offset: z
            .any()
            .meta({ description: 'anniversary only. `{"duration", "unit"}`.' })
            .exactOptional(),
          incomplete: z
            .boolean()
            .meta({
              description:
                'True when the trigger was saved in the editor without its required choice (a custom event with no event, a list trigger with no list). It starts nothing, and the workflow cannot be edited through the API until it is completed in the editor.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Entry triggers, each with `id`, `type`, `source` and `reentry` `{"allowed", "delay"}`, plus the trigger\'s settings with the same names as in `POST /automation/workflows`, when they are stored: `lists` [`{"id", "name"}`], `segment` `{"id", "name"}`, `schedule` `{"time", "timezone", "interval", "day_of_week", ...}`, `attribute`, `when` and `offset` `{"duration", "unit"}` for anniversary, `event_name` for a custom event. A custom event trigger has type `custom_event`, whatever editor made it. A setting that is not stored is left out.\n',
      }),
    steps: z
      .array(
        z.looseObject({
          id: z.int().meta({ description: 'Step id assigned by Brevo' }),
          type: z
            .string()
            .meta({
              description:
                'Step type. Besides the types `POST /automation/workflows` accepts, the read view returns the types set in the Brevo editor: wait_until_event, conditional_split, smart_split, send_whatsapp, send_push, notify_by_email, send_one_to_one_email, assign_user, update_company_attribute, create_task, create_deal, duplicate_deal, update_deal_attribute, and `other` for any other type. More types may be added.',
            }),
          next: z
            .int()
            .nullable()
            .meta({
              description:
                'Id of the step that runs after this one; null at the end of a path, and for a step that branches',
            }),
        }),
      )
      .meta({
        description:
          'Steps in path order, each with `id`, `type` and `next` (the following step id, or null). A delay reads back as `wait` `{"mode", "duration"}`; an email, SMS, WhatsApp or push message as `message` `{"channel", "template_id"}`, and an email `message` also has `template_name` and `subject`, the name and subject of the template the step sends (its copy; left out when the template is missing), and `source_template_id` when known. Conditions and splits carry their branches, and their own `next` is null. A `percentage_split` reads back both as `split.variants` and as a `percentage_split` object, in the shape create and update take. The settings of a step are in the object named after its type, with the same names as in `POST /automation/workflows`, when they are stored: `add_to_list` and `remove_from_list` `{"lists"}`, `update_contact_attribute` `{"attribute", "action", "type", "value", "index", "date_mode", "operation"}`, `call_webhook` `{"url", "include_contact_attributes", "include_event_data"}`, `send_sms` `{"sender", "content" or "template_id", "sms_type", "send_window", "event_data", ...}`, `send_email` `{"tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` next to its `message`, `blocklist_contact` `{"scope", "senders"}`, `delete_contact` `{}`, `start_another_workflow` `{"workflow_id", "step_id", "workflow_name", "step_name"}` and `go_to_step` `{"step"}`. Webhook auth and headers are never returned, and a webhook `url` reads back as its origin only (`https://host`): its path and query can hold a secret. A setting that is not stored is left out.\n',
      }),
  })
  .meta({
    description: 'An automation workflow as `GET /automation/workflows/{workflowId}` returns it',
  })
  .meta({ ref: 'automationWorkflowDefinition' })

export type AutomationWorkflowDefinition = z.infer<typeof AutomationWorkflowDefinitionSchema>

export const AutomationWorkflowEditableSchema = z
  .object({
    version: z
      .string()
      .meta({ description: "The workflow's current version, also inside `request`" }),
    request: z
      .any()
      .meta({
        description:
          "The body of `PUT /automation/workflows/{workflowId}`, with `version`, ready to edit. It keeps each send_email step's source `template_id`, so sending it back unchanged keeps the step's copy of the template.",
      }),
    templates: z
      .record(
        z.string(),
        z.object({
          template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The template the step sends (its copy)' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Left out when the template is missing' })
            .exactOptional(),
          subject: z
            .string()
            .meta({ description: 'Left out when the template is missing' })
            .exactOptional(),
          source_template_id: z
            .int()
            .meta({ description: 'The template it was copied from, when known' })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'For each send_email step, keyed by its id in `request`: the email it sends',
      }),
    unsupported: z
      .array(
        z.object({
          kind: z
            .string()
            .meta({ description: 'trigger, step, condition or workflow' })
            .exactOptional(),
          id: z.int().exactOptional(),
          type: z.string().exactOptional(),
          reason: z.string().exactOptional(),
        }),
      )
      .meta({
        description:
          'Parts of the workflow the API cannot express. When not empty, the workflow can only be edited in the Brevo automation editor.',
      }),
    preserved: z
      .object({
        conditions: z
          .array(
            z.object({
              kind: z.enum(['exit', 'reset']).exactOptional(),
              id: z.int().exactOptional(),
              type: z
                .string()
                .meta({ description: "The condition's stored event name" })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Exit and reset conditions of the workflow' })
          .exactOptional(),
        settings: z
          .array(
            z.object({
              path: z
                .string()
                .meta({
                  description: 'Path of the trigger or step in `request`, for example steps[2]',
                })
                .exactOptional(),
              id: z.int().exactOptional(),
              fields: z.array(z.string()).exactOptional(),
            }),
          )
          .meta({
            description:
              'For each trigger or step of `request`, the stored settings it does not show',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Stored settings that `request` does not show and that an update keeps',
      }),
  })
  .meta({
    description: 'An automation workflow as an editable body, returned with `format=request`',
  })
  .meta({ ref: 'automationWorkflowEditable' })

export type AutomationWorkflowEditable = z.infer<typeof AutomationWorkflowEditableSchema>

export const AutomationChannelMetricsSchema = z
  .object({
    sent: z
      .int()
      .meta({ examples: [1480] })
      .exactOptional(),
    delivered: z
      .int()
      .meta({ examples: [1461] })
      .exactOptional(),
    deliverability_rate: z
      .number()
      .nullable()
      .meta({ examples: [0.9872] })
      .exactOptional(),
    opens: z.int().nullable().exactOptional(),
    unique_opens: z.int().nullable().exactOptional(),
    open_rate: z
      .number()
      .nullable()
      .meta({ examples: [0.4127] })
      .exactOptional(),
    clicks: z.int().nullable().exactOptional(),
    unique_clicks: z.int().nullable().exactOptional(),
    click_through_rate: z.number().nullable().exactOptional(),
    click_to_open_rate: z.number().nullable().exactOptional(),
    soft_bounces: z.int().nullable().exactOptional(),
    hard_bounces: z.int().nullable().exactOptional(),
    unsubscribes: z.int().nullable().exactOptional(),
    unsubscribe_rate: z.number().nullable().exactOptional(),
    spam_complaints: z.int().nullable().exactOptional(),
    spam_complaint_rate: z.number().nullable().exactOptional(),
    untrackable_contacts: z
      .int()
      .nullable()
      .meta({ description: 'Contacts whose opens cannot be tracked (email only)' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
  })
  .meta({ ref: 'automationChannelMetrics' })

export type AutomationChannelMetrics = z.infer<typeof AutomationChannelMetricsSchema>

export const AutomationWorkflowMetricsSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the automation workflow', examples: [1271] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the automation workflow', examples: ['Welcome series'] })
      .exactOptional(),
    status: z
      .enum(['active', 'pause', 'inactive'])
      .meta({ description: 'Current status of the workflow', examples: ['active'] })
      .exactOptional(),
    date_range: z
      .object({
        period: z
          .string()
          .meta({
            description:
              'The `date_range` preset used, `custom` for `from_date` and `to_date`, or `all_time` when neither was given',
            examples: ['last_30_days'],
          })
          .exactOptional(),
        from: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Start of the range, UTC (`YYYY-MM-DDThh:mm:ssZ`). For `all_time`, 15 minutes before the workflow was created.',
          })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'End of the range, UTC. For a preset or `all_time`, when the request was served; for a `to_date` given as a date, 23:59:59 that day.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The date range the metrics cover' })
      .exactOptional(),
    throughput: z
      .object({
        started: z
          .int()
          .meta({ description: 'Contacts that started the workflow', examples: [1520] })
          .exactOptional(),
        finished: z
          .int()
          .meta({ description: 'Contacts that reached the end of the workflow', examples: [1302] })
          .exactOptional(),
        suspended: z
          .int()
          .meta({ description: 'Contacts that left the workflow before its end', examples: [12] })
          .exactOptional(),
        active_now: z
          .object({
            count: z
              .int()
              .meta({ examples: [206] })
              .exactOptional(),
            as_of: z.string().meta({ description: 'When the count was taken' }).exactOptional(),
          })
          .meta({ description: 'Contacts in the workflow when the request was served' })
          .exactOptional(),
        entry_breakdown: z
          .object({
            through_displayed_triggers: z.int().exactOptional(),
            through_deleted_triggers: z.int().exactOptional(),
          })
          .meta({
            description:
              'Contacts that started the workflow through the triggers it has now, and through triggers that were deleted since',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Contacts over the date range, except `active_now`, which is a snapshot',
      })
      .exactOptional(),
    conversions: z
      .object({
        currency: z
          .string()
          .meta({ description: 'Currency of `revenue`', examples: ['EUR'] })
          .exactOptional(),
        events: z
          .array(
            z.object({
              id: z.int().meta({ description: 'ID of the conversion event' }).exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Name of the conversion event',
                  examples: ['Order completed'],
                })
                .exactOptional(),
              count: z.int().meta({ description: 'Number of conversions' }).exactOptional(),
              revenue: z
                .number()
                .meta({ description: 'Revenue of the conversions' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Conversion events attributed to the workflow's message steps, each summed over the steps. `null` when the workflow has no conversion data, or conversion tracking is not enabled for the account.",
      })
      .exactOptional(),
    channels: z
      .record(z.string(), AutomationChannelMetricsSchema)
      .meta({
        description:
          'Message metrics summed per channel, keyed by channel (`email`, `sms`, `whatsapp`, `push`). Only the channels the workflow sends through are present.',
      })
      .exactOptional(),
    steps: z
      .array(
        z.object({
          id: z.int().meta({ description: 'ID of the step' }).exactOptional(),
          type: z
            .string()
            .meta({ description: 'Type of the step', examples: ['send_email'] })
            .exactOptional(),
          channel: z
            .string()
            .nullable()
            .meta({
              description:
                'Channel of a message step (`email`, `sms`, `whatsapp` or `push`), `null` otherwise',
            })
            .exactOptional(),
          contacts: z
            .int()
            .meta({ description: 'Contacts that went through the step over the date range' })
            .exactOptional(),
          metrics: AutomationChannelMetricsSchema.nullable()
            .meta({ description: 'Message metrics of a message step, `null` otherwise' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Only with `include=steps`. Every step of the workflow, in order.' })
      .exactOptional(),
  })
  .meta({ ref: 'automationWorkflowMetrics' })

export type AutomationWorkflowMetrics = z.infer<typeof AutomationWorkflowMetricsSchema>

export const GetExtendedCampaignOverviewSchema = z
  .intersection(
    z.object({
      attachmentFile: z
        .string()
        .meta({
          description:
            'Url of the attachment file. Only available if the campaign has an attachment.',
          examples: ['http://mydomain.com/campaign/attachment/file.pdf'],
        })
        .exactOptional(),
      abTesting: z
        .boolean()
        .meta({
          description:
            'Status of A/B Test for the campaign. abTesting = false means it is disabled, & abTesting = true means it is enabled.',
          examples: [true],
        })
        .exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the campaign', examples: [12] }),
      name: z
        .string()
        .meta({ description: 'Name of the campaign', examples: ['EN - Sales Summer 2017'] }),
      previewText: z
        .string()
        .meta({
          description: 'Preview text or preheader of the email campaign',
          examples: ['Thanks for your order!'],
        })
        .exactOptional(),
      scheduledAt: z
        .string()
        .meta({
          description: 'UTC date-time on which campaign is scheduled (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-06-01T12:30:00Z'],
        })
        .exactOptional(),
      sendAtBestTime: z
        .boolean()
        .meta({
          description:
            'It is true if you have chosen to send your campaign at best time, otherwise it is false',
          examples: [true],
        })
        .exactOptional(),
      splitRule: z
        .int()
        .meta({
          description:
            'The size of your ab-test groups. Only available if `abTesting` flag of the campaign is `true`',
          examples: [25],
        })
        .exactOptional(),
      status: z
        .enum([
          'draft',
          'sent',
          'archive',
          'queued',
          'suspended',
          'in_process',
          'in_review',
          'cancelling',
          'cancelled',
        ])
        .meta({ description: 'Status of the campaign', examples: ['sent'] }),
      subject: z
        .string()
        .meta({
          description:
            'Subject of the campaign. Only available if `abTesting` flag of the campaign is `false`',
          examples: ['20% OFF for 2017 Summer Sales'],
        })
        .exactOptional(),
      subjectA: z
        .string()
        .meta({
          description:
            'Subject A of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
          examples: ['Discover the New Collection!'],
        })
        .exactOptional(),
      subjectB: z
        .string()
        .meta({
          description:
            'Subject B of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
          examples: ['Want to discover the New Collection?'],
        })
        .exactOptional(),
      type: z
        .enum(['classic', 'trigger'])
        .meta({ description: 'Type of campaign', examples: ['classic'] }),
      winnerCriteria: z
        .string()
        .meta({
          description:
            'Criteria for the winning version. Only available if `abTesting` flag of the campaign is `true`',
          examples: ['open'],
        })
        .exactOptional(),
      winnerDelay: z
        .int()
        .meta({
          description:
            'The duration of the test in hours at the end of which the winning version will be sent. Only available if `abTesting` flag of the campaign is `true`',
          examples: [50],
        })
        .exactOptional(),
    }),
    z.object({
      attachmentUrl: z
        .string()
        .meta({
          description:
            'URL of the attachment file associated with the campaign. Empty string if no attachment is present.',
          examples: ['https://attachment.domain.com/file.pdf'],
        })
        .exactOptional(),
      createdAt: z
        .string()
        .meta({
          description: 'Creation UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-05-01T12:30:00Z'],
        }),
      emailExpirationDate: z
        .object({
          duration: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Duration of the email expiry', examples: [30] })
            .exactOptional(),
          unit: z
            .enum(['days', 'weeks', 'months'])
            .meta({ description: 'Unit of the duration', examples: ['weeks'] })
            .exactOptional(),
        })
        .meta({
          description:
            'Expiration date configuration for the email campaign, if set. Contains the duration and unit of the email expiry.',
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({ description: 'Footer of the campaign', examples: ['[DEFAULT_FOOTER]'] }),
      header: z
        .string()
        .meta({ description: 'Header of the campaign', examples: ['[DEFAULT_HEADER]'] }),
      htmlContent: z
        .string()
        .meta({
          description: 'HTML content of the campaign',
          examples: ['This is my HTML Content'],
        }),
      inlineImageActivation: z
        .boolean()
        .meta({
          description:
            'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email.',
          examples: [true],
        })
        .exactOptional(),
      mirrorActive: z
        .boolean()
        .meta({
          description:
            'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
          examples: [true],
        })
        .exactOptional(),
      modifiedAt: z
        .string()
        .meta({
          description:
            'UTC date-time of last modification of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-05-01T12:30:00Z'],
        }),
      recurring: z
        .boolean()
        .meta({
          description:
            'FOR TRIGGER ONLY ! Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times',
          examples: [true],
        })
        .exactOptional(),
      replyTo: z
        .email()
        .meta({
          description: 'Email defined as the "Reply to" of the campaign',
          examples: ['replyto@domain.com'],
        }),
      returnBounce: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Total number of non-delivered campaigns for a particular campaign id.',
          examples: [5],
        })
        .exactOptional(),
      sender: z.object({
        email: z
          .email()
          .meta({
            description: 'Sender email of the campaign',
            examples: ['marketing@mycompany.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Sender id of the campaign', examples: [43] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Sender name of the campaign', examples: ['Marketing'] })
          .exactOptional(),
      }),
      sentDate: z
        .string()
        .meta({
          description:
            "Sent UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if 'status' of the campaign is 'sent'",
          examples: ['2018-12-01T16:30:00Z'],
        })
        .exactOptional(),
      shareLink: z
        .string()
        .meta({
          description:
            'Link to share the campaign on social media. For trigger campaigns, this returns a descriptive message instead of a URL. For classic campaigns that have not been sent, this also returns a descriptive message.',
          examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'List of tags of the campaign', examples: [['tag1', 'tag2']] })
        .exactOptional(),
      testSent: z
        .boolean()
        .meta({
          description:
            'Retrieved the status of test email sending. (true=Test email has been sent  false=Test email has not been sent)',
          examples: [true],
        }),
      toField: z
        .string()
        .meta({
          description: 'Customisation of the "to" field of the campaign',
          examples: ['{FNAME} {LNAME}'],
        })
        .exactOptional(),
      utmCampaignValue: z
        .string()
        .meta({
          description:
            "The utm_campaign value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the campaign name if neither is configured. Only returned when UTM tracking is enabled on the campaign.",
          examples: ['NL_05_2017'],
        })
        .exactOptional(),
      utmContent: z
        .string()
        .meta({
          description:
            "The utm_content value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
          examples: ['hero_button'],
        })
        .exactOptional(),
      utmID: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "Legacy numeric utm_id value applied to the campaign's tracking links. Present only when UTM tracking is enabled on the campaign and the resolved utm_id is numeric (typically the campaign's ID). For customer-supplied non-numeric values (for example `promo_042`), read `utmId` (string) instead. Kept for backward compatibility.",
          examples: [10],
        })
        .exactOptional(),
      utmId: z
        .string()
        .meta({
          description:
            "The utm_id value applied to the campaign's tracking links, returned verbatim as a string. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels. Preferred field for new consumers — covers both numeric IDs and customer-supplied non-numeric strings.",
          examples: ['promo_042'],
        })
        .exactOptional(),
      utmMedium: z
        .string()
        .meta({
          description:
            "The utm_medium value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the default `email` if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
          examples: ['email'],
        })
        .exactOptional(),
      utmSource: z
        .string()
        .meta({
          description:
            "The utm_source value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the account default (`brevo` or `sendinblue`) if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
          examples: ['brevo'],
        })
        .exactOptional(),
      utmTerm: z
        .string()
        .meta({
          description:
            "The utm_term value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
          examples: ['summer_sale'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'getExtendedCampaignOverview' })

export type GetExtendedCampaignOverview = z.infer<typeof GetExtendedCampaignOverviewSchema>

export const GetCampaignRecipientsSchema = z
  .object({
    excludedSegments: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Segment ID excluded from the campaign', examples: [14] }),
      )
      .meta({ description: 'Segment IDs excluded from the campaign' })
      .exactOptional(),
    exclusionLists: z.array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'List IDs excluded of the campaign', examples: [13] }),
    ),
    lists: z.array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'List IDs included in the campaign', examples: [21] }),
    ),
    segments: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Segment ID included in the campaign', examples: [23] }),
      )
      .meta({ description: 'Segment IDs included in the campaign' })
      .exactOptional(),
  })
  .meta({ ref: 'getCampaignRecipients' })

export type GetCampaignRecipients = z.infer<typeof GetCampaignRecipientsSchema>

export const GetDeviceBrowserStatsSchema = z
  .object({
    clickers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of total clicks for the campaign using the particular browser',
        examples: [2665],
      }),
    uniqueClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of unique clicks for the campaign using the particular browser',
        examples: [2300],
      }),
    uniqueViews: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of unique openings for the campaign using the particular browser',
        examples: [7779],
      }),
    viewed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of openings for the campaign using the particular browser',
        examples: [8999],
      }),
  })
  .meta({ ref: 'getDeviceBrowserStats' })

export type GetDeviceBrowserStats = z.infer<typeof GetDeviceBrowserStatsSchema>

export const GetExtendedCampaignStatsSchema = z
  .object({
    campaignStats: z
      .array(GetCampaignStatsSchema)
      .meta({ description: 'List-wise statistics of the campaign.' }),
    globalStats: GetCampaignStatsSchema.meta({ description: 'Overall statistics of the campaign' }),
    linksStats: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`.',
        examples: [{ 'http://example.abc.com': 7, 'http://example.domain.com': 10 }],
      }),
    mirrorClick: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of clicks on mirror link', examples: [120] }),
    remaining: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of remaining emails to send', examples: [1000] }),
    statsByBrowser: z
      .record(z.string(), GetDeviceBrowserStatsSchema)
      .meta({
        description:
          'Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`.',
      })
      .exactOptional(),
    statsByDevice: z
      .object({
        desktop: z
          .record(z.string(), GetDeviceBrowserStatsSchema)
          .meta({ description: 'Statistics of the campaign on the basis of desktop devices' })
          .exactOptional(),
        mobile: z
          .record(z.string(), GetDeviceBrowserStatsSchema)
          .meta({ description: 'Statistics of the campaign on the basis of mobile devices' })
          .exactOptional(),
        tablet: z
          .record(z.string(), GetDeviceBrowserStatsSchema)
          .meta({ description: 'Statistics of the campaign on the basis of tablet devices' })
          .exactOptional(),
        unknown: z
          .record(z.string(), GetDeviceBrowserStatsSchema)
          .meta({ description: 'Statistics of the campaign on the basis of unknown devices' })
          .exactOptional(),
      })
      .exactOptional(),
    statsByDomain: z
      .record(z.string(), GetCampaignStatsSchema)
      .meta({
        description:
          'Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'getExtendedCampaignStats' })

export type GetExtendedCampaignStats = z.infer<typeof GetExtendedCampaignStatsSchema>

export const AbTestVersionClicksSchema = z
  .array(
    z.object({
      clickRate: z
        .string()
        .meta({
          description: 'Percentage of clicks of link with respect to total clicks',
          examples: ['40%'],
        }),
      clicksCount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of times a link is clicked', examples: [3] }),
      link: z
        .string()
        .meta({ description: 'URL of the link', examples: ['https://facbook.com/versionA'] }),
    }),
  )
  .meta({ description: 'Information on clicked links for a particular version' })
  .meta({ ref: 'abTestVersionClicks' })

export type AbTestVersionClicks = z.infer<typeof AbTestVersionClicksSchema>

export const AbTestVersionStatsSchema = z
  .object({
    'Version A': z
      .string()
      .meta({ description: 'percentage of an event for version A', examples: ['50%'] }),
    'Version B': z
      .string()
      .meta({ description: 'percentage of an event for version B', examples: ['50%'] }),
  })
  .meta({ description: 'Percentage of a particular event for both versions' })
  .meta({ ref: 'abTestVersionStats' })

export type AbTestVersionStats = z.infer<typeof AbTestVersionStatsSchema>

export const SendReportSchema = z
  .object({
    email: z
      .object({
        body: z
          .string()
          .meta({
            description: 'Custom text message to be presented in the report email.',
            examples: ['Please find attached the report of our last email campaign.'],
          }),
        to: z
          .array(
            z
              .email()
              .meta({
                description: 'Email address of the recipient',
                examples: ['jim.suehan@example.com'],
              }),
          )
          .meta({ description: 'Email addresses of the recipients' }),
      })
      .meta({ description: 'Custom attributes for the report email.' }),
    language: z
      .enum(['fr', 'es', 'pt', 'it', 'de', 'en'])
      .default('fr')
      .meta({
        description: 'Language of email content for campaign report sending.',
        examples: ['en'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'sendReport' })

export type SendReport = z.infer<typeof SendReportSchema>

export const SendTestEmailSchema = z
  .object({
    emailTo: z
      .array(
        z
          .email()
          .meta({
            description: 'Email addres of the recipient',
            examples: ['helen.jurger@example.com'],
          }),
      )
      .meta({
        description:
          'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'sendTestEmail' })

export type SendTestEmail = z.infer<typeof SendTestEmailSchema>

export const PostSendFailedSchema = z
  .object({
    blackListedEmails: z
      .array(
        z
          .email()
          .meta({
            description:
              "Email addresses which are blacklisted. ONLY FOR email-campign's sendTest OR smtp-template's sendTest api's.",
            examples: ['jeff.dean@example.com, jim.sue@example.com'],
          }),
      )
      .exactOptional(),
    code: z.string().meta({ description: 'Response code', examples: ['invalid_parameter'] }),
    message: z
      .string()
      .meta({
        description: 'Response message',
        examples: ['The email could not be sent to all recipients'],
      }),
    unexistingEmails: z
      .array(
        z
          .email()
          .meta({
            description:
              'Email addresses you tried to sent an email to, but not existing in your contacts',
            examples: ['matthew.dow@example.com, elisa.carrely@example.com'],
          }),
      )
      .exactOptional(),
    withoutListEmails: z
      .array(
        z
          .email()
          .meta({
            description: 'Email addresses you sent an email to, without a contact list',
            examples: ['jeff.dean@example.com, jim.sue@example.com'],
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'postSendFailed' })

export type PostSendFailed = z.infer<typeof PostSendFailedSchema>

export const UpdateCampaignStatusSchema = z
  .object({
    status: z
      .enum([
        'suspended',
        'archive',
        'darchive',
        'sent',
        'queued',
        'replicate',
        'replicateTemplate',
        'cancel',
        'draft',
      ])
      .meta({
        description:
          'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Status of the campaign', examples: ['sent'] })
  .meta({ ref: 'updateCampaignStatus' })

export type UpdateCampaignStatus = z.infer<typeof UpdateCampaignStatusSchema>

export const GetSmsCampaignOverviewSchema = z
  .object({
    content: z
      .string()
      .meta({
        description: 'Content of the SMS Campaign',
        examples: ['Visit our Store and get some discount !'],
      }),
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-06-01T12:30:00Z'],
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the SMS Campaign', examples: [2] }),
    modifiedAt: z
      .string()
      .meta({
        description:
          'UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-01T12:30:00Z'],
      }),
    name: z.string().meta({ description: 'Name of the SMS Campaign', examples: ['PROMO CODE'] }),
    organisationPrefix: z
      .string()
      .meta({
        description:
          'A recognizable prefix added as the Brand Name before the message content. Empty string if not set.',
        examples: ['MyCompany'],
      })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled.',
        examples: ['2017-06-01T12:30:00Z'],
      })
      .exactOptional(),
    sender: z.string().meta({ description: 'Sender of the SMS Campaign', examples: ['MyCompany'] }),
    sentDate: z
      .string()
      .meta({
        description:
          "UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'.",
        examples: ['2017-06-01T12:30:00Z'],
      })
      .exactOptional(),
    status: z
      .enum(['draft', 'sent', 'archive', 'queued', 'suspended', 'inProcess'])
      .meta({ description: 'Status of the SMS Campaign', examples: ['draft'] }),
    unsubscribeInstruction: z
      .string()
      .meta({
        description:
          'Instructions to unsubscribe from future communications. Empty string if not set.',
        examples: ['send Stop if you want to unsubscribe.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'getSmsCampaignOverview' })

export type GetSmsCampaignOverview = z.infer<typeof GetSmsCampaignOverviewSchema>

export const GetSmsCampaignStatsSchema = z
  .object({
    answered: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of replies to the SMS', examples: [2] }),
    delivered: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of delivered SMS', examples: [2987] }),
    hardBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of hardbounced SMS', examples: [1] }),
    processing: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of processing SMS', examples: [0] }),
    sent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of sent SMS', examples: [3000] }),
    softBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of softbounced SMS', examples: [3] }),
    unsubscriptions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unsubscription SMS', examples: [3] }),
  })
  .meta({ ref: 'getSmsCampaignStats' })

export type GetSmsCampaignStats = z.infer<typeof GetSmsCampaignStatsSchema>

export const WhatsappCampStatsSchema = z
  .object({
    delivered: z.int().meta({ examples: [3] }),
    notSent: z.int().meta({ examples: [4] }),
    read: z.int().meta({ examples: [2] }),
    sent: z.int().meta({ examples: [3] }),
    unsubscribe: z.int().meta({ examples: [0] }),
  })
  .meta({ ref: 'WhatsappCampStats' })

export type WhatsappCampStats = z.infer<typeof WhatsappCampStatsSchema>

export const VariablesItemsSchema = z
  .object({
    datatype: z
      .string()
      .meta({ examples: ['text'] })
      .exactOptional(),
    default: z
      .string()
      .meta({ examples: ['INVALID_HEADER'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['FIRSTNAME'] })
      .exactOptional(),
  })
  .meta({ ref: 'variablesItems' })

export type VariablesItems = z.infer<typeof VariablesItemsSchema>

export const CompanySchema = z
  .object({
    attributes: z
      .object({})
      .meta({
        description: 'Company attributes with values',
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
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique company id', examples: ['629475917295261d9b1f4403'] })
      .exactOptional(),
    linkedContactsIds: z
      .array(z.int())
      .meta({
        description: 'Contact ids for contacts linked to this company',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
    linkedDealsIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids for deals linked to this company',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Company Details' })
  .meta({ ref: 'Company' })

export type Company = z.infer<typeof CompanySchema>

export const DealSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique deal id', examples: ['629475917295261d9b1f4403'] })
      .exactOptional(),
    attributes: z
      .object({})
      .meta({
        description: 'Deal attributes with values',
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
      })
      .exactOptional(),
    linkedContactsIds: z
      .array(z.int())
      .meta({ description: 'Contact ids for contacts linked to this deal', examples: [[1, 2, 3]] })
      .exactOptional(),
    linkedCompaniesIds: z
      .array(z.string())
      .meta({
        description: 'Companies ids for companies linked to this deal',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Deal Details' })
  .meta({ ref: 'Deal' })

export type Deal = z.infer<typeof DealSchema>

export const FileDataSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique file id', examples: ['61a5ce58c5d4795761045991'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of uploaded file', examples: ['example.png'] })
      .exactOptional(),
    authorId: z
      .string()
      .meta({
        description: 'Account id of user which created the file',
        examples: ['61a5ce58c5d4795761045991'],
      })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contact id of contact on which file is uploaded', examples: [1] })
      .exactOptional(),
    dealId: z
      .string()
      .meta({ description: 'Deal id linked to a file', examples: ['61a5ce58c5d4795761045991'] })
      .exactOptional(),
    companyId: z
      .string()
      .meta({ description: 'Company id linked to a file', examples: ['61a5ce58c5d4795761045991'] })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size of file in bytes', examples: [10] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'File created date/time', examples: ['2017-05-01T17:05:03.000Z'] })
      .exactOptional(),
  })
  .meta({ description: 'File data that is uploaded' })
  .meta({ ref: 'FileData' })

export type FileData = z.infer<typeof FileDataSchema>

export const NoteSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique note Id', examples: ['61a5cd07ca1347c82306ad09'] })
      .exactOptional(),
    text: z
      .string()
      .min(1)
      .max(10000)
      .meta({
        description:
          'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
        examples: [
          '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
        ],
      }),
    contactIds: z
      .array(z.int())
      .meta({ description: 'Contact ids linked to a note', examples: [[247, 1, 2]] })
      .exactOptional(),
    companyIds: z
      .array(z.string())
      .meta({
        description: 'Company ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      })
      .exactOptional(),
    dealIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      })
      .exactOptional(),
    authorId: z
      .object({})
      .meta({
        description: 'Account details of user which created the note',
        examples: [
          {
            email: 'johndoe@example.com',
            id: '61a5ce58y5d4795761045991',
            locale: 'en_GB',
            name: { fullName: 'John Doe' },
            timezone: 'Asia/Kolkata',
          },
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Note created date/time', examples: ['2017-05-01T17:05:03.000Z'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Note updated date/time', examples: ['2017-05-01T17:05:03.000Z'] })
      .exactOptional(),
  })
  .meta({ description: 'Note Details' })
  .meta({ ref: 'Note' })

export type Note = z.infer<typeof NoteSchema>

export const NoteDataSchema = z
  .object({
    companyIds: z
      .array(z.string())
      .meta({
        description: 'Company Ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      })
      .exactOptional(),
    contactIds: z
      .array(z.int())
      .meta({ description: 'Contact Ids linked to a note', examples: [[247, 1, 2]] })
      .exactOptional(),
    dealIds: z
      .array(z.string())
      .meta({
        description: 'Deal Ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      })
      .exactOptional(),
    text: z
      .string()
      .min(1)
      .max(10000)
      .meta({
        description:
          'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
        examples: [
          '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
        ],
      }),
  })
  .meta({ description: 'Note data to be saved' })
  .meta({ ref: 'NoteData' })

export type NoteData = z.infer<typeof NoteDataSchema>

export const PipelineSchema = z
  .object({
    pipeline: z
      .string()
      .meta({ description: 'Pipeline id', examples: ['5ea675e3da0dd085acaea610'] })
      .exactOptional(),
    pipeline_name: z
      .string()
      .meta({ description: 'Pipeline Name', examples: ['Sales Pipeline'] })
      .exactOptional(),
    stages: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Stage id', examples: ['9e577ff7-8e42-4ab3-be26-2b5e01b42518'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Stage name', examples: ['New'] })
              .exactOptional(),
          })
          .meta({ description: 'Stage details' }),
      )
      .meta({ description: 'List of pipeline stages' })
      .exactOptional(),
  })
  .meta({ description: 'Pipeline details with stages' })
  .meta({ ref: 'Pipeline' })

export type Pipeline = z.infer<typeof PipelineSchema>

export const PipelinesSchema = z
  .array(PipelineSchema)
  .meta({ description: 'List of pipeline' })
  .meta({ ref: 'Pipelines' })

export type Pipelines = z.infer<typeof PipelinesSchema>

export const TaskSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique task id', examples: ['61a5cd07ca1347c82306ad06'] })
      .exactOptional(),
    taskTypeId: z
      .string()
      .meta({
        description: 'Id for type of task e.g Call / Email / Meeting etc.',
        examples: ['61a5cd07ca1347c82306ad09'],
      }),
    name: z.string().meta({ description: 'Name of task', examples: ['Task: Connect with client'] }),
    companiesIds: z
      .array(z.string())
      .meta({
        description: 'Companies ids for companies a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    dealsIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids for deals a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    contactsIds: z
      .array(z.int())
      .meta({ description: 'Contact ids for contacts linked to this task', examples: [[1, 2, 3]] })
      .exactOptional(),
    assignToId: z
      .string()
      .meta({
        description: 'Account id of the user assigned to this task',
        examples: ['5faab4b7f195bb3c4c31e62a'],
      })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task due date and time', examples: ['2021-11-01T17:44:54.668Z'] }),
    notes: z
      .string()
      .meta({
        description: 'Notes added to a task',
        examples: ['In communication with client for resolution of queries.'],
      })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Whether the task is marked as done', examples: [false] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task creation date/time', examples: ['2021-11-01T17:44:54.668Z'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task last update date/time', examples: ['2021-11-01T17:44:54.668Z'] })
      .exactOptional(),
  })
  .meta({ description: 'Task Details' })
  .meta({ ref: 'Task' })

export type Task = z.infer<typeof TaskSchema>

export const TaskReminderSchema = z
  .object({
    types: z
      .array(z.enum(['email', 'push']))
      .meta({ description: 'Type of task reminder e.g email, push', examples: [['email']] }),
    unit: z
      .enum(['minutes', 'hours', 'weeks', 'days'])
      .meta({ description: 'Unit of time before reminder is to be sent' }),
    value: z
      .int()
      .meta({ description: 'Value of time unit before reminder is to be sent', examples: [10] }),
  })
  .meta({ description: 'Task reminder date/time for a task' })
  .meta({ ref: 'TaskReminder' })

export type TaskReminder = z.infer<typeof TaskReminderSchema>

export const GetSmtpTemplateOverviewSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-01T12:30:00Z'],
      }),
    doiTemplate: z
      .boolean()
      .meta({
        description:
          'It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call.',
        examples: [false],
      })
      .exactOptional(),
    htmlContent: z
      .string()
      .meta({
        description: 'HTML content of the template',
        examples: ['Your order n°xxxxx has been confirmed. Thanks for your purchase.'],
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the template', examples: [4] }),
    isActive: z
      .boolean()
      .meta({ description: 'Status of template (true=active, false=inactive)', examples: [true] }),
    modifiedAt: z
      .string()
      .meta({
        description: 'Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-12T12:30:00Z'],
      }),
    name: z
      .string()
      .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] }),
    replyTo: z
      .email()
      .meta({
        description: 'Email defined as the "Reply to" for the template',
        examples: ['replyto@domain.com'],
      }),
    sender: z.object({
      email: z
        .email()
        .meta({ description: 'From email for the template', examples: ['contact@myshop.fr'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Sender id of the template', examples: [43] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Sender name for the template', examples: ['Mary from MyShop'] })
        .exactOptional(),
    }),
    subject: z
      .string()
      .meta({ description: 'Subject of the template', examples: ['Thanks for your order !'] }),
    tag: z.string().meta({ description: 'Tag of the template', examples: ['sports'] }),
    testSent: z
      .boolean()
      .meta({
        description:
          'Status of test sending for the template (true=test email has been sent, false=test email has not been sent)',
        examples: [true],
      }),
    toField: z
      .string()
      .meta({
        description: 'Customisation of the "to" field for the template',
        examples: ['{FIRSTNAME} {LASTNAME}'],
      }),
    customTemplateId: z
      .string()
      .meta({
        description:
          'Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID.',
        examples: ['my-custom-template-001'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'getSmtpTemplateOverview' })

export type GetSmtpTemplateOverview = z.infer<typeof GetSmtpTemplateOverviewSchema>

export const SendTransacSmsSchema = z
  .intersection(
    z.object({
      organisationPrefix: z
        .string()
        .meta({
          description:
            'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
          examples: ['MyCompany'],
        })
        .exactOptional(),
      recipient: z
        .string()
        .meta({
          description:
            "Mobile number to send SMS with the country code. Must contain between 6 and 15 digits, optionally prefixed with '+'.\n",
          examples: ['33689965433'],
        }),
      sender: z
        .string()
        .max(15)
        .meta({
          description:
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters.** Alphanumeric sender names (up to 11 characters) must contain only letters and digits. Numeric sender names (12-15 characters) must contain only digits.\n',
          examples: ['MyShop'],
        }),
      tag: z
        .xor([z.string(), z.array(z.string()).max(10)])
        .meta({
          description:
            'Tag of the message. Can be a single string or an array of strings (maximum 10 tags). Each tag must be a non-empty string.\n',
          examples: ['accountValidation'],
        })
        .exactOptional(),
      type: z
        .enum(['transactional', 'marketing'])
        .default('transactional')
        .meta({
          description:
            'Type of the SMS. Marketing SMS messages are those sent typically with marketing content. Transactional SMS messages are sent to individuals and are triggered in response to some action, such as a sign-up, purchase, etc.',
          examples: ['marketing'],
        })
        .exactOptional(),
      unicodeEnabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          examples: [true],
        })
        .exactOptional(),
      webUrl: z
        .url()
        .meta({
          description: 'Webhook to call for each event triggered by the message (delivered etc.)',
          examples: ['http://requestb.in/173lyyx1'],
        })
        .exactOptional(),
      params: z
        .record(z.string(), z.any())
        .meta({
          description:
            'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}. These are the placeholder variables in the template that will be replaced with the corresponding values passed in the params object. Applicable only if `templateId` is used.',
          examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
        })
        .exactOptional(),
    }),
    z.xor([
      z
        .object({
          templateId: z
            .int()
            .meta({
              description:
                "Template ID to send SMS with the template. When provided, overrides the content parameter. Mandatory if 'content' is not passed.",
              examples: [123],
            }),
          content: z.any().exactOptional(),
        })
        .meta({ description: 'Send SMS using a template ID.' }),
      z
        .object({
          content: z
            .string()
            .meta({
              description:
                "Content of the message. If more than **160 characters** long, will be sent as multiple text messages. Mandatory if 'templateId' is not passed, ignored if 'templateId' is passed.\n",
              examples: ['Enter this code:CCJJG8 to validate your account'],
            }),
          templateId: z.any().exactOptional(),
        })
        .meta({ description: 'Send SMS using direct content.' }),
    ]),
  )
  .meta({ ref: 'sendTransacSms' })

export type SendTransacSms = z.infer<typeof SendTransacSmsSchema>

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
        z.object({
          code: z
            .enum([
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
            ])
            .meta({
              description: 'Error code displayed in case of a failure',
              examples: ['method_not_allowed'],
            }),
          message: z
            .string()
            .meta({
              description: 'Readable message associated to the failure',
              examples: ['POST Method is not allowed on this path'],
            }),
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
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the object created', examples: [5] }),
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
        z.object({
          processId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Id of the process created', examples: [78] }),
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
