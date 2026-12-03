import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorModelSchema = z.object({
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

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const GetSsoTokenSchema = z.object({
  token: z
    .string()
    .meta({
      description: 'Session token, it will remain valid for 15 days.',
      examples: ['ede520dxxxxxxxxxxxx76d631fba2'],
    }),
})

export type GetSsoToken = z.infer<typeof GetSsoTokenSchema>

export const CustomRoleRequestSchema = z.object({
  name: z
    .string()
    .max(256)
    .meta({
      description: 'Name of the role. Must be unique in the organization.',
      examples: ['Campaign manager'],
    }),
  all_features_access: z
    .boolean()
    .meta({
      description:
        'Grant every feature available to the organization. When `true`, `privileges` is ignored.',
      examples: [false],
    })
    .exactOptional(),
  privileges: z
    .array(
      z.object({
        feature: z.string().meta({ examples: ['email_campaigns'] }),
        permissions: z.array(z.string().meta({ examples: ['create_edit_delete'] })),
      }),
    )
    .meta({
      description:
        'Feature permissions of the role. Required when `all_features_access` is `false`. Features and permissions are the same as for inviting a user.',
    })
    .exactOptional(),
})

export type CustomRoleRequest = z.infer<typeof CustomRoleRequestSchema>

export const InviteuserSchema = z.object({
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

export type Inviteuser = z.infer<typeof InviteuserSchema>

export const GetWebhookSchema = z.object({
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

export type ConsentGroupItem = z.infer<typeof ConsentGroupItemSchema>

export const GetContactDetailsSchema = z.object({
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
      description: 'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
      examples: [false],
    }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the contact for which you requested the details', examples: [32] }),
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

export type GetContactDetails = z.infer<typeof GetContactDetailsSchema>

export const GetContactsSchema = z.object({
  contacts: z.array(GetContactDetailsSchema),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of contacts', examples: [17655] }),
})

export type GetContacts = z.infer<typeof GetContactsSchema>

export const ContactErrorModelSchema = z.object({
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

export type ContactErrorModel = z.infer<typeof ContactErrorModelSchema>

export const GetFolderSchema = z.object({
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

export type GetFolder = z.infer<typeof GetFolderSchema>

export const CreateUpdateFolderSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the folder', examples: ['Wordpress Contacts'] })
    .exactOptional(),
})

export type CreateUpdateFolder = z.infer<typeof CreateUpdateFolderSchema>

export const GetListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the list', examples: [23] }),
  name: z.string().meta({ description: 'Name of the list', examples: ['Magento Customers - EN'] }),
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

export type GetList = z.infer<typeof GetListSchema>

export const GetCampaignStatsSchema = z.object({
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

export type GetCampaignStats = z.infer<typeof GetCampaignStatsSchema>

export const PostContactInfoSchema = z.object({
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

export type ConversationsMessage = z.infer<typeof ConversationsMessageSchema>

export const GetCategoryDetailsSchema = z.object({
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

export type GetCategoryDetails = z.infer<typeof GetCategoryDetailsSchema>

export const GetCouponCollectionSchema = z.object({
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

export type GetCouponCollection = z.infer<typeof GetCouponCollectionSchema>

export const ConversionSourceMetricsSchema = z.object({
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

export type ConversionSourceMetrics = z.infer<typeof ConversionSourceMetricsSchema>

export const OrderSchema = z.object({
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
        .meta({ description: 'Full billing address.', examples: ['15 Somewhere Road, Brynmenyn'] })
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
        { customer_loyalty_tier: 'Gold', gift_message: 'Happy Birthday!', order_source: 'Website' },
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

export type Notification = z.infer<typeof NotificationSchema>

export const GetProductDetailsSchema = z.object({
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
      description: 'Meta data of product such as description, vendor, producer, stock level, etc.',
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
      description: 'S3 thumbnail url of original image in 120x120 dimension for analytics section',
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

export type BatchEventsResponse = z.infer<typeof BatchEventsResponseSchema>

export const BalanceDefinitionSchema = z.object({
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

export type BalanceDefinition = z.infer<typeof BalanceDefinitionSchema>

export const BalanceLimitSchema = z.object({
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

export type Transaction = z.infer<typeof TransactionSchema>

export const LoyaltyProgramSchema = z.object({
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

export type LoyaltyProgram = z.infer<typeof LoyaltyProgramSchema>

export const RedeemSchema = z.object({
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

export const NodeResponseSchema: z.ZodType<NodeResponseType> = z.object({
  args: z
    .array(z.lazy(() => NodeResponseSchema))
    .meta({ description: 'array[object]' })
    .exactOptional(),
  array: z
    .array(z.lazy(() => NodeResponseSchema))
    .meta({ description: 'Array values for rule definition' })
    .exactOptional(),
  boolean: z.boolean().meta({ description: 'Boolean values for rule definition' }).exactOptional(),
  description: z.string().meta({ description: 'Description for rule definition' }).exactOptional(),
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

export const ValueResponseSchema: z.ZodType<ValueResponseType> = z.object({
  array: z
    .array(z.lazy(() => ValueResponseSchema))
    .meta({ description: 'Array values to define the rule' })
    .exactOptional(),
  boolean: z.boolean().meta({ description: 'Boolean values for rule definition' }).exactOptional(),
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

export type ValueResponse = z.infer<typeof ValueResponseSchema>

type RuleConditionResponseType = {
  and?: RuleConditionResponseType[]
  lhs?: z.infer<typeof ValueResponseSchema>
  op?: string
  or?: RuleConditionResponseType[]
  rhs?: z.infer<typeof ValueResponseSchema>
}

export const RuleConditionResponseSchema: z.ZodType<RuleConditionResponseType> = z.object({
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

export type RuleConditionResponse = z.infer<typeof RuleConditionResponseSchema>

export const TierGroupSchema = z.object({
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
  loyaltyProgramId: z.uuid().meta({ description: 'Associated loyalty program Id' }).exactOptional(),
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

export type TierGroup = z.infer<typeof TierGroupSchema>

export const TierSchema = z.object({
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
  loyaltyProgramId: z.uuid().meta({ description: 'Associated loyalty program Id' }).exactOptional(),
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

export type Tier = z.infer<typeof TierSchema>

export const WalletPassInstallUrlSchema = z.object({
  url: z
    .url()
    .meta({
      description:
        'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
      examples: ['https://wallet.brevo.com/pass/eyJhbGciOiJ...'],
    }),
})

export type WalletPassInstallUrl = z.infer<typeof WalletPassInstallUrlSchema>

export const WalletPassRedeemRequestSchema = z.object({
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

export type WalletPassRedeemRequest = z.infer<typeof WalletPassRedeemRequestSchema>

export const WalletPassRedeemResponseSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Human-readable confirmation message.',
      examples: ['Installation redeemed successfully'],
    }),
  success: z
    .boolean()
    .meta({ description: 'Indicates whether the scan/redemption was recorded.', examples: [true] }),
})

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

export type AutomationChannelMetrics = z.infer<typeof AutomationChannelMetricsSchema>

export const AutomationWorkflowMetricsSchema = z.object({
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
    .meta({ description: 'Contacts over the date range, except `active_now`, which is a snapshot' })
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
              .meta({ description: 'Name of the conversion event', examples: ['Order completed'] })
              .exactOptional(),
            count: z.int().meta({ description: 'Number of conversions' }).exactOptional(),
            revenue: z.number().meta({ description: 'Revenue of the conversions' }).exactOptional(),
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

export type AutomationWorkflowMetrics = z.infer<typeof AutomationWorkflowMetricsSchema>

export const GetExtendedCampaignOverviewSchema = z.intersection(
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
      .meta({ description: 'HTML content of the campaign', examples: ['This is my HTML Content'] }),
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

export type GetExtendedCampaignOverview = z.infer<typeof GetExtendedCampaignOverviewSchema>

export const GetCampaignRecipientsSchema = z.object({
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

export type GetCampaignRecipients = z.infer<typeof GetCampaignRecipientsSchema>

export const GetDeviceBrowserStatsSchema = z.object({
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

export type GetDeviceBrowserStats = z.infer<typeof GetDeviceBrowserStatsSchema>

export const GetExtendedCampaignStatsSchema = z.object({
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

export type AbTestVersionStats = z.infer<typeof AbTestVersionStatsSchema>

export const SendReportSchema = z.object({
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

export type SendReport = z.infer<typeof SendReportSchema>

export const SendTestEmailSchema = z.object({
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

export type SendTestEmail = z.infer<typeof SendTestEmailSchema>

export const PostSendFailedSchema = z.object({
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

export type UpdateCampaignStatus = z.infer<typeof UpdateCampaignStatusSchema>

export const GetSmsCampaignOverviewSchema = z.object({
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

export type GetSmsCampaignOverview = z.infer<typeof GetSmsCampaignOverviewSchema>

export const GetSmsCampaignStatsSchema = z.object({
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

export type GetSmsCampaignStats = z.infer<typeof GetSmsCampaignStatsSchema>

export const WhatsappCampStatsSchema = z.object({
  delivered: z.int().meta({ examples: [3] }),
  notSent: z.int().meta({ examples: [4] }),
  read: z.int().meta({ examples: [2] }),
  sent: z.int().meta({ examples: [3] }),
  unsubscribe: z.int().meta({ examples: [0] }),
})

export type WhatsappCampStats = z.infer<typeof WhatsappCampStatsSchema>

export const VariablesItemsSchema = z.object({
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

export type Pipeline = z.infer<typeof PipelineSchema>

export const PipelinesSchema = z.array(PipelineSchema).meta({ description: 'List of pipeline' })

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

export type TaskReminder = z.infer<typeof TaskReminderSchema>

export const GetSmtpTemplateOverviewSchema = z.object({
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

export type GetSmtpTemplateOverview = z.infer<typeof GetSmtpTemplateOverviewSchema>

export const SendTransacSmsSchema = z.intersection(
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
      schema: z.object({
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
    },
  },
  description: 'bad request',
}
export const CustomRoleErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        code: z.string().meta({ description: 'Error code.', examples: ['forbidden'] }),
        message: z
          .string()
          .meta({
            description: 'Readable message associated to the failure.',
            examples: ['custom roles are only available for enterprise sub-accounts'],
          }),
        role_id: z
          .string()
          .meta({
            description:
              'Existing role with the same permissions (`role_duplicate_privileges` only).',
            examples: ['6650f2a1c2b3d4e5f6a7b8c9'],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Error',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
      }),
    },
  },
  description: 'successfully created',
}
export const CreatedProcessIdResponse = {
  content: {
    'application/json': {
      schema: z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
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
  response: z.intersection(
    z.intersection(
      z.object({
        organization_id: z
          .string()
          .meta({
            description: 'Unique identifier for the organization',
            examples: ['5fa2b8c123456789abcdef01'],
          }),
        user_id: z
          .int()
          .meta({ description: 'Unique identifier for the user', examples: [1234567] }),
        enterprise: z
          .boolean()
          .meta({
            description: 'Indicates if the account has enterprise features',
            examples: [false],
          }),
        companyName: z
          .string()
          .meta({ description: 'Name of the company', examples: ['Acme Marketing Corp'] }),
        email: z
          .email()
          .meta({ description: 'Login Email', examples: ['michael.davis@example.com'] }),
        firstName: z.string().meta({ description: 'First Name', examples: ['Michael'] }),
        lastName: z.string().meta({ description: 'Last Name', examples: ['Davis'] }),
      }),
      z.object({
        address: z
          .object({
            city: z.string().meta({ description: 'City information', examples: ['New York'] }),
            country: z
              .string()
              .meta({ description: 'Country information', examples: ['United States'] }),
            street: z
              .string()
              .meta({ description: 'Street information', examples: ['456 Business Ave'] }),
            zipCode: z.string().meta({ description: 'Zip Code information', examples: ['10001'] }),
          })
          .meta({ description: 'Address informations' })
          .exactOptional(),
      }),
    ),
    z.object({
      marketingAutomation: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
              examples: [false],
            }),
          key: z
            .string()
            .meta({
              description: 'Marketing Automation Tracker ID',
              examples: ['ma8k2x9v4h7p3d6f1c5e8b2a'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      plan: z
        .array(
          z.object({
            credits: z
              .float32()
              .meta({ description: 'Remaining credits of the user', examples: [250] }),
            creditsType: z
              .literal('sendLimit')
              .meta({
                description:
                  'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
                examples: ['sendLimit'],
              }),
            endDate: z
              .string()
              .meta({
                description:
                  'Date of the period from which the plan will end\n(Unix timestamp format)',
                examples: ['1753826567'],
              })
              .exactOptional(),
            startDate: z
              .string()
              .meta({
                description:
                  'Date of the period from which the plan will start\n(Unix timestamp format)',
                examples: ['1751234567'],
              })
              .exactOptional(),
            type: z
              .enum(['payAsYouGo', 'free', 'subscription', 'sms'])
              .meta({
                description: 'Displays the plan type of the user',
                examples: ['subscription'],
              }),
          }),
        )
        .meta({ description: 'Information about your plans and credits' }),
      planVerticals: z
        .array(
          z.object({
            planCategory: z
              .enum(['Marketing', 'Chat', 'CRM'])
              .meta({ description: 'Category of the plan', examples: ['Marketing'] }),
            planType: z
              .string()
              .meta({ description: 'Type of plan within the category', examples: ['free'] }),
            name: z.string().meta({ description: 'Name of the plan', examples: ['Free'] }),
            status: z
              .enum(['active', 'inactive'])
              .meta({ description: 'Current status of the plan', examples: ['active'] }),
            startDate: z
              .string()
              .meta({ description: 'Plan start date (Unix timestamp)', examples: ['1751234567'] })
              .exactOptional(),
            endDate: z
              .string()
              .meta({ description: 'Plan end date (Unix timestamp)', examples: ['1753826567'] })
              .exactOptional(),
            users: z
              .object({
                purchasedSeats: z
                  .string()
                  .meta({ description: 'Number of purchased user seats', examples: ['1'] }),
                usedSeats: z
                  .string()
                  .meta({ description: 'Number of used user seats', examples: ['1'] }),
              })
              .meta({ description: 'User seat information for the plan' })
              .exactOptional(),
            credits: z
              .string()
              .meta({
                description:
                  'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                examples: ['250'],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Detailed information about different plan categories' })
        .exactOptional(),
      relay: z
        .object({
          data: z
            .object({
              port: z.int().meta({ description: 'Port used for SMTP Relay', examples: [587] }),
              relay: z
                .string()
                .meta({ description: 'URL of the SMTP Relay', examples: ['smtp-relay.brevo.com'] }),
              userName: z
                .email()
                .meta({
                  description: 'Email to use as login on transactional platform',
                  examples: ['michael.davis@example.com'],
                }),
            })
            .meta({ description: 'Data regarding the transactional email account' }),
          enabled: z
            .boolean()
            .meta({
              description:
                'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
              examples: [true],
            }),
        })
        .meta({ description: 'Information about your transactional email account' }),
    }),
  ),
})

export const postCorporateGroupHandler = defineHandler({
  json: z.object({
    groupName: z
      .string()
      .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] }),
    subAccountIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Pass the list of sub-account Ids to be included in the group',
        examples: [[234322, 325553, 893432]],
      })
      .exactOptional(),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const putCorporateGroupUnlinkGroupIdSubAccountsHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  json: z.object({
    subAccountIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'List of sub-account ids', examples: [[423432, 234323, 87678]] }),
  }),
})

export const getCorporateGroupIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({
    group: z
      .object({
        createdAt: z.string().meta({ description: 'Group creation date' }).exactOptional(),
        groupName: z.string().meta({ description: 'Name of the group' }).exactOptional(),
        id: z.string().meta({ description: 'Group id' }).exactOptional(),
      })
      .exactOptional(),
    'sub-accounts': z
      .array(
        z.object({
          companyName: z
            .string()
            .meta({ description: 'Name of the sub-account organzation' })
            .exactOptional(),
          createdAt: z
            .string()
            .meta({ description: 'Creation date of the sub-account organzation' })
            .exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Id of the sub-account organzation' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    users: z
      .array(
        z.object({
          email: z.string().meta({ description: 'Email address of the user' }).exactOptional(),
          firstName: z.string().meta({ description: 'First name of the user' }).exactOptional(),
          lastName: z.string().meta({ description: 'Last name of the user' }).exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const putCorporateGroupIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    groupName: z
      .string()
      .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] })
      .exactOptional(),
    subAccountIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Pass the list of sub-account Ids to be included in the group',
        examples: [[234322, 325553, 893432]],
      })
      .exactOptional(),
  }),
})

export const deleteCorporateGroupIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getCorporateGroupsHandler = defineHandler({
  response: z.array(
    z.object({
      groupName: z
        .string()
        .meta({ description: 'The name of the group of sub-accounts' })
        .exactOptional(),
      id: z.string().meta({ description: 'Unique id of the group' }).exactOptional(),
    }),
  ),
})

export const getCorporateInvitedUsersHandler = defineHandler({
  query: z.object({
    type: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    users: z
      .array(
        z.object({
          email: z
            .string()
            .meta({
              description: 'Email address of the user.',
              examples: ['master-user@company.com'],
            }),
          feature_access: z
            .object({
              analytics: z
                .array(
                  z
                    .string()
                    .meta({
                      examples: [['download_data', 'create_alerts', 'my_looks', 'explore_create']],
                    }),
                )
                .meta({ description: 'Analytics dashboard accessibility' })
                .exactOptional(),
              api_keys: z
                .array(z.string().meta({ examples: ['all / none'] }))
                .meta({ description: 'Api keys accessiblity.' })
                .exactOptional(),
              apps_management: z
                .array(z.string().meta({ examples: ['all / none'] }))
                .meta({ description: 'Apps management accessiblity | Not available in\nENTv2' })
                .exactOptional(),
              create_sub_organizations: z
                .array(z.string().meta({ examples: ['all / none'] }))
                .meta({
                  description:
                    'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                })
                .exactOptional(),
              manage_sub_organizations: z
                .array(z.string().meta({ examples: ['all / none'] }))
                .meta({
                  description:
                    'Authorization to manage and access sub-organizations\nin the admin account.',
                })
                .exactOptional(),
              my_plan: z
                .array(z.string().meta({ examples: ['all / none'] }))
                .meta({ description: 'My plan accessiblity.' })
                .exactOptional(),
              sub_organization_groups: z
                .array(z.string().meta({ examples: [['create', 'edit_delete']] }))
                .meta({ description: 'Group creation, modification or deletion\naccessibility' })
                .exactOptional(),
              user_management: z
                .array(z.string().meta({ examples: ['all / none'] }))
                .meta({ description: 'User management accessiblity.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Feature accessiblity given to the user. (Required only\nif status is active)',
            }),
          groups: z
            .object({
              id: z
                .string()
                .meta({ description: 'group id', examples: ['a5c4f22c08d9ed37ef1ca342'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'group name', examples: ['My group'] })
                .exactOptional(),
            })
            .meta({ description: 'Admin user groups list' }),
          is_owner: z
            .string()
            .meta({
              description: 'Flag for indicating is user owner of the organization.',
              examples: [false],
            }),
          status: z
            .string()
            .meta({ description: 'Status of the invited user.', examples: ['active'] }),
        }),
      )
      .meta({ description: 'Get invited users list' })
      .exactOptional(),
  }),
})

export const getCorporateIpHandler = defineHandler({
  response: z.array(
    z.object({
      domain: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      transactional: z.boolean().exactOptional(),
    }),
  ),
})

export const getCorporateMasterAccountHandler = defineHandler({
  response: z.object({
    billingInfo: z
      .object({
        address: z
          .object({
            countryCode: z.string().meta({ description: 'Country code' }).exactOptional(),
            locality: z.string().meta({ description: 'Locality' }).exactOptional(),
            postalCode: z.string().meta({ description: 'Postal code' }).exactOptional(),
            stateCode: z.string().meta({ description: 'State code' }).exactOptional(),
            streetAddress: z.string().meta({ description: 'Street address' }).exactOptional(),
          })
          .meta({ description: 'Billing address of master account' })
          .exactOptional(),
        companyName: z
          .string()
          .meta({ description: 'Company name of master account' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Billing email id of master account' })
          .exactOptional(),
        name: z
          .object({
            familyName: z.string().meta({ description: 'Last name for billing' }).exactOptional(),
            givenName: z.string().meta({ description: 'First name for billing' }).exactOptional(),
          })
          .meta({ description: 'Billing name of master account holder' })
          .exactOptional(),
      })
      .meta({ description: 'Billing details of the master account organization' })
      .exactOptional(),
    companyName: z
      .string()
      .meta({ description: 'Company name of master account organization' })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'Currency code of the master account organization' })
      .exactOptional(),
    email: z.string().meta({ description: 'Email id of master account' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the master account organization' })
      .exactOptional(),
    planInfo: z
      .object({
        currencyCode: z.string().meta({ description: 'Plan currency' }).exactOptional(),
        features: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Name of the feature' }).exactOptional(),
              quantity: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Quantity provided in the plan' })
                .exactOptional(),
              quantityWithOverages: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                })
                .exactOptional(),
              remaining: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Quantity remaining in the plan' })
                .exactOptional(),
              unitValue: z
                .string()
                .meta({ description: 'Unit value of the feature' })
                .exactOptional(),
              used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Quantity consumed by master' })
                .exactOptional(),
              usedOverages: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of provided features in the plan' })
          .exactOptional(),
        nextBillingAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Timestamp of next billing date' })
          .exactOptional(),
        planPeriod: z
          .enum(['month', 'year'])
          .meta({ description: 'Plan period type' })
          .exactOptional(),
        price: z.number().meta({ description: 'Plan amount' }).exactOptional(),
        subAccounts: z.int().meta({ description: 'Number of sub-accounts' }).exactOptional(),
      })
      .meta({ description: 'Plan details' })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'Timezone of the master account organization' })
      .exactOptional(),
  }),
})

export const postCorporateSsoTokenHandler = defineHandler({
  json: z.object({
    email: z
      .string()
      .meta({ description: 'User email of admin account', examples: ['vipin+ent-user@brevo.com'] }),
  }),
  response: GetSsoTokenSchema,
})

export const getCorporateSubAccountHandler = defineHandler({
  query: z.object({
    offset: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    limit: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z.int().meta({ description: 'Total number of subaccounts' }).exactOptional(),
    subAccounts: z
      .array(
        z.object({
          active: z.boolean().meta({ description: 'Whether the sub-account is active or not' }),
          companyName: z.string().meta({ description: 'Name of the sub-account company' }),
          createdAt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Timestamp when the sub-account was created' }),
          groups: z
            .array(
              z.object({
                id: z.string().meta({ description: 'Group identifier' }).exactOptional(),
                name: z.string().meta({ description: 'Name of the group' }).exactOptional(),
              }),
            )
            .meta({ description: 'Group details' }),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'id of the sub-account' }),
        }),
      )
      .exactOptional(),
  }),
})

export const postCorporateSubAccountHandler = defineHandler({
  json: z
    .object({
      companyName: z.string().meta({ description: 'Set the name of the sub-account company' }),
      email: z.string().meta({ description: 'Email address for the organization' }),
      groupIds: z
        .array(z.string())
        .meta({ description: 'Set the group(s) for the sub-account' })
        .exactOptional(),
      language: z
        .enum(['en', 'fr', 'it', 'es', 'pt', 'de'])
        .meta({ description: 'Set the language of the sub-account' })
        .exactOptional(),
      timezone: z
        .string()
        .meta({ description: 'Set the timezone of the sub-account' })
        .exactOptional(),
    })
    .meta({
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
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the sub-account created', examples: [5] }),
  }),
})

export const postCorporateSubAccountIpAssociateHandler = defineHandler({
  json: z.object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
        examples: [[234322, 325553, 893432]],
      }),
    ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
  }),
  response: z.object({}),
})

export const putCorporateSubAccountIpDissociateHandler = defineHandler({
  json: z.object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
        examples: [[234322, 325553, 893432]],
      }),
    ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
  }),
})

export const postCorporateSubAccountKeyHandler = defineHandler({
  json: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
    name: z.string().meta({ description: 'Name of the API key', examples: ['My Api Key'] }),
  }),
  response: z.object({
    key: z
      .string()
      .meta({ description: 'API key', examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'] }),
    status: z.string().meta({ description: 'Status of the API operation.', examples: ['success'] }),
  }),
})

export const postCorporateSubAccountSsoTokenHandler = defineHandler({
  json: z.object({
    email: z
      .string()
      .meta({
        description: 'User email of sub-account organization',
        examples: ['vipin+subaccount@brevo.com'],
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
    target: z
      .enum([
        'automation',
        'email_campaign',
        'contacts',
        'landing_pages',
        'email_transactional',
        'senders',
        'sms_campaign',
        'sms_transactional',
      ])
      .meta({
        description:
          '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
        examples: ['contacts'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
        examples: ['https://app.brevo.com/senders/domain/list'],
      })
      .exactOptional(),
  }),
  response: GetSsoTokenSchema,
})

export const getCorporateSubAccountIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    companyName: z.string().meta({ description: 'Sub-account company name' }).exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email id of the sub-account organization' })
      .exactOptional(),
    groups: z
      .array(
        z.object({
          id: z.string().meta({ description: 'Group id' }).exactOptional(),
          name: z.string().meta({ description: 'Name of the group' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of groups associated with the sub-account' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the sub-account user' }).exactOptional(),
    planInfo: z
      .object({
        credits: z
          .object({
            emails: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of email messaging limits provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available email messaging limits for use' })
                  .exactOptional(),
              })
              .meta({ description: 'Email credits remaining on the sub-account' })
              .exactOptional(),
            externalFeeds: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of externalFeeds messaging limits\nprovided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available externalFeeds messaging limits for use' })
                  .exactOptional(),
              })
              .meta({ description: 'externalFeeds credits remaining on the sub-account' })
              .exactOptional(),
            sms: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of SMS messaging limits provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available SMS messaging limits for use' })
                  .exactOptional(),
              })
              .meta({ description: 'SMS credits remaining on the sub-account' })
              .exactOptional(),
            whatsapp: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of whatsapp messaging limits provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available whatsapp messaging limits for use' })
                  .exactOptional(),
              })
              .meta({ description: 'Whatsapp credits remaining on the sub-account' })
              .exactOptional(),
            wpSubscribers: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of Push sending limits provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available Push sending limits for use' })
                  .exactOptional(),
              })
              .meta({ description: 'Push credits remaining on the sub-account' })
              .exactOptional(),
          })
          .meta({ description: 'Credits quota and remaining credits on the sub-account' })
          .exactOptional(),
        features: z
          .object({
            inbox: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of inbox provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available inboxes for use' })
                  .exactOptional(),
              })
              .meta({ description: 'Inbox details / Not applicable on ENTv2' })
              .exactOptional(),
            landingPage: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of landing pages provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available landing pages for use' })
                  .exactOptional(),
              })
              .meta({ description: 'Landing page details / Not applicable on ENTv2' })
              .exactOptional(),
            salesUsers: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of sales users provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available sales users for use' })
                  .exactOptional(),
              })
              .meta({
                description: 'Sales and service users to use phone, sales and\nconversations',
              })
              .exactOptional(),
            users: z
              .object({
                quantity: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Quantity of marketing users provided' })
                  .exactOptional(),
                remaining: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Available marketing users for use' })
                  .exactOptional(),
              })
              .meta({ description: 'Marketing users to manage the marketing channels' })
              .exactOptional(),
          })
          .meta({ description: 'Features available on the sub-account' })
          .exactOptional(),
        planType: z.string().meta({ description: 'type of the plan' }).exactOptional(),
      })
      .meta({ description: 'Sub-account plan details' })
      .exactOptional(),
  }),
})

export const deleteCorporateSubAccountIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCorporateSubAccountIdApplicationsToggleHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: z
    .object({
      analytics: z
        .boolean()
        .meta({
          description:
            "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
        })
        .exactOptional(),
      automation: z
        .boolean()
        .meta({ description: 'Set this field to enable or disable Automation on the\nsub-account' })
        .exactOptional(),
      conversations: z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable Conversations on the\nsub-account',
        })
        .exactOptional(),
      crm: z
        .boolean()
        .meta({ description: 'Set this field to enable or disable Sales CRM on the sub-account' })
        .exactOptional(),
      'email-campaigns': z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable Email Campaigns on the\nsub-account',
        })
        .exactOptional(),
      'facebook-ads': z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
        })
        .exactOptional(),
      inbox: z
        .boolean()
        .meta({
          description:
            'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
        })
        .exactOptional(),
      'landing-pages': z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable Landing pages on the\nsub-account',
        })
        .exactOptional(),
      meetings: z
        .boolean()
        .meta({ description: 'Set this field to enable or disable Meetings on the sub-account' })
        .exactOptional(),
      'sms-campaigns': z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
        })
        .exactOptional(),
      'transactional-emails': z
        .boolean()
        .meta({
          description:
            'Set this field to enable or disable Transactional Email on the\nsub-account',
        })
        .exactOptional(),
      'transactional-sms': z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable Transactional SMS on the\nsub-account',
        })
        .exactOptional(),
      'web-push': z
        .boolean()
        .meta({ description: 'Set this field to enable or disable Web Push on the sub-account' })
        .exactOptional(),
      whatsapp: z
        .boolean()
        .meta({
          description: 'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
        })
        .exactOptional(),
    })
    .meta({
      description: 'List of enable/disable applications on the sub-account',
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
})

export const putCorporateSubAccountIdPlanHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: z
    .object({
      credits: z
        .object({
          email: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            })
            .exactOptional(),
          externalFeeds: z
            .number()
            .meta({
              description:
                'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
            })
            .exactOptional(),
          sms: z
            .float32()
            .meta({
              description:
                'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
            })
            .exactOptional(),
          whatsapp: z
            .float32()
            .meta({
              description:
                'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            })
            .exactOptional(),
          wpSubscribers: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            })
            .exactOptional(),
        })
        .meta({ description: 'Credit details to update' })
        .exactOptional(),
      features: z
        .object({
          inbox: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of inboxes / Not required on ENTv2' })
            .exactOptional(),
          landingPage: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of landing pages' })
            .exactOptional(),
          salesUsers: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of sales and service users | only available in ENT-V2' })
            .exactOptional(),
          users: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of multi-users' })
            .exactOptional(),
        })
        .meta({ description: 'Features details to update' })
        .exactOptional(),
    })
    .meta({
      description: 'Details of the plan to be changed',
      examples: [
        {
          credits: { email: 5000, externalFeeds: 1, sms: 2000, whatsapp: 100, wpSubscribers: -1 },
          features: { inbox: 10, landingPage: 20, salesUsers: 6, users: 15 },
        },
      ],
    }),
})

export const putCorporateSubAccountsPlanHandler = defineHandler({
  json: z
    .object({
      credits: z
        .object({
          email: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            })
            .exactOptional(),
          externalFeeds: z
            .number()
            .meta({
              description:
                'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
            })
            .exactOptional(),
          sms: z
            .float32()
            .meta({
              description:
                'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
            })
            .exactOptional(),
          whatsapp: z
            .float32()
            .meta({
              description:
                'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            })
            .exactOptional(),
          wpSubscribers: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            })
            .exactOptional(),
        })
        .meta({ description: 'Credit details to update' })
        .exactOptional(),
      features: z
        .object({
          landingPage: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of landing pages' })
            .exactOptional(),
          salesUsers: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of sales and service users | only available in ENT-V2' })
            .exactOptional(),
          users: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of multi-users' })
            .exactOptional(),
        })
        .meta({ description: 'Features details to update' })
        .exactOptional(),
      subAccountIds: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .meta({ description: 'List of sub-account ids' })
        .exactOptional(),
    })
    .meta({
      description: 'Details of the plan to be changed',
      examples: [
        {
          credits: { email: 5000, externalFeeds: 1, sms: 2000, whatsapp: 100, wpSubscribers: -1 },
          features: { landingPage: 20, salesUsers: 6, users: 15 },
          subAccountIds: [4534345, 987893, 876785],
        },
      ],
    }),
})

export const postCorporateUserInvitationSendHandler = defineHandler({
  json: z.object({
    all_features_access: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'All access to the features', examples: [true] }),
    email: z
      .email()
      .meta({
        description: 'Email address for the organization',
        examples: ['inviteuser@example.com'],
      }),
    groupIds: z
      .array(z.string().meta({ description: 'Group Id' }))
      .meta({
        description: 'Ids of Group',
        examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
      })
      .exactOptional(),
    privileges: z.array(
      z
        .object({
          feature: z
            .enum([
              'my_plan',
              'api',
              'user_management',
              'app_management',
              'sub_organization_groups',
              'create_sub_organizations',
              'manage_sub_organizations',
              'analytics',
              'security',
            ])
            .meta({ description: 'Feature name', examples: ['user_management'] })
            .exactOptional(),
          permissions: z
            .array(
              z
                .enum(['all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'])
                .meta({
                  examples: [
                    "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                  ],
                }),
            )
            .meta({ description: 'Permissions for a given feature' })
            .exactOptional(),
        })
        .meta({
          description: 'Privileges given to the user',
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
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const putCorporateUserInvitationActionEmailHandler = defineHandler({
  param: z.object({ action: z.enum(['resend', 'cancel']), email: z.string() }),
  response: z.object({
    message: z.string().meta({ description: 'Action success message' }).exactOptional(),
  }),
})

export const deleteCorporateUserRevokeEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
})

export const getCorporateUserEmailPermissionsHandler = defineHandler({
  param: z.object({ email: z.string() }),
  response: z
    .object({
      email: z
        .string()
        .meta({ description: 'Email address of the user.', examples: ['invitedUser@company.com'] }),
      feature_access: z
        .object({
          analytics: z
            .array(
              z
                .string()
                .meta({
                  description: 'Permission details',
                  examples: [['create_alerts', 'download_data', 'my_looks', 'explore_create']],
                }),
            )
            .meta({ description: 'Permission on analytics' })
            .exactOptional(),
          api_keys: z
            .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
            .meta({ description: 'Permission on api keys' })
            .exactOptional(),
          apps_management: z
            .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
            .meta({ description: 'Permission on apps management' })
            .exactOptional(),
          create_sub_organizations: z
            .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
            .meta({ description: 'Permission on create sub-accounts' })
            .exactOptional(),
          manage_sub_organizations: z
            .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
            .meta({ description: 'Permission on manage sub-accounts' })
            .exactOptional(),
          my_plan: z
            .array(z.string().meta({ description: 'Permission details', examples: ['all'] }))
            .meta({ description: 'Permission on my plan' })
            .exactOptional(),
          sub_organization_groups: z
            .array(
              z
                .string()
                .meta({ description: 'Permission details', examples: [['create', 'edit_delete']] }),
            )
            .meta({ description: 'Permission on groups' })
            .exactOptional(),
          user_management: z
            .array(z.string().meta({ description: 'Permission details', examples: ['none'] }))
            .meta({ description: 'Permission on user management' })
            .exactOptional(),
        })
        .meta({ description: 'Granular feature permissions given to the user.' }),
      groups: z.array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'group identifier', examples: ['6cbcxxxxxxxxxxxxxxxx457a'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Group name', examples: ['Staff'] })
              .exactOptional(),
          })
          .meta({ description: 'Groups details' }),
      ),
      status: z
        .string()
        .meta({ description: 'Status of the invited user.', examples: ['active / pending'] }),
    })
    .meta({ description: 'Check admin user permissions' }),
})

export const putCorporateUserEmailPermissionsHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: z.object({
    all_features_access: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'All access to the features', examples: [true] }),
    privileges: z.array(
      z
        .object({
          feature: z
            .enum([
              'user_management',
              'api',
              'my_plan',
              'apps_management',
              'analytics',
              'sub_organization_groups',
              'create_sub_organizations',
              'manage_sub_organizations',
              'security',
            ])
            .meta({ description: 'feature name', examples: ['user_management'] })
            .exactOptional(),
          permissions: z
            .array(
              z.enum([
                'all',
                'none',
                'create',
                'edit_delete',
                'create_alerts',
                'download_data',
                'my_looks',
                'explore_create',
              ]),
            )
            .meta({ description: 'Permission for the feature', examples: [['all']] })
            .exactOptional(),
        })
        .meta({ description: 'Permission on features' }),
    ),
  }),
})

export const getOrganizationActivitiesHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    email: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: z.object({
    logs: z
      .array(
        z.object({
          action: z
            .string()
            .meta({ description: 'Type of activity in the account.', examples: ['login-success'] }),
          date: z
            .string()
            .meta({ description: 'Time of the activity.', examples: ['2023-03-27T16:30:00Z'] }),
          user_agent: z
            .string()
            .meta({
              description: 'Browser details of the user who performed the activity.',
              examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
            }),
          user_email: z
            .string()
            .meta({
              description: 'Email address of the user who performed activity in the\naccount.',
              examples: ['test@mycompany.com'],
            }),
          user_ip: z
            .string()
            .meta({
              description: 'IP address of the user who performed activity in the\naccount.',
              examples: ['192.158.1.38'],
            }),
        }),
      )
      .meta({ description: 'Get user activity logs' })
      .exactOptional(),
  }),
})

export const getOrganizationInvitedUsersHandler = defineHandler({
  response: z.object({
    users: z
      .array(
        z.object({
          email: z
            .string()
            .meta({
              description: 'Email address of the user.',
              examples: ['pendingInvitedUser@company.com'],
            }),
          feature_access: z
            .object({
              conversations: z
                .string()
                .meta({ description: 'Conversations features accessiblity.', examples: ['none'] })
                .exactOptional(),
              crm: z
                .string()
                .meta({ description: 'CRM features accessiblity.', examples: ['full'] })
                .exactOptional(),
              marketing: z
                .string()
                .meta({ description: 'Marketing features accessiblity.', examples: ['custom'] })
                .exactOptional(),
            })
            .meta({ description: 'Feature accessiblity given to the user.' }),
          is_owner: z
            .string()
            .meta({
              description: 'Flag for indicating is user owner of the organization.',
              examples: [true],
            }),
          status: z
            .string()
            .meta({ description: 'Status of the invited user.', examples: ['active'] }),
        }),
      )
      .meta({ description: 'Get invited users list' })
      .exactOptional(),
  }),
})

export const getOrganizationRolesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(10)
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: z.int().meta({ description: 'Total number of roles.', examples: [1] }),
    current_page: z.int().meta({ examples: [1] }),
    total_pages: z.int().meta({ examples: [1] }),
    roles: z.array(
      z.object({
        id: z.string().meta({ examples: ['6650f2a1c2b3d4e5f6a7b8c9'] }),
        name: z.string().meta({ examples: ['Campaign manager'] }),
        users_count: z
          .int()
          .meta({ description: 'Number of users assigned to the role.', examples: [3] }),
        vertical_access: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Access level per product area (for example `marketing`, `crm`, `conversation`).',
          })
          .exactOptional(),
      }),
    ),
  }),
})

export const postOrganizationRolesHandler = defineHandler({
  json: CustomRoleRequestSchema,
  response: z.object({
    id: z
      .string()
      .meta({ description: 'ID of the created role.', examples: ['6650f2a1c2b3d4e5f6a7b8c9'] }),
  }),
})

export const getOrganizationRolesRoleIdHandler = defineHandler({
  param: z.object({ roleId: z.string() }),
  response: z.object({
    id: z.string().meta({ examples: ['6650f2a1c2b3d4e5f6a7b8c9'] }),
    name: z.string().meta({ examples: ['Campaign manager'] }),
    users_count: z.int().meta({ examples: [3] }),
    privileges: z.array(
      z.object({
        feature: z.string().meta({ examples: ['Email campaign'] }),
        permissions: z.array(z.string().meta({ examples: ['Create / edit / delete'] })),
      }),
    ),
  }),
})

export const putOrganizationRolesRoleIdHandler = defineHandler({
  param: z.object({ roleId: z.string() }),
  json: CustomRoleRequestSchema,
})

export const deleteOrganizationRolesRoleIdHandler = defineHandler({
  param: z.object({ roleId: z.string() }),
})

export const putOrganizationUserInvitationRevokeEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  response: z.object({
    credit_notes: z
      .array(z.string().meta({ examples: ['TEST-123'] }))
      .meta({ description: 'Credit note' })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
  }),
})

export const postOrganizationUserInvitationSendHandler = defineHandler({
  json: InviteuserSchema,
  response: z.object({
    invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
    status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
  }),
})

export const putOrganizationUserInvitationActionEmailHandler = defineHandler({
  param: z.object({ action: z.enum(['resend', 'cancel']), email: z.string() }),
  response: z.object({
    credit_notes: z
      .array(z.string().meta({ examples: ['TEST-123'] }))
      .meta({ description: 'Credit note' })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
  }),
})

export const postOrganizationUserUpdatePermissionsHandler = defineHandler({
  json: InviteuserSchema,
  response: z.object({
    credit_notes: z
      .array(z.string().meta({ examples: ['TEST-123'] }))
      .meta({ description: 'Credit note' })
      .exactOptional(),
    invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
    status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
  }),
})

export const getOrganizationUserEmailPermissionsHandler = defineHandler({
  param: z.object({ email: z.string() }),
  response: z
    .object({
      email: z
        .string()
        .meta({ description: 'Email address of the user.', examples: ['invitedUser@company.com'] }),
      privileges: z
        .array(
          z.object({
            feature: z.string().meta({ examples: ['Email campaign'] }),
            permissions: z.array(z.string().meta({ examples: ['Create / edit / delete'] })),
          }),
        )
        .meta({ description: 'Granular feature permissions given to the user.' }),
      status: z.string().meta({ description: 'Status of the invited user.', examples: ['active'] }),
    })
    .meta({ description: 'Check user permission' }),
})

export const getProcessesHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Total number of processes available on your account',
        examples: [198],
      }),
    processes: z
      .array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Unique identifier of the process', examples: [217] }),
          name: z
            .enum([
              'IMPORTUSER',
              'SEARCH_EXPORT_USERS',
              'TRANS-CALC',
              'TRANS-GLOBAL-CALC',
              'CAMPAIGN_PROCESSING',
              'LIST_EXPORT',
              'CONTACT_EXPORT',
            ])
            .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
          status: z
            .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
            .meta({ description: 'Current status of the process', examples: ['completed'] }),
          info: z
            .object({
              import: z
                .object({
                  invalid_emails: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing invalid email addresses, or null if none',
                    })
                    .exactOptional(),
                  duplicate_contact_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing duplicate contact IDs, or null if none',
                    })
                    .exactOptional(),
                  duplicate_ext_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing duplicate external IDs, or null if none',
                    })
                    .exactOptional(),
                  duplicate_email_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing duplicate email IDs, or null if none',
                    })
                    .exactOptional(),
                  duplicate_phone_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing duplicate phone numbers, or null if none',
                    })
                    .exactOptional(),
                  duplicate_whatsapp_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                    })
                    .exactOptional(),
                  duplicate_landline_number_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'URL to CSV file containing duplicate landline numbers, or null if none',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Import process details with URLs to CSV reports' })
                .exactOptional(),
            })
            .meta({
              description:
                'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
            })
            .exactOptional(),
          export_url: z
            .url()
            .meta({
              description:
                'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
              examples: [
                'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
              ],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of background processes on your account' }),
  }),
})

export const getProcessesProcessIdHandler = defineHandler({
  param: z.object({ processId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the process', examples: [217] }),
    name: z
      .enum([
        'IMPORTUSER',
        'SEARCH_EXPORT_USERS',
        'TRANS-CALC',
        'TRANS-GLOBAL-CALC',
        'CAMPAIGN_PROCESSING',
        'LIST_EXPORT',
        'CONTACT_EXPORT',
      ])
      .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
    status: z
      .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
      .meta({ description: 'Current status of the process', examples: ['completed'] }),
    info: z
      .object({
        import: z
          .object({
            invalid_emails: z
              .string()
              .nullable()
              .meta({
                description: 'URL to CSV file containing invalid email addresses, or null if none',
              })
              .exactOptional(),
            duplicate_contact_id: z
              .string()
              .nullable()
              .meta({
                description: 'URL to CSV file containing duplicate contact IDs, or null if none',
              })
              .exactOptional(),
            duplicate_ext_id: z
              .string()
              .nullable()
              .meta({
                description: 'URL to CSV file containing duplicate external IDs, or null if none',
              })
              .exactOptional(),
            duplicate_email_id: z
              .string()
              .nullable()
              .meta({
                description: 'URL to CSV file containing duplicate email IDs, or null if none',
              })
              .exactOptional(),
            duplicate_phone_id: z
              .string()
              .nullable()
              .meta({
                description: 'URL to CSV file containing duplicate phone numbers, or null if none',
              })
              .exactOptional(),
            duplicate_whatsapp_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
              })
              .exactOptional(),
            duplicate_landline_number_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'URL to CSV file containing duplicate landline numbers, or null if none',
              })
              .exactOptional(),
          })
          .meta({ description: 'Import process details with URLs to CSV reports' })
          .exactOptional(),
      })
      .meta({
        description:
          'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
      })
      .exactOptional(),
    export_url: z
      .url()
      .meta({
        description:
          'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
        examples: [
          'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
        ],
      })
      .exactOptional(),
  }),
})

export const getSendersHandler = defineHandler({
  query: z.object({ ip: z.string().exactOptional(), domain: z.string().exactOptional() }),
  response: z.object({
    senders: z
      .array(
        z.object({
          active: z
            .boolean()
            .meta({
              description: 'Status of sender (true=activated, false=deactivated)',
              examples: [true],
            }),
          email: z
            .email()
            .meta({
              description: 'From Email associated to the sender',
              examples: ['support@example.com'],
            }),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Id of the sender', examples: [1] }),
          ips: z
            .array(
              z.object({
                domain: z
                  .string()
                  .meta({ description: 'Domain of the IP', examples: ['example.com'] }),
                ip: z
                  .string()
                  .meta({
                    description: 'Dedicated IP available in your account',
                    examples: ['203.0.113.100'],
                  }),
                weight: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Weight of the IP for this sender', examples: [50] }),
              }),
            )
            .meta({
              description:
                'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
            }),
          name: z
            .string()
            .meta({
              description: 'From Name associated to the sender',
              examples: ['Support Team'],
            }),
        }),
      )
      .meta({ description: 'List of the senders available in your account' })
      .exactOptional(),
  }),
})

export const postSendersHandler = defineHandler({
  json: z.object({
    email: z
      .email()
      .meta({
        description:
          'From email to use for the sender. A verification email will be\nsent to this address.',
        examples: ['support@example.com'],
      }),
    ips: z
      .array(
        z.object({
          domain: z.string().meta({ description: 'Domain of the IP', examples: ['example.com'] }),
          ip: z
            .string()
            .meta({
              description: 'Dedicated IP available in your account',
              examples: ['203.0.113.100'],
            }),
          weight: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(100n))
            .meta({
              description:
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              examples: [50],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'From Name to use for the sender', examples: ['Support Team'] }),
  }),
  response: z.object({
    dkimError: z
      .boolean()
      .meta({
        description:
          'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
        examples: [false],
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the Sender created', examples: [15] }),
    spfError: z
      .boolean()
      .meta({
        description:
          'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
        examples: [false],
      })
      .exactOptional(),
  }),
})

export const getSendersDomainsHandler = defineHandler({
  response: z.object({
    domains: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'Unique identifier of the domain',
              examples: ['67e57b40130375f045064c45'],
            }),
          domain_name: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
          authenticated: z
            .boolean()
            .meta({
              description:
                'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
              examples: [true],
            }),
          verified: z
            .boolean()
            .meta({
              description: 'Status of domain verification (true=verified, false=non\nverified)',
              examples: [true],
            }),
          ip: z
            .string()
            .nullable()
            .meta({
              description: 'Dedicated IP associated with domain (null if none)',
              examples: ['192.168.1.100'],
            })
            .exactOptional(),
          provider: z
            .string()
            .meta({ description: 'DNS provider for the domain', examples: ['Cloudflare'] }),
          creator: z
            .object({
              id: z
                .string()
                .meta({ description: "Creator's user ID", examples: ['62e4fce597550d0b0177cb0c'] }),
              email: z
                .string()
                .meta({
                  description: "Creator's email address",
                  examples: ['admin@mycompany.com'],
                }),
              creationDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Domain creation date',
                  examples: ['2025-03-27T16:22:24+00:00'],
                }),
            })
            .meta({ description: 'Information about who created the domain' }),
        }),
      )
      .meta({ description: 'List of the domains available in your account' }),
    count: z.int().meta({ description: 'Total number of domains', examples: [23] }),
    current_page: z.int().meta({ description: 'Current page number', examples: [1] }),
    total_pages: z.int().meta({ description: 'Total number of pages', examples: [1] }),
  }),
})

export const postSendersDomainsHandler = defineHandler({
  json: z.object({
    name: z
      .hostname()
      .meta({ description: 'Domain name to be added', examples: ['mycompany.com'] }),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the Domain created', examples: [5] }),
    domain_name: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
    domain_provider: z
      .string()
      .meta({ description: 'Detected domain provider', examples: ['Cloudflare'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Success message with next steps',
        examples: ['Domain added successfully. To authenticate it, add following DNS records'],
      }),
    dns_records: z
      .object({
        brevo_code: z
          .object({
            host_name: z.string().meta({ description: 'DNS record hostname', examples: ['@'] }),
            type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
            value: z
              .string()
              .meta({ description: 'DNS record value', examples: ['brevo-code=abc123def456'] }),
            status: z
              .boolean()
              .meta({
                description: 'Whether the record is properly configured',
                examples: [false],
              }),
          })
          .meta({ description: 'Brevo verification code record' }),
        dkim_record: z
          .object({
            host_name: z
              .string()
              .meta({ description: 'DNS record hostname', examples: ['mail._domainkey'] }),
            type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
            value: z
              .string()
              .meta({
                description: 'DNS record value',
                examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
              }),
            status: z
              .boolean()
              .meta({
                description: 'Whether the record is properly configured',
                examples: [false],
              }),
          })
          .meta({ description: 'DKIM authentication record' }),
        dmarc_record: z
          .object({
            host_name: z
              .string()
              .meta({ description: 'DNS record hostname', examples: ['_dmarc'] }),
            type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
            value: z
              .string()
              .meta({
                description: 'DNS record value',
                examples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'],
              }),
            status: z
              .boolean()
              .meta({
                description: 'Whether the record is properly configured',
                examples: [false],
              }),
          })
          .meta({ description: 'DMARC policy record' }),
      })
      .meta({ description: 'DNS records required for domain authentication' })
      .exactOptional(),
  }),
})

export const getSendersDomainsDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  response: z.object({
    domain: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
    verified: z
      .boolean()
      .meta({
        description: 'Status of domain verification (true=verified, false=non\nverified)',
        examples: [true],
      }),
    authenticated: z
      .boolean()
      .meta({
        description:
          'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
        examples: [false],
      }),
    dns_records: z
      .object({
        brevo_code: z
          .object({
            host_name: z.string().meta({ description: 'DNS record hostname', examples: ['@'] }),
            type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
            value: z
              .string()
              .meta({ description: 'DNS record value', examples: ['brevo-code=abc123def456'] }),
            status: z
              .boolean()
              .meta({ description: 'Whether the record is properly configured', examples: [true] }),
          })
          .meta({ description: 'Brevo verification code record' }),
        dkim_record: z
          .object({
            host_name: z
              .string()
              .meta({ description: 'DNS record hostname', examples: ['mail._domainkey'] }),
            type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
            value: z
              .string()
              .meta({
                description: 'DNS record value',
                examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
              }),
            status: z
              .boolean()
              .meta({ description: 'Whether the record is properly configured', examples: [true] }),
          })
          .meta({ description: 'DKIM authentication record' }),
        dmarc_record: z
          .object({
            host_name: z
              .string()
              .meta({ description: 'DNS record hostname', examples: ['_dmarc'] }),
            type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
            value: z
              .string()
              .meta({
                description: 'DNS record value',
                examples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'],
              }),
            status: z
              .boolean()
              .meta({ description: 'Whether the record is properly configured', examples: [true] }),
          })
          .meta({ description: 'DMARC policy record' }),
      })
      .meta({ description: 'DNS records configuration and status' }),
  }),
})

export const deleteSendersDomainsDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
})

export const putSendersDomainsDomainNameAuthenticateHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  response: z.object({
    domain_name: z
      .string()
      .meta({ description: 'Domain name that was authenticated', examples: ['mycompany.com'] }),
    message: z
      .string()
      .meta({
        description: 'Success message confirming authentication',
        examples: ['Domain has been authenticated successfully.'],
      }),
  }),
})

export const getSendersIpsHandler = defineHandler({
  response: z.object({
    ips: z
      .array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the dedicated IP', examples: [1] }),
          active: z
            .boolean()
            .meta({
              description: 'Status of the IP (true=active, false=inactive)',
              examples: [true],
            }),
          domain: z
            .string()
            .meta({
              description: 'Domain associated to the IP',
              examples: ['mailing.enterprise.com'],
            }),
          ip: z.string().meta({ description: 'Dedicated IP address', examples: ['192.168.1.100'] }),
        }),
      )
      .meta({
        description:
          'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
      }),
  }),
})

export const putSendersSenderIdHandler = defineHandler({
  param: z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    email: z
      .email()
      .meta({
        description: 'From Email to update the sender',
        examples: ['newsupport@mycompany.com'],
      })
      .exactOptional(),
    ips: z
      .array(
        z.object({
          domain: z.string().meta({ description: 'Domain of the IP', examples: ['mycompany.com'] }),
          ip: z
            .string()
            .meta({
              description: 'Dedicated IP available in your account',
              examples: ['192.168.1.100'],
            }),
          weight: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(100n))
            .meta({
              description:
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              examples: [50],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'From Name to update the sender', examples: ['Support Team'] })
      .exactOptional(),
  }),
})

export const deleteSendersSenderIdHandler = defineHandler({
  param: z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getSendersSenderIdIpsHandler = defineHandler({
  param: z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    ips: z
      .array(
        z.object({
          domain: z
            .string()
            .meta({
              description: 'Domain associated to the IP',
              examples: ['mailing.enterprise.com'],
            }),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the dedicated IP', examples: [3] }),
          ip: z.string().meta({ description: 'Dedicated IP address', examples: ['192.168.1.100'] }),
          weight: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Weight of the IP for this sender', examples: [75] }),
        }),
      )
      .meta({
        description:
          'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
      }),
  }),
})

export const putSendersSenderIdValidateHandler = defineHandler({
  param: z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    otp: z
      .int()
      .min(100000)
      .max(999999)
      .meta({ description: '6 digit OTP received on email', examples: [123456] }),
  }),
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    type: z
      .enum(['marketing', 'transactional', 'inbound'])
      .default('transactional')
      .exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({ webhooks: z.array(GetWebhookSchema) }),
})

export const postWebhooksHandler = defineHandler({
  json: z.object({
    auth: z
      .object({
        token: z
          .string()
          .meta({ description: 'Webhook authentication token', examples: ['test-auth-token1234'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Type of authentication', examples: ['bearer'] })
          .exactOptional(),
      })
      .meta({ description: 'Add authentication on webhook url' })
      .exactOptional(),
    batched: z
      .boolean()
      .meta({ description: 'To send batched webhooks', examples: [true] })
      .exactOptional(),
    channel: z
      .enum(['email', 'sms'])
      .default('email')
      .meta({ description: 'Channel of the webhook', examples: ['email'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of the webhook',
        examples: ['Webhook triggered on unsubscription'],
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({
        description: 'Inbound domain of webhook, required in case of event type\n`inbound`',
        examples: ['example.com'],
      })
      .exactOptional(),
    events: z
      .array(
        z
          .enum([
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
          ])
          .meta({ examples: ['unsubscribed'] }),
      )
      .meta({
        description:
          'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          key: z
            .string()
            .meta({ description: 'Header key name', examples: ['cf-secret'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Header value', examples: ['test-header-value'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Custom headers to be send with webhooks' })
      .exactOptional(),
    type: z
      .enum(['transactional', 'marketing', 'inbound'])
      .default('transactional')
      .meta({ description: 'Type of the webhook', examples: ['marketing'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] }),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const postWebhooksExportHandler = defineHandler({
  json: z.xor([
    z.object({
      days: z
        .int()
        .meta({
          description:
            "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
          examples: [7],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description: 'Filter the history for a specific email',
          examples: ['example@brevo.com'],
        })
        .exactOptional(),
      endDate: z
        .string()
        .meta({
          description:
            'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
          examples: ['2023-02-17'],
        })
        .exactOptional(),
      event: z
        .enum([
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
        ])
        .meta({
          description: 'Filter the history for a specific event type',
          examples: ['request'],
        }),
      messageId: z
        .string()
        .meta({
          description:
            'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
          examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'],
        })
        .exactOptional(),
      notifyURL: z
        .string()
        .meta({
          description: 'Webhook URL to receive CSV file link',
          examples: ['https://brevo.com'],
        }),
      sort: z
        .string()
        .meta({ description: 'Sorting order of records (asc or desc)', examples: ['desc'] })
        .exactOptional(),
      startDate: z
        .string()
        .meta({
          description:
            'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
          examples: ['2023-02-13'],
        })
        .exactOptional(),
      type: z
        .enum(['transactional', 'marketing'])
        .meta({
          description: 'Filter the history based on webhook type',
          examples: ['transactional'],
        }),
      webhookId: z
        .int()
        .meta({ description: 'Filter the history for a specific webhook id', examples: [2345] })
        .exactOptional(),
    }),
  ]),
  response: z.object({
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the process created', examples: [78] }),
  }),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.coerce.bigint().pipe(z.int64()) }),
  response: GetWebhookSchema,
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    auth: z
      .object({
        token: z
          .string()
          .meta({ description: 'Webhook authentication token', examples: ['test-auth-token1234'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Type of authentication', examples: ['bearer'] })
          .exactOptional(),
      })
      .meta({ description: 'Add authentication on webhook url' })
      .exactOptional(),
    batched: z
      .boolean()
      .meta({ description: 'To send batched webhooks', examples: [true] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of the webhook',
        examples: ['Webhook triggered on contact hardbounce'],
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({
        description: 'Inbound domain of webhook, used in case of event type `inbound`',
        examples: ['example.com'],
      })
      .exactOptional(),
    events: z
      .array(
        z
          .enum([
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
          ])
          .meta({ examples: ['hardBounce'] }),
      )
      .meta({
        description:
          '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          key: z
            .string()
            .meta({ description: 'Header key name', examples: ['cf-secret'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Header value', examples: ['test-header-value'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Custom headers to be send with webhooks' })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] })
      .exactOptional(),
  }),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getFeedsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    authType: z.enum(['basic', 'token', 'noAuth']).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: z.object({
    count: z.int().meta({ description: 'Total number of feeds', examples: [18] }),
    feeds: z
      .array(
        z.object({
          id: z
            .uuidv4()
            .meta({
              description: 'Unique identifier of the feed',
              examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
            }),
          name: z
            .string()
            .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
          url: z
            .url()
            .meta({
              description: 'URL of the external data source',
              examples: ['https://api.example.com/products'],
            }),
          authType: z
            .enum(['basic', 'token', 'noAuth'])
            .meta({
              description: 'Authentication type for accessing the feed',
              examples: ['token'],
            }),
          username: z
            .string()
            .meta({
              description:
                "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
              examples: ['apiuser'],
            })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
              examples: ['apipass'],
            })
            .exactOptional(),
          token: z
            .string()
            .meta({
              description:
                "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
              examples: ['abc123token456'],
            })
            .exactOptional(),
          maxRetries: z
            .int()
            .min(1)
            .max(5)
            .meta({
              description: 'Maximum number of retry attempts for failed requests',
              examples: [3],
            }),
          cache: z
            .boolean()
            .meta({ description: 'Whether to cache the feed response', examples: [true] }),
          headers: z
            .array(
              z.object({
                name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
                value: z
                  .string()
                  .meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
              }),
            )
            .nullable()
            .meta({ description: 'Custom HTTP headers for the feed request' })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Feed creation timestamp',
              examples: ['2025-09-18T13:29:27.208Z'],
            }),
          modifiedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Feed last modification timestamp',
              examples: ['2025-09-18T13:29:27.208Z'],
            }),
        }),
      )
      .meta({ description: 'List of external feeds' }),
  }),
})

export const postFeedsHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
    url: z
      .url()
      .meta({
        description: 'URL of the external data source',
        examples: ['https://api.example.com/products'],
      }),
    authType: z
      .enum(['basic', 'token', 'noAuth'])
      .default('noAuth')
      .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description: "Username for basic authentication (required if authType is 'basic')",
        examples: ['api_user'],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description: "Password for basic authentication (required if authType is 'basic')",
        examples: ['secure_pass123'],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: "Token for token-based authentication (required if authType is 'token')",
        examples: ['token_abc123'],
      })
      .exactOptional(),
    maxRetries: z
      .int()
      .min(1)
      .max(5)
      .default(5)
      .meta({ description: 'Maximum number of retry attempts for failed requests', examples: [3] })
      .exactOptional(),
    cache: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to cache the feed response', examples: [true] })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
          value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
        }),
      )
      .meta({ description: 'Custom HTTP headers for the feed request' })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .uuidv4()
      .meta({
        description: 'UUID of the created feed',
        examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
      }),
  }),
})

export const getFeedsUuidHandler = defineHandler({
  param: z.object({ uuid: z.uuidv4() }),
  response: z.object({
    id: z
      .uuidv4()
      .meta({
        description: 'Unique identifier of the feed',
        examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
      }),
    name: z.string().meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
    url: z
      .url()
      .meta({
        description: 'URL of the external data source',
        examples: ['https://api.example.com/products'],
      }),
    authType: z
      .enum(['basic', 'token', 'noAuth'])
      .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] }),
    username: z
      .string()
      .nullable()
      .meta({
        description:
          "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        examples: ['api_user'],
      })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .meta({
        description:
          "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        examples: ['secure_pass123'],
      })
      .exactOptional(),
    token: z
      .string()
      .nullable()
      .meta({
        description:
          "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
        examples: ['token_abc123'],
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
          value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
        }),
      )
      .nullable()
      .meta({ description: 'Custom HTTP headers for the feed request' })
      .exactOptional(),
    maxRetries: z
      .int()
      .min(1)
      .max(5)
      .meta({ description: 'Maximum number of retry attempts for failed requests', examples: [3] }),
    cache: z
      .boolean()
      .meta({ description: 'Whether to cache the feed response', examples: [true] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Feed creation timestamp', examples: ['2025-09-18T13:29:27.208Z'] }),
    modifiedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Feed last modification timestamp',
        examples: ['2025-09-18T13:29:27.208Z'],
      }),
  }),
})

export const putFeedsUuidHandler = defineHandler({
  param: z.object({ uuid: z.uuidv4() }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'Name of the feed', examples: ['Updated Product Catalog'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'URL of the external data source',
        examples: ['https://api.newstore.com/products/v2'],
      })
      .exactOptional(),
    authType: z
      .enum(['basic', 'token', 'noAuth'])
      .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Username for basic authentication', examples: ['apiuser'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Password for basic authentication', examples: ['newsecurepass456'] })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'Token for token-based authentication',
        examples: ['newabc123token789'],
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Header name', examples: ['X-API-Version'] }),
          value: z.string().meta({ description: 'Header value', examples: ['v2'] }),
        }),
      )
      .meta({ description: 'Custom HTTP headers for the feed request' })
      .exactOptional(),
    maxRetries: z
      .int()
      .min(1)
      .max(5)
      .meta({ description: 'Maximum number of retry attempts for failed requests', examples: [3] })
      .exactOptional(),
    cache: z
      .boolean()
      .meta({ description: 'Whether to cache the feed response', examples: [true] })
      .exactOptional(),
  }),
})

export const deleteFeedsUuidHandler = defineHandler({ param: z.object({ uuid: z.uuidv4() }) })

export const postObjectsObjectTypeBatchUpsertHandler = defineHandler({
  param: z.object({ object_type: z.string().meta({ examples: ['vehicle'] }) }),
  json: z.object({
    records: z
      .array(
        z.xor([
          z.object({
            associations: z
              .array(
                z.object({
                  object_type: z
                    .string()
                    .meta({ description: 'Type of the associated object', examples: ['garage'] }),
                  action: z
                    .enum(['link', 'unlink'])
                    .meta({
                      description:
                        'Action to perform on the association. - `link`: Create association between records (default if not provided) - `unlink`: Remove association between records. Idempotent — unlinking a non-existing association is a no-op success.\n',
                      examples: ['link'],
                    })
                    .exactOptional(),
                  records: z
                    .array(
                      z.object({
                        identifiers: z
                          .object({
                            ext_id: z
                              .string()
                              .meta({
                                description: 'External ID of the associated record in your system.',
                                examples: ['9ab4c8d2ef'],
                              })
                              .exactOptional(),
                            id: z
                              .int()
                              .meta({
                                description:
                                  'Internal ID of the associated object record generated by Brevo.',
                                examples: [435435],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Identifiers for the associated object record. Provide either `ext_id` or `id`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .min(1)
                    .max(100),
                }),
              )
              .min(0)
              .max(10)
              .meta({
                description:
                  'List of associations for the object record. Maximum 20 total entries allowed, with a maximum of 10 link actions and 10 unlink actions. Each entry specifies an object_type and an action (link or unlink). Unlink is idempotent — removing a non-existing association does not return an error. Both associated records must already exist before creating a link.\n',
              })
              .exactOptional(),
            attributes: z
              .object({})
              .meta({
                description:
                  'Key-value pairs of attribute data for the object record. Each key must be the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be accepted — unknown keys are silently ignored. Minimum 1 attribute is required.\n\nFor `category` or `multiple_category` attributes, set the value to the option **key** (not the option label or option ID). You can find available option keys in the `options` array returned by the GET attributes endpoint, or in the frontend under each attribute\'s settings.\n\nFor example, use the option key "hybrid" not the label "Hybrid" — using the label will be silently ignored.\n\nFor `multiple_choice` type, pass an **array of option keys** (not display labels). For example, if options have keys `"sunroof"` and `"leather_seats"`, pass `["sunroof", "leather_seats"]`.\n',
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
              })
              .exactOptional(),
            identifiers: z
              .object({
                ext_id: z
                  .string()
                  .meta({
                    description:
                      'ext_id is ID of record in the external system that client wants to store in the object system.',
                  })
                  .exactOptional(),
                id: z
                  .int()
                  .meta({
                    description: 'Internal ID of the object record generated by Brevo',
                    examples: [16789],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID — can only be used for **updating** existing records, not for creation.\nNOTE:\n- This is an optional field. If no identifier is provided, Brevo auto-generates an internal ID that you can use for future operations.\n- If both `ext_id` and `id` are provided, `id` takes precedence and the operation is treated as an update. It is recommended to provide only one identifier per record.\n",
                examples: [{ ext_id: '507f1f77bc' }],
              })
              .exactOptional(),
          }),
        ]),
      )
      .min(1)
      .max(1000)
      .meta({
        description:
          'List of object records to be upsert. Each record can have attributes, identifiers, and associations.',
      }),
  }),
  response: z.object({
    message: z
      .string()
      .meta({ examples: ['Batch object records are being processed'] })
      .exactOptional(),
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique Id for the batch process used to track the status of the batch. **How to use this processId:**   Refer to the [Get process status API](https://developers.brevo.com/reference/get-process) to check the execution status of this batch using the returned `processId`.',
        examples: [21],
      })
      .exactOptional(),
  }),
})

export const getObjectsObjectTypeRecordsHandler = defineHandler({
  param: z.object({ object_type: z.string().meta({ examples: ['vehicle'] }) }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)),
    page_num: z.coerce.bigint().pipe(z.int64().min(1n)),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    association: z.enum(['true', 'false']).exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of object records for an object type.', examples: [350] })
      .exactOptional(),
    records: z
      .array(
        z.object({
          associations: z
            .array(
              z.xor([
                z.object({
                  object_type: z
                    .string()
                    .meta({ description: 'Type of the associated object', examples: ['garage'] })
                    .exactOptional(),
                  records: z
                    .array(
                      z.xor([
                        z.object({
                          identifiers: z
                            .object({
                              id: z
                                .int()
                                .meta({
                                  description:
                                    'Internal ID of the object record generated by Brevo',
                                  examples: [12345],
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Identifiers attached with the associated object record.',
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          identifiers: z
                            .object({
                              id: z
                                .int()
                                .meta({
                                  description:
                                    'Internal ID of the object record generated by Brevo',
                                  examples: [45678],
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Identifiers attached with the associated object record.',
                            })
                            .exactOptional(),
                        }),
                      ]),
                    )
                    .exactOptional(),
                }),
                z.object({
                  object_type: z
                    .string()
                    .meta({ description: 'Type of the associated object', examples: ['insurance'] })
                    .exactOptional(),
                  records: z
                    .array(
                      z.xor([
                        z.object({
                          identifiers: z
                            .object({
                              id: z
                                .int()
                                .meta({
                                  description:
                                    'Internal ID of the insurance object record generated by Brevo',
                                  examples: [98765],
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Identifiers attached with the associated object record. Only includes the internal ID.',
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          identifiers: z
                            .object({
                              id: z
                                .int()
                                .meta({
                                  description:
                                    'Internal ID of the insurance object record generated by Brevo',
                                  examples: [87654],
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Identifiers attached with the associated object record. Only includes the internal ID.',
                            })
                            .exactOptional(),
                        }),
                      ]),
                    )
                    .exactOptional(),
                }),
              ]),
            )
            .meta({
              description:
                'List of associations for the object record. If association query param is true it will return 5 associated records per association.',
            })
            .exactOptional(),
          attributes: z
            .object({})
            .meta({
              description:
                'Key-value pairs of attribute data for the object record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be present.\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\n',
              examples: [
                {
                  make: 'Toyota',
                  model: 'Corolla',
                  color: 'Black',
                  year: 2020,
                  engine_type: 'hybrid',
                },
              ],
            })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Timestamp when the object record was created',
              examples: ['2025-07-22T10:20:30Z'],
            })
            .exactOptional(),
          identifiers: z
            .object({
              ext_id: z
                .string()
                .meta({
                  description: 'External ID of the record in your system.',
                  examples: ['507f1f77bc'],
                })
                .exactOptional(),
              id: z
                .int()
                .meta({
                  description: 'Internal ID of the object record generated by Brevo.',
                  examples: [16789],
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID.\n",
            })
            .exactOptional(),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Timestamp when the object record was last updated',
              examples: ['2025-07-22T10:20:30Z'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postObjectsObjectTypeBatchDeleteHandler = defineHandler({
  param: z.object({ object_type: z.string().meta({ examples: ['vehicle'] }) }),
  json: z.object({
    identifiers: z
      .xor([
        z.object({
          ids: z
            .array(z.int())
            .max(1000)
            .meta({ description: 'List of object record IDs', examples: [[101, 102, 103]] }),
        }),
        z.object({
          ext_ids: z
            .array(z.string())
            .max(1000)
            .meta({
              description: 'List of external record identifiers',
              examples: [['ext-001', 'ext-002']],
            }),
        }),
      ])
      .meta({
        description:
          'Either `ids` or `ext_ids` must be provided, but not both in the same request.',
      })
      .exactOptional(),
  }),
  response: z.object({
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Identifier for batch process tracking', examples: [21] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['Batch object records are being processed for deletion'] })
      .exactOptional(),
  }),
})

export const getObjectsObjectTypeAssociatedRecordsHandler = defineHandler({
  param: z.object({ object_type: z.string().meta({ examples: ['vehicle'] }) }),
  query: z.object({
    id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n))
      .meta({ examples: [16789] })
      .exactOptional(),
    ext_id: z
      .string()
      .meta({ examples: ['507f1f77bc'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['jane.doe@example.com'] })
      .exactOptional(),
    sms: z
      .string()
      .meta({ examples: ['33612345678'] })
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(5),
      )
      .exactOptional(),
    offset: z.coerce
      .bigint()
      .pipe(z.int64().min(0n))
      .default(0n)
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    has_more: z
      .boolean()
      .meta({
        description: '`true` when at least one more associated record exists after this page.',
        examples: [true],
      })
      .exactOptional(),
    items: z
      .array(
        z.object({
          object: z
            .object({
              attributes: z
                .object({})
                .meta({
                  description:
                    'Key-value pairs of attribute data for the associated record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type").\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\nFor contacts, attribute keys are returned in lowercase, for example `email`, `first_name`, `last_name`, `sms` and `ext_id`.\n',
                  examples: [{ name: 'Downtown Motors', city: 'Paris' }],
                })
                .exactOptional(),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Timestamp when the associated record was created. Not returned for contacts.',
                  examples: ['2026-07-22T10:20:30Z'],
                })
                .exactOptional(),
              ext_id: z
                .string()
                .meta({
                  description:
                    'External ID of the associated record in your system. Not returned for contacts, whose external ID is available as `attributes.ext_id`.',
                  examples: ['f7e8d9c0ba'],
                })
                .exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Internal ID of the associated record generated by Brevo.',
                  examples: [12345],
                })
                .exactOptional(),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Timestamp when the associated record was last updated. Not returned for contacts.',
                  examples: ['2026-07-22T10:20:30Z'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The associated record. `ext_id`, `attributes`, `created_at` and `updated_at` are omitted when they are not available for the record.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'Object type of the associated record.', examples: ['garage'] })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Associated records for this page, up to 20 per page. Fewer when the last page is reached, empty when the source record has no matching associations.',
      })
      .exactOptional(),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The offset that was requested.', examples: [0] })
      .exactOptional(),
  }),
})

export const getContactsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    modifiedSince: z.string().exactOptional(),
    createdSince: z.string().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())).max(20),
      )
      .exactOptional(),
    segmentId: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
    listIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: GetContactsSchema,
})

export const postContactsHandler = defineHandler({
  json: z.object({
    attributes: z
      .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
      .meta({
        description:
          'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
        examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
      })
      .exactOptional(),
    email: z
      .email()
      .meta({
        description:
          'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
        examples: ['elly@example.com'],
      })
      .exactOptional(),
    emailBlacklisted: z
      .boolean()
      .meta({
        description: 'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
        examples: [false],
      })
      .exactOptional(),
    ext_id: z
      .string()
      .meta({ description: 'Pass your own Id to create a contact.', examples: ['externalId'] })
      .exactOptional(),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the list to add the contact to', examples: [36] }),
      )
      .meta({ description: 'Ids of the lists to add the contact to' })
      .exactOptional(),
    smsBlacklisted: z
      .boolean()
      .meta({
        description: 'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
        examples: [false],
      })
      .exactOptional(),
    smtpBlacklistSender: z
      .array(z.email())
      .meta({
        description:
          'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
      })
      .exactOptional(),
    updateEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Facilitate to update the existing contact in the same request (updateEnabled = true)',
        examples: [false],
      })
      .exactOptional(),
    forceMerge: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
        examples: [true],
      })
      .exactOptional(),
    getId: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, the response returns the `id` of the surviving contact after merge.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the contact when a new contact is created', examples: [122] })
      .exactOptional(),
  }),
})

export const getContactsAttributesHandler = defineHandler({
  response: z.object({
    attributes: z
      .array(
        z.object({
          calculatedValue: z
            .string()
            .meta({
              description: 'Calculated value formula',
              examples: ['COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]'],
            })
            .exactOptional(),
          category: z
            .enum(['normal', 'transactional', 'category', 'calculated', 'global'])
            .meta({ description: 'Category of the attribute', examples: ['category'] }),
          enumeration: z
            .array(
              z.object({
                label: z
                  .string()
                  .meta({
                    description: 'Label of the "category" type attribute',
                    examples: ['Women'],
                  }),
                value: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                    examples: [1],
                  }),
                valueStr: z
                  .string()
                  .meta({
                    description:
                      'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                    examples: ['1'],
                  }),
              }),
            )
            .meta({ description: 'Parameter only available for "category" type attributes.' })
            .exactOptional(),
          multiCategoryOptions: z
            .array(
              z
                .string()
                .meta({
                  description: 'Options of the "multiple-choice" type attribute',
                  examples: ['USA'],
                }),
            )
            .meta({
              description: 'Parameter only available for "multiple-choice" type attributes.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the attribute', examples: ['LASTNAME'] }),
          type: z
            .enum(['text', 'date', 'float', 'id', 'boolean', 'multiple-choice', 'user'])
            .meta({ description: 'Type of the attribute', examples: ['text'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Listing of available contact attributes in your account' }),
  }),
})

export const putContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: z.object({
    attributeCategory: z.enum(['category', 'calculated', 'global', 'normal']),
    attributeName: z.string(),
  }),
  json: z.object({
    enumeration: z
      .array(
        z.object({
          label: z.string().meta({ description: 'Label of the value', examples: ['Men'] }),
          value: z.int().meta({ description: 'Id of the value', examples: [1] }),
        }),
      )
      .meta({
        description:
          'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
      })
      .exactOptional(),
    multiCategoryOptions: z
      .array(z.string())
      .meta({
        description:
          'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
      })
      .exactOptional(),
  }),
})

export const postContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: z.object({
    attributeCategory: z.enum(['normal', 'transactional', 'category', 'calculated', 'global']),
    attributeName: z.string(),
  }),
  json: z.object({
    enumeration: z
      .array(
        z.object({
          label: z.string().meta({ description: 'Label of the value', examples: ['Women'] }),
          value: z.int().meta({ description: 'Id of the value', examples: [1] }),
        }),
      )
      .meta({
        description:
          'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
      })
      .exactOptional(),
    isRecurring: z
      .boolean()
      .meta({
        description:
          "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        examples: [true],
      })
      .exactOptional(),
    multiCategoryOptions: z
      .array(z.string())
      .meta({
        description:
          'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
      })
      .exactOptional(),
    type: z
      .enum(['text', 'date', 'float', 'boolean', 'id', 'category', 'multiple-choice', 'user'])
      .meta({
        description:
          "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
        examples: ['text'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
        examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
      })
      .exactOptional(),
  }),
})

export const deleteContactsAttributesAttributeCategoryAttributeNameHandler = defineHandler({
  param: z.object({
    attributeCategory: z.enum(['normal', 'transactional', 'category', 'calculated', 'global']),
    attributeName: z.string(),
  }),
})

export const deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionHandler =
  defineHandler({
    param: z.object({
      attributeType: z.literal('multiple-choice'),
      multipleChoiceAttribute: z.string(),
      multipleChoiceAttributeOption: z.string(),
    }),
  })

export const postContactsBatchHandler = defineHandler({
  json: z.object({
    contacts: z
      .array(
        z.object({
          attributes: z
            .record(z.string(), z.any())
            .meta({
              description:
                'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
              examples: [{ EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' }],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({
              description:
                'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
              examples: ['elly@example.com'],
            })
            .exactOptional(),
          emailBlacklisted: z
            .boolean()
            .meta({
              description:
                'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
              examples: [false],
            })
            .exactOptional(),
          ext_id: z
            .string()
            .meta({
              description: 'Pass your own Id to update ext_id of a contact.',
              examples: ['UpdateExternalId'],
            })
            .exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
              examples: [31],
            })
            .exactOptional(),
          listIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Id of the list to add the contact to', examples: [65] }),
            )
            .meta({ description: 'Ids of the lists to add the contact to' })
            .exactOptional(),
          sms: z
            .string()
            .meta({
              description:
                'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
              examples: ['+91xxxxxxxxxx'],
            })
            .exactOptional(),
          smsBlacklisted: z
            .boolean()
            .meta({
              description:
                'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
              examples: [true],
            })
            .exactOptional(),
          smtpBlacklistSender: z
            .array(z.email())
            .meta({
              description:
                'transactional email forbidden sender for contact. Use only for email Contact',
            })
            .exactOptional(),
          unlinkListIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Id of the list to remove the contact from', examples: [36] }),
            )
            .meta({ description: 'Ids of the lists to remove the contact from' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of contacts to be updated' })
      .exactOptional(),
  }),
})

export const postContactsDoubleOptinConfirmationHandler = defineHandler({
  json: z.object({
    attributes: z
      .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
      .meta({
        description:
          "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
        examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
      })
      .exactOptional(),
    contactPixelTrackingConsent: z
      .boolean()
      .meta({
        description:
          'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
        examples: [true],
      })
      .exactOptional(),
    email: z
      .email()
      .meta({
        description:
          'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
        examples: ['elly@example.com'],
      }),
    excludeListIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the list', examples: [36] }),
      )
      .meta({ description: 'Lists under user account where contact should not be added' })
      .exactOptional(),
    includeListIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the list', examples: [36] }),
      )
      .meta({ description: 'Lists under user account where contact should be added' }),
    redirectionUrl: z
      .url()
      .meta({
        description:
          'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
        examples: ['http://requestb.in/173lyyx1'],
      }),
    templateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the Double opt-in (DOI) template', examples: [2] }),
  }),
})

export const postContactsExportHandler = defineHandler({
  json: z.object({
    customContactFilter: z
      .object({
        actionForContacts: z
          .enum(['allContacts', 'subscribed', 'unsubscribed', 'unsubscribedPerList'])
          .meta({
            description:
              '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
          })
          .exactOptional(),
        actionForEmailCampaigns: z
          .enum([
            'openers',
            'nonOpeners',
            'clickers',
            'nonClickers',
            'unsubscribed',
            'hardBounces',
            'softBounces',
          ])
          .meta({
            description:
              '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
          })
          .exactOptional(),
        actionForSmsCampaigns: z
          .enum(['hardBounces', 'softBounces', 'unsubscribed'])
          .meta({
            description:
              '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
          })
          .exactOptional(),
        createdSince: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
            examples: ['2026-10-01T00:00:00.000Z'],
          })
          .exactOptional(),
        emailCampaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
            examples: [12],
          })
          .exactOptional(),
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
            examples: [2],
          })
          .exactOptional(),
        modifiedSince: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
            examples: ['2026-10-01T00:00:00.000Z'],
          })
          .exactOptional(),
        segmentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
            examples: [2],
          })
          .exactOptional(),
        smsCampaignId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
            examples: [12],
          })
          .exactOptional(),
      })
      .meta({ description: 'Set the filter for the contacts to be exported.\n' }),
    disableNotification: z
      .boolean()
      .default(false)
      .meta({
        description:
          'To avoid generating the email notification upon contact export, pass **true**',
        examples: [false],
      })
      .exactOptional(),
    exportAttributes: z
      .array(z.string().meta({ examples: ['NAME'] }))
      .meta({
        description:
          "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
      })
      .exactOptional(),
    exportMandatoryAttributes: z
      .boolean()
      .default(true)
      .meta({
        description: 'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
        examples: [false],
      })
      .exactOptional(),
    exportMetadata: z
      .array(z.string().meta({ examples: ['_listIds'] }))
      .meta({
        description: 'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
      })
      .exactOptional(),
    exportDateInUTC: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
        examples: [true],
      })
      .exactOptional(),
    exportSubscriptionStatus: z
      .array(z.string().meta({ examples: ['email_marketing'] }))
      .meta({
        description:
          'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
      })
      .exactOptional(),
    notifyUrl: z
      .url()
      .meta({
        description:
          'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        examples: ['http://requestb.in/173lyyx1'],
      })
      .exactOptional(),
  }),
  response: z.object({
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the process created', examples: [78] }),
  }),
})

export const getContactsFoldersHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of folders available in your account', examples: [10] })
      .exactOptional(),
    folders: z.array(GetFolderSchema).exactOptional(),
  }),
})

export const postContactsFoldersHandler = defineHandler({
  json: CreateUpdateFolderSchema,
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const getContactsFoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.coerce.bigint().pipe(z.int64()) }),
  response: GetFolderSchema,
})

export const putContactsFoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateUpdateFolderSchema,
})

export const deleteContactsFoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getContactsFoldersFolderIdListsHandler = defineHandler({
  param: z.object({ folderId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of lists in the folder', examples: [6] })
      .exactOptional(),
    lists: z.array(GetListSchema).exactOptional(),
  }),
})

export const postContactsImportHandler = defineHandler({
  json: z.object({
    disableNotification: z
      .boolean()
      .default(false)
      .meta({ description: 'To disable email notification', examples: [false] })
      .exactOptional(),
    emailBlacklist: z
      .boolean()
      .default(false)
      .meta({ description: 'To blacklist all the contacts for email', examples: [false] })
      .exactOptional(),
    emptyContactsAttributes: z
      .boolean()
      .default(false)
      .meta({
        description:
          'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
        examples: [true],
      })
      .exactOptional(),
    fileBody: z
      .string()
      .meta({
        description:
          '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
        examples: [
          'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
        ],
      })
      .exactOptional(),
    fileUrl: z
      .url()
      .meta({
        description:
          '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
        examples: ['https://importfile.domain.com'],
      })
      .exactOptional(),
    jsonBody: z
      .array(
        z
          .object({
            attributes: z
              .any()
              .meta({ description: 'List of attributes to be imported' })
              .exactOptional(),
            email: z.string().exactOptional(),
          })
          .meta({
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
      )
      .meta({
        description:
          '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
      })
      .exactOptional(),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List Id in which the contacts shall be imported', examples: [76] }),
      )
      .meta({
        description:
          '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
      })
      .exactOptional(),
    consentGroupIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Consent group Id', examples: [1] }),
      )
      .meta({
        description:
          '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
      })
      .exactOptional(),
    newList: z
      .object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
            examples: [2],
          })
          .exactOptional(),
        listName: z
          .string()
          .meta({
            description:
              'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
            examples: ['ContactImport - 2017-05'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
      })
      .exactOptional(),
    notifyUrl: z
      .url()
      .meta({
        description:
          'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        examples: ['http://requestb.in/173lyyx1'],
      })
      .exactOptional(),
    smsBlacklist: z
      .boolean()
      .default(false)
      .meta({ description: 'To blacklist all the contacts for sms', examples: [false] })
      .exactOptional(),
    updateExistingContacts: z
      .boolean()
      .default(true)
      .meta({
        description: 'To facilitate the choice to update the existing contacts',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.object({
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the process created', examples: [78] }),
  }),
})

export const getContactsListsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of lists in your account', examples: [150] })
      .exactOptional(),
    lists: z
      .array(
        z.intersection(
          GetListSchema,
          z.object({
            folderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the folder', examples: [2] }),
          }),
        ),
      )
      .meta({ description: 'Listing of all the lists available in your account' })
      .exactOptional(),
  }),
})

export const postContactsListsHandler = defineHandler({
  json: z.object({
    folderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Id of the parent folder in which this list is to be created',
        examples: [2],
      }),
    name: z.string().meta({ description: 'Name of the list', examples: ['Magento Customer - ES'] }),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const getContactsListsListIdHandler = defineHandler({
  param: z.object({ listId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }),
  response: z.intersection(
    GetListSchema,
    z.object({
      campaignStats: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign', examples: [143] }),
            stats: GetCampaignStatsSchema,
          }),
        )
        .exactOptional(),
      createdAt: z
        .string()
        .meta({
          description: 'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-03-13T17:05:09Z'],
        }),
      dynamicList: z
        .boolean()
        .meta({
          description:
            'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
          examples: [false],
        })
        .exactOptional(),
      folderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the folder', examples: [2] }),
    }),
  ),
})

export const putContactsListsListIdHandler = defineHandler({
  param: z.object({ listId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    folderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
        examples: [2],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
        examples: ['Magento Customer - ES'],
      })
      .exactOptional(),
  }),
})

export const deleteContactsListsListIdHandler = defineHandler({
  param: z.object({ listId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getContactsListsListIdContactsHandler = defineHandler({
  param: z.object({ listId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    modifiedSince: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: GetContactsSchema,
})

export const postContactsListsListIdContactsAddHandler = defineHandler({
  param: z.object({ listId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.xor([
    z.object({
      emails: z
        .array(
          z
            .email()
            .meta({ description: 'Email to add to a list', examples: ['john.smith@contact.com'] }),
        )
        .min(1)
        .max(150)
        .meta({
          description:
            'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
        })
        .exactOptional(),
    }),
    z.object({
      ids: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID to add to a list', examples: [10] }),
        )
        .min(1)
        .max(150)
        .meta({
          description:
            'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
        })
        .exactOptional(),
    }),
    z.object({
      extIds: z
        .array(z.string().meta({ description: 'EXT_ID to add to a list', examples: ['ext132'] }))
        .min(1)
        .max(150)
        .meta({
          description:
            'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
        })
        .exactOptional(),
    }),
  ]),
  response: PostContactInfoSchema,
})

export const postContactsListsListIdContactsRemoveHandler = defineHandler({
  param: z.object({ listId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.xor([
    z.object({
      emails: z
        .array(
          z
            .email()
            .meta({
              description: 'Email to remove from a list',
              examples: ['john.smith@contact.com'],
            }),
        )
        .min(1)
        .max(150)
        .meta({
          description:
            "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
        })
        .exactOptional(),
    }),
    z.object({
      ids: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID to remove from a list', examples: [10] }),
        )
        .min(1)
        .max(150)
        .meta({
          description:
            "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
        })
        .exactOptional(),
    }),
    z.object({
      all: z
        .boolean()
        .meta({
          description:
            "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
          examples: [true],
        })
        .exactOptional(),
    }),
    z.object({
      extIds: z
        .array(
          z.string().meta({ description: 'EXT_ID to remove from a list', examples: ['ext132'] }),
        )
        .min(1)
        .max(150)
        .meta({
          description:
            "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
        })
        .exactOptional(),
    }),
  ]),
  response: PostContactInfoSchema,
})

export const getContactsSegmentsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of Segments in your account', examples: [10] })
      .exactOptional(),
    segments: z
      .array(
        z.object({
          categoryName: z
            .string()
            .meta({ description: 'Name of the Segment Category', examples: ['New Category'] }),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the segment', examples: [23] }),
          segmentName: z
            .string()
            .meta({ description: 'Name of the Segment', examples: ['My Segment'] }),
          updatedAt: z
            .string()
            .meta({
              description: 'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-03-13T17:05:09Z'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Listing of all the segments available in your account' })
      .exactOptional(),
  }),
})

export const getContactsConsentGroupsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(50n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().exactOptional(),
    signupMode: z.enum(['manual', 'automatic']).exactOptional(),
  }),
  response: ConsentGroupsListResponseSchema,
})

export const postContactsConsentGroupsHandler = defineHandler({
  json: CreateConsentGroupRequestSchema,
  response: ConsentGroupSchema,
})

export const getContactsConsentGroupsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ConsentGroupSchema,
})

export const putContactsConsentGroupsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateConsentGroupRequestSchema,
  response: ConsentGroupSchema,
})

export const deleteContactsConsentGroupsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getContactsIdentifierHandler = defineHandler({
  param: z.object({
    identifier: z.union([
      z.string(),
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ]),
  }),
  query: z.object({
    identifierType: z
      .enum(['email_id', 'phone_id', 'contact_id', 'ext_id', 'whatsapp_id', 'landline_number_id'])
      .exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
  }),
  response: z.intersection(
    GetContactDetailsSchema,
    z.object({
      statistics: z
        .object({
          clicked: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                links: z
                  .array(
                    z.object({
                      count: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description: 'Number of clicks on this link for the campaign',
                          examples: [1],
                        }),
                      eventTime: z
                        .string()
                        .meta({
                          description: 'UTC date-time of the event',
                          examples: ['2017-03-12T20:15:13Z'],
                        }),
                      ip: z
                        .string()
                        .meta({
                          description: 'IP from which the user has clicked on the link',
                          examples: ['165.87.3.15'],
                        }),
                      url: z
                        .string()
                        .meta({
                          description: 'URL of the clicked link',
                          examples: ['www.myshop.com'],
                        }),
                    }),
                  )
                  .meta({ description: 'Listing of the clicked links for the campaign' }),
              }),
            )
            .meta({ description: 'Listing of the clicks generated by the contact' })
            .exactOptional(),
          complaints: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .meta({ description: 'Listing of the complaints generated by the contact' })
            .exactOptional(),
          delivered: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .meta({ description: 'Listing of the delivered campaign for the contact' })
            .exactOptional(),
          hardBounces: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .meta({ description: 'Listing of the hard bounces generated by the contact' })
            .exactOptional(),
          messagesSent: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .meta({ description: 'Listing of the sent campaign for the contact' })
            .exactOptional(),
          opened: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Number of openings for the campaign', examples: [1] }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
                ip: z
                  .string()
                  .meta({
                    description: 'IP from which the user has opened the email',
                    examples: ['165.87.3.15'],
                  }),
              }),
            )
            .meta({ description: 'Listing of the openings generated by the contact' })
            .exactOptional(),
          softBounces: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .meta({ description: 'Listing of the soft bounces generated by the contact' })
            .exactOptional(),
          transacAttributes: z
            .array(z.object({}))
            .meta({ description: 'Listing of the transactional attributes for the contact' })
            .exactOptional(),
          unsubscriptions: z
            .object({
              adminUnsubscription: z
                .array(
                  z.object({
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has been unsubscribed',
                        examples: ['165.87.3.15'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Contact has been unsubscribed from the administrator' }),
              userUnsubscription: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has unsubscribed',
                        examples: ['165.87.3.15'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Contact unsubscribe via unsubscription link in a campaign' }),
            })
            .meta({ description: 'Listing of the unsubscription for the contact' })
            .exactOptional(),
        })
        .meta({ description: 'Campaign statistics of the contact' }),
    }),
  ),
})

export const putContactsIdentifierHandler = defineHandler({
  param: z.object({
    identifier: z.union([
      z.string(),
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ]),
  }),
  query: z.object({
    identifierType: z
      .enum(['email_id', 'contact_id', 'ext_id', 'phone_id', 'whatsapp_id', 'landline_number_id'])
      .exactOptional(),
  }),
  json: z.object({
    attributes: z
      .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
      .meta({
        description:
          'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
        examples: [
          {
            COUNTRIES: ['India', 'China'],
            EMAIL: 'newemail@domain.com',
            FNAME: 'Ellie',
            LNAME: 'Roger',
          },
        ],
      })
      .exactOptional(),
    emailBlacklisted: z
      .boolean()
      .meta({
        description:
          'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
        examples: [false],
      })
      .exactOptional(),
    ext_id: z
      .string()
      .meta({
        description: 'Pass your own Id to update ext_id of a contact.',
        examples: ['updateExternalId'],
      })
      .exactOptional(),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the list to add the contact to', examples: [65] }),
      )
      .meta({ description: 'Ids of the lists to add the contact to' })
      .exactOptional(),
    smsBlacklisted: z
      .boolean()
      .meta({
        description:
          'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
        examples: [true],
      })
      .exactOptional(),
    smtpBlacklistSender: z
      .array(z.email())
      .meta({
        description: 'transactional email forbidden sender for contact. Use only for email Contact',
      })
      .exactOptional(),
    unlinkListIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the list to remove the contact from', examples: [36] }),
      )
      .meta({ description: 'Ids of the lists to remove the contact from' })
      .exactOptional(),
    forceMerge: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
        examples: [true],
      })
      .exactOptional(),
  }),
})

export const deleteContactsIdentifierHandler = defineHandler({
  param: z.object({
    identifier: z.union([
      z.string(),
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ]),
  }),
  query: z.object({
    identifierType: z
      .enum(['email_id', 'contact_id', 'ext_id', 'phone_id', 'whatsapp_id', 'landline_number_id'])
      .exactOptional(),
  }),
})

export const getContactsIdentifierCampaignStatsHandler = defineHandler({
  param: z.object({
    identifier: z.union([
      z.string(),
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ]),
  }),
  query: z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }),
  response: z
    .object({
      clicked: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            links: z.array(
              z.object({
                count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'Number of clicks on this link for the campaign',
                    examples: [1],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
                ip: z
                  .string()
                  .meta({
                    description: 'IP from which the user has clicked on the link',
                    examples: ['165.87.3.15'],
                  }),
                url: z
                  .string()
                  .meta({ description: 'URL of the clicked link', examples: ['www.myshop.com'] }),
              }),
            ),
          }),
        )
        .exactOptional(),
      complaints: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            eventTime: z
              .string()
              .meta({
                description: 'UTC date-time of the event',
                examples: ['2017-03-12T20:15:13Z'],
              }),
          }),
        )
        .exactOptional(),
      delivered: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            eventTime: z
              .string()
              .meta({
                description: 'UTC date-time of the event',
                examples: ['2017-03-12T20:15:13Z'],
              }),
          }),
        )
        .exactOptional(),
      hardBounces: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            eventTime: z
              .string()
              .meta({
                description: 'UTC date-time of the event',
                examples: ['2017-03-12T20:15:13Z'],
              }),
          }),
        )
        .exactOptional(),
      messagesSent: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            eventTime: z
              .string()
              .meta({
                description: 'UTC date-time of the event',
                examples: ['2017-03-12T20:15:13Z'],
              }),
          }),
        )
        .exactOptional(),
      opened: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Number of openings of the campaign', examples: [3] }),
            eventTime: z
              .string()
              .meta({
                description: 'UTC date-time of the event',
                examples: ['2017-03-12T20:15:13Z'],
              }),
            ip: z
              .string()
              .meta({
                description: 'IP from which the user has opened the campaign',
                examples: ['165.87.3.15'],
              }),
          }),
        )
        .exactOptional(),
      softBounces: z
        .array(
          z.object({
            campaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the campaign which generated the event', examples: [3] }),
            eventTime: z
              .string()
              .meta({
                description: 'UTC date-time of the event',
                examples: ['2017-03-12T20:15:13Z'],
              }),
          }),
        )
        .exactOptional(),
      transacAttributes: z
        .array(
          z.object({
            orderDate: z.iso
              .date()
              .meta({ description: 'Date of the order', examples: ['2017-03-12'] }),
            orderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the order', examples: [248] }),
            orderPrice: z.float32().meta({ description: 'Price of the order', examples: [24.99] }),
          }),
        )
        .exactOptional(),
      unsubscriptions: z
        .object({
          adminUnsubscription: z
            .array(
              z.object({
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
                ip: z
                  .string()
                  .meta({
                    description: 'IP from which the user has been unsubscribed',
                    examples: ['165.87.3.15'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Contact has been unsubscribed from the administrator' }),
          userUnsubscription: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
                ip: z
                  .string()
                  .meta({
                    description: 'IP from which the user has unsubscribed',
                    examples: ['165.87.3.15'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'Contact has unsubscribed via the unsubscription link in the email',
            }),
        })
        .exactOptional(),
    })
    .meta({ description: 'Campaign Statistics for the contact' }),
})

export const postConversationsAgentOnlinePingHandler = defineHandler({
  json: z.object({
    agentEmail: z
      .email()
      .meta({
        description:
          "Agent's email address. When sending online pings from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address. If there's no agent with the specified email address in your Brevo organization, a dummy agent will be created automatically.",
      })
      .exactOptional(),
    agentId: z
      .string()
      .meta({
        description:
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
      })
      .exactOptional(),
    agentName: z.string().meta({ description: "Agent's name." }).exactOptional(),
    receivedFrom: z
      .string()
      .meta({
        description: 'Mark your messages to distinguish messages created by you from the others.',
      })
      .exactOptional(),
  }),
})

export const postConversationsMessagesHandler = defineHandler({
  json: z.object({
    agentEmail: z
      .email()
      .meta({
        description:
          "Agent's email address. When sending messages from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address.",
      })
      .exactOptional(),
    agentId: z
      .string()
      .meta({
        description:
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
      })
      .exactOptional(),
    agentName: z.string().meta({ description: "Agent's name." }).exactOptional(),
    receivedFrom: z
      .string()
      .meta({
        description: 'Mark your messages to distinguish messages created by you from the others.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Message text.' }),
    visitorId: z
      .string()
      .meta({
        description:
          'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
      }),
  }),
  response: ConversationsMessageSchema,
})

export const getConversationsMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ConversationsMessageSchema,
})

export const putConversationsMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ text: z.string().meta({ description: 'The new message text.' }) }),
  response: ConversationsMessageSchema,
})

export const deleteConversationsMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postConversationsPushedMessagesHandler = defineHandler({
  json: z.object({
    agentId: z
      .string()
      .meta({
        description:
          'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>.',
      })
      .exactOptional(),
    groupId: z
      .string()
      .meta({ description: "Group ID. It can be found on the group's page." })
      .exactOptional(),
    text: z.string().meta({ description: 'Message text.' }),
    visitorId: z
      .string()
      .meta({
        description:
          'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
      }),
  }),
  response: ConversationsMessageSchema,
})

export const getConversationsPushedMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ConversationsMessageSchema,
})

export const putConversationsPushedMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ text: z.string().meta({ description: 'The new message text.' }) }),
  response: ConversationsMessageSchema,
})

export const deleteConversationsPushedMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const putConversationsVisitorGroupHandler = defineHandler({
  json: z.object({
    groupId: z.any().meta({ description: 'Group ID. It can be found on group’s page.' }),
  }),
  response: z.object({
    groupId: z.any().meta({ description: 'group ID the visitor was assigned to' }).exactOptional(),
    visitorId: z.any().meta({ description: 'visitor ID' }).exactOptional(),
  }),
})

export const getCategoriesHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    modifiedSince: z.string().exactOptional(),
    createdSince: z.string().exactOptional(),
    isDeleted: z.string().exactOptional(),
  }),
  response: z.object({
    categories: z.array(GetCategoryDetailsSchema),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of categories', examples: [17655] }),
  }),
})

export const postCategoriesHandler = defineHandler({
  json: z.object({
    deletedAt: z
      .string()
      .meta({
        description:
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
        examples: ['2017-05-12T12:30:00Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique Category ID as saved in the shop\n', examples: ['CAT123'] }),
    isDeleted: z
      .boolean()
      .meta({ description: "category deleted from the shop's database", examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
        examples: ['Electronics'],
      })
      .exactOptional(),
    updateEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Facilitate to update the existing category in the same request (updateEnabled = true)',
        examples: [false],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL to the category',
        examples: ['http://mydomain.com/category/electronics'],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .string()
      .meta({
        description: 'ID of the category when a new category is created',
        examples: ['CAT123'],
      })
      .exactOptional(),
  }),
})

export const postCategoriesBatchHandler = defineHandler({
  json: z.object({
    categories: z
      .array(
        z.object({
          deletedAt: z
            .string()
            .meta({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
              examples: ['2017-05-12T12:30:00Z'],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'Unique Category ID as saved in the shop\n',
              examples: ['CAT123'],
            }),
          isDeleted: z
            .boolean()
            .meta({ description: "category deleted from the shop's database", examples: [true] })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
              examples: ['Electronics'],
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'URL to the category',
              examples: ['http://mydomain.com/category/electronics'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'array of categories objects' }),
    updateEnabled: z
      .boolean()
      .meta({
        description:
          'Facilitate to update the existing categories in the same request (updateEnabled = true)',
      })
      .exactOptional(),
  }),
  response: z.object({
    createdCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of the new created categories', examples: [7] })
      .exactOptional(),
    updatedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of the existing categories updated', examples: [5] })
      .exactOptional(),
  }),
})

export const getCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetCategoryDetailsSchema,
})

export const getCouponCollectionsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    sortBy: z
      .enum(['createdAt', 'remainingCoupons', 'expirationDate'])
      .default('createdAt')
      .exactOptional(),
  }),
  response: GetCouponCollectionSchema,
})

export const postCouponCollectionsHandler = defineHandler({
  json: z.object({
    defaultCoupon: z
      .string()
      .meta({ description: 'Default coupons collection name', examples: ['Winter'] }),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        examples: ['2022-01-02T00:00:00Z'],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the coupons collection', examples: ['10%OFF'] }),
    remainingCouponsAlert: z
      .int()
      .meta({
        description:
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        examples: [5],
      })
      .exactOptional(),
    remainingDaysAlert: z
      .int()
      .meta({
        description:
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        examples: [5],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .uuidv4()
      .meta({
        description: 'The id of the created collection',
        examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
      }),
  }),
})

export const getCouponCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.uuidv4() }),
  response: GetCouponCollectionSchema,
})

export const patchCouponCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.uuidv4() }),
  json: z.object({
    defaultCoupon: z
      .string()
      .meta({
        description: 'A default coupon to be used in case there are no coupons left',
        examples: ['10 OFF'],
      })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        examples: ['2024-01-01T00:00:00Z'],
      })
      .exactOptional(),
    remainingCouponsAlert: z
      .int()
      .meta({
        description:
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        examples: [5],
      })
      .exactOptional(),
    remainingDaysAlert: z
      .int()
      .meta({
        description:
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        examples: [5],
      })
      .exactOptional(),
  }),
  response: z.object({
    defaultCoupon: z
      .string()
      .meta({ description: 'The default coupon of the collection', examples: ['10 OFF'] }),
    id: z
      .uuidv4()
      .meta({
        description: 'The id of the collection',
        examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the collection', examples: ['SummerPromotions'] }),
  }),
})

export const postCouponsHandler = defineHandler({
  json: z.object({
    collectionId: z
      .uuidv4()
      .meta({
        description: 'The id of the coupon collection for which the coupons will be created',
        examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
      }),
    coupons: z
      .array(z.string().meta({ description: 'Name of the coupon', examples: ['Uf12AF'] }))
      .min(1)
      .max(10000)
      .refine((val) => new Set(val).size === val.length),
  }),
})

export const postEcommerceActivateHandler = defineHandler({})

export const getEcommerceAttributionMetricsHandler = defineHandler({
  query: z.object({
    periodFrom: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-01-02T00:00:00Z'] })
      .exactOptional(),
    periodTo: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-01-03T00:00:00Z'] })
      .exactOptional(),
    'emailCampaignId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['sale'] })),
      )
      .exactOptional(),
    'smsCampaignId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'automationWorkflowEmailId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'automationWorkflowSmsId[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    results: z.array(ConversionSourceMetricsSchema).meta({
      description: 'List of conversion attribution metrics',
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
    totals: z
      .object({ averageBasket: z.float32(), ordersCount: z.number(), revenue: z.float32() })
      .meta({
        description: 'Attribution list aggregated totals',
        examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
      }),
  }),
})

export const getEcommerceAttributionMetricsConversionSourceConversionSourceIdHandler =
  defineHandler({
    param: z.object({
      conversionSource: z.enum([
        'email_campaign',
        'sms_campaign',
        'automation_workflow_email',
        'automation_workflow_sms',
      ]),
      conversionSourceId: z.string().meta({ examples: ['sale'] }),
    }),
    response: z.intersection(
      ConversionSourceMetricsSchema,
      z.object({ newCustomersCount: z.number() }),
    ),
  })

export const getEcommerceAttributionProductsConversionSourceConversionSourceIdHandler =
  defineHandler({
    param: z.object({
      conversionSource: z.enum([
        'email_campaign',
        'sms_campaign',
        'automation_workflow_email',
        'automation_workflow_sms',
      ]),
      conversionSourceId: z.string().meta({ examples: ['sale'] }),
    }),
    response: z.object({
      products: z
        .array(
          z.object({
            id: z.string().meta({ examples: ['1'] }),
            imageUrl: z
              .string()
              .meta({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Milky Way Galaxy'] })
              .exactOptional(),
            ordersCount: z
              .int()
              .meta({ examples: [200] })
              .exactOptional(),
            price: z
              .float32()
              .meta({ examples: [1000] })
              .exactOptional(),
            revenue: z
              .float32()
              .meta({ examples: [999.99] })
              .exactOptional(),
            sku: z
              .string()
              .meta({ examples: ['sku-1'] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['https://mydomain.com/products/alpina-panoma-classic'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of attributed products' }),
    }),
  })

export const getEcommerceConfigDisplayCurrencyHandler = defineHandler({
  response: z.object({
    code: z
      .string()
      .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
  }),
})

export const postEcommerceConfigDisplayCurrencyHandler = defineHandler({
  json: z.object({
    code: z
      .string()
      .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
  }),
  response: z.object({
    code: z
      .string()
      .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
  }),
})

export const getOrdersHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    secondarySortByModifiedAt: z.stringbool().default(false).exactOptional(),
    modifiedSince: z.string().exactOptional(),
    createdSince: z.string().exactOptional(),
  }),
})

export const postOrdersStatusHandler = defineHandler({ json: OrderSchema })

export const postOrdersStatusBatchHandler = defineHandler({
  json: z.object({
    historical: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
        examples: [true],
      })
      .exactOptional(),
    notifyUrl: z
      .string()
      .meta({
        description: 'Webhook URL to receive the status of the batch request',
        examples: ['https://en.wikipedia.org/wiki/Webhook'],
      })
      .exactOptional(),
    orders: z.array(OrderSchema).meta({ description: 'array of order objects' }),
  }),
  response: z.object({
    batchId: z.number().meta({ description: 'Batch ID of the request', examples: ['1'] }),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of orders', examples: [17655] })
      .exactOptional(),
  }),
})

export const postPaymentsRequestsHandler = defineHandler({
  json: z.object({
    cart: CartSchema,
    configuration: ConfigurationSchema.exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] }),
    description: z
      .string()
      .meta({
        description: 'Description of payment request.\n',
        examples: ['Shipping Cost for sending bottles to NYC'],
      })
      .exactOptional(),
    notification: NotificationSchema.exactOptional(),
    reference: z
      .string()
      .meta({
        description: 'Reference of the payment request, it will appear on the payment page.\n',
        examples: ['Invoice #INV0001'],
      }),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [122] }),
    url: z
      .string()
      .meta({
        description: 'URL of the payment request created',
        examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'],
      })
      .exactOptional(),
  }),
})

export const getPaymentsRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({
    cart: CartSchema,
    configuration: ConfigurationSchema.exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] })
      .exactOptional(),
    notification: NotificationSchema,
    numberOfRemindersSent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'number of reminders sent.\n', examples: [5] })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description: 'Reference of the payment request, it will appear on the payment page.\n',
        examples: ['Invoice #INV0001\n'],
      }),
    status: z
      .enum(['created', 'sent', 'reminderSent', 'paid'])
      .meta({ description: 'Status of the payment request.', examples: ['paid'] }),
  }),
})

export const deletePaymentsRequestsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getProductsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    name: z.string().exactOptional(),
    'price[lte]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price[gte]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price[lt]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price[gt]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price[eq]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'price[ne]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'alternativePrice[lte]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'alternativePrice[gte]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'alternativePrice[lt]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'alternativePrice[gt]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'alternativePrice[eq]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'alternativePrice[ne]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    modifiedSince: z.string().exactOptional(),
    createdSince: z.string().exactOptional(),
    sortByField: z.enum(['created_at', 'name', 'price', 'id']).exactOptional(),
    isDeleted: z.string().exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of products', examples: [17655] }),
    products: z.array(GetProductDetailsSchema),
  }),
})

export const postProductsHandler = defineHandler({
  json: z.object({
    brand: z
      .string()
      .max(128)
      .meta({ description: 'Brand of the product', examples: ['Adidas'] })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({ description: 'Category ID-s of the product' })
      .exactOptional(),
    deletedAt: z
      .string()
      .meta({
        description:
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
        examples: ['2017-05-12T12:30:00Z'],
      })
      .exactOptional(),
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
      .meta({ description: "product deleted from the shop's database", examples: [true] })
      .exactOptional(),
    metaInfo: z
      .record(z.string(), z.xor([z.string(), z.int()]))
      .meta({
        description:
          'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
        examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
        examples: ['Iphone 11'],
      }),
    parentId: z.string().meta({ description: 'Parent product id of the product' }).exactOptional(),
    price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
    alternativePrice: z
      .float32()
      .meta({ description: 'Alternative price of the product' })
      .exactOptional(),
    sku: z.string().meta({ description: 'Product identifier from the shop' }).exactOptional(),
    stock: z
      .number()
      .meta({
        description: "Current stock value of the product from the shop's database",
        examples: [100],
      })
      .exactOptional(),
    updateEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Facilitate to update the existing product in the same request (updateEnabled = true)',
        examples: [false],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL to the product',
        examples: ['http://mydomain.com/product/electronics/product1'],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .string()
      .meta({ description: 'ID of the product when a new product is created', examples: ['P11'] })
      .exactOptional(),
  }),
})

export const postProductsBatchHandler = defineHandler({
  json: z.object({
    products: z
      .array(
        z.object({
          brand: z
            .string()
            .max(128)
            .meta({ description: 'Brand of the product', examples: ['Adidas'] })
            .exactOptional(),
          categories: z
            .array(z.string())
            .meta({ description: 'Category ID-s of the product' })
            .exactOptional(),
          deletedAt: z
            .string()
            .meta({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
              examples: ['2017-05-12T12:30:00Z'],
            })
            .exactOptional(),
          description: z
            .string()
            .max(3000)
            .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'Product ID for which you requested the details',
              examples: ['P11'],
            }),
          imageUrl: z
            .string()
            .meta({
              description: 'Absolute URL to the cover image of the product',
              examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
            })
            .exactOptional(),
          isDeleted: z
            .boolean()
            .meta({ description: "product deleted from the shop's database", examples: [true] })
            .exactOptional(),
          metaInfo: z
            .record(z.string(), z.xor([z.string(), z.int()]))
            .meta({
              description:
                'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
              examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
              examples: ['Iphone 11'],
            }),
          parentId: z
            .string()
            .meta({ description: 'Parent product id of the product' })
            .exactOptional(),
          price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
          alternativePrice: z
            .float32()
            .meta({ description: 'Alternative price of the product' })
            .exactOptional(),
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
        }),
      )
      .meta({ description: 'array of products objects' }),
    updateEnabled: z
      .boolean()
      .meta({
        description:
          'Facilitate to update the existing products in the same request (updateEnabled = true)',
      })
      .exactOptional(),
  }),
  response: z.object({
    createdCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of the new created products', examples: [7] })
      .exactOptional(),
    updatedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of the existing products updated', examples: [5] })
      .exactOptional(),
  }),
})

export const getProductsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetProductDetailsSchema,
})

export const postProductsIdAlertsTypeHandler = defineHandler({
  param: z.object({ id: z.string(), type: z.literal('back_in_stock') }),
  json: z.object({
    contactIdentifiers: z
      .object({
        email: z
          .email()
          .meta({ description: 'Email address of the contact', examples: ['elly@example.com'] })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({ description: 'Contact ID in your system', examples: ['ExternalId'] })
          .exactOptional(),
        sms: z
          .string()
          .meta({ description: 'Sms of the contact', examples: ['+91xxxxxxxxxx'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getEventsHandler = defineHandler({
  query: z.object({
    contact_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    event_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: GetEventsListSchema,
})

export const postEventsHandler = defineHandler({
  json: z.object({
    contact_properties: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .meta({
        description:
          'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
        examples: [{ AGE: 32, GENDER: 'FEMALE' }],
      })
      .exactOptional(),
    event_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
        examples: ['2024-02-06T20:59:23.383Z'],
      })
      .exactOptional(),
    event_name: z
      .string()
      .max(255)
      .meta({
        description:
          'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
        examples: ['video_played'],
      }),
    event_properties: z
      .record(
        z.string(),
        z.union([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())]),
      )
      .meta({
        description:
          'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
        examples: [
          {
            autoplayed: false,
            duration: 142,
            upload_date: '2023-11-24T12:09:10+01:00',
            video_description: 'Create your free account today!',
            video_title: 'Brevo — The most approachable CRM suite',
          },
        ],
      })
      .exactOptional(),
    identifiers: z
      .looseObject({
        contact_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
            examples: [211],
          })
          .exactOptional(),
        email_id: z
          .string()
          .meta({
            description: 'Email Id associated with the event',
            examples: ['jane.doe@example.com'],
          })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({ description: 'ext_id associated with the event', examples: ['abc123'] })
          .exactOptional(),
        landline_number_id: z
          .string()
          .meta({
            description: 'landline_number associated with the event',
            examples: ['+91xxxxxxxxxx'],
          })
          .exactOptional(),
        phone_id: z
          .string()
          .meta({ description: 'SMS associated with the event', examples: ['+91xxxxxxxxxx'] })
          .exactOptional(),
        whatsapp_id: z
          .string()
          .meta({ description: 'whatsapp associated with the event', examples: ['+91xxxxxxxxxx'] })
          .exactOptional(),
      })
      .refine((val) => Object.keys(val).length >= 1)
      .meta({
        description:
          'Identifies the contact associated with the event. At least one identifier is required.',
      }),
    object: z
      .object({
        identifiers: z
          .object({
            ext_id: z
              .string()
              .meta({ description: 'External object ID', examples: ['sub-59374-linwn'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Internal object ID', examples: ['178140'] })
              .exactOptional(),
          })
          .meta({ description: 'Identifiers for the object.' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'Type of object (e.g., subscription, vehicle, etc.)',
            examples: ['subscription'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
      })
      .exactOptional(),
  }),
})

export const postEventsBatchHandler = defineHandler({
  json: z.object({
    events: z.array(
      z.object({
        contact_properties: z
          .record(z.string(), z.union([z.string(), z.int()]))
          .meta({
            description:
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            examples: [{ AGE: 32, GENDER: 'FEMALE' }],
          })
          .exactOptional(),
        event_date: z
          .string()
          .meta({
            description:
              'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            examples: ['2024-02-06T20:59:23.383Z'],
          })
          .exactOptional(),
        event_name: z
          .string()
          .meta({
            description:
              'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
            examples: ['order_created'],
          }),
        event_properties: z
          .record(z.string(), z.union([z.string(), z.int(), z.object({}), z.array(z.any())]))
          .meta({
            description:
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
            examples: [
              {
                autoplayed: false,
                duration: 142,
                upload_date: '2023-11-24T12:09:10+01:00',
                video_description: 'Create your free account today!',
                video_title: 'Brevo — The most approachable CRM suite',
              },
            ],
          })
          .exactOptional(),
        identifiers: z
          .looseObject({
            contact_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                examples: [211],
              })
              .exactOptional(),
            email_id: z
              .string()
              .meta({
                description: 'Email Id associated with the event',
                examples: ['jane.doe@example.com'],
              })
              .exactOptional(),
            ext_id: z
              .string()
              .meta({ description: 'ext_id associated with the event', examples: ['abc123'] })
              .exactOptional(),
            landline_number_id: z
              .string()
              .meta({
                description: 'landline_number associated with the event',
                examples: ['+91xxxxxxxxxx'],
              })
              .exactOptional(),
            phone_id: z
              .string()
              .meta({ description: 'SMS associated with the event', examples: ['+91xxxxxxxxxx'] })
              .exactOptional(),
            whatsapp_id: z
              .string()
              .meta({
                description: 'whatsapp associated with the event',
                examples: ['+91xxxxxxxxxx'],
              })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({
            description:
              'Identifies the contact associated with the event. At least one identifier is required.',
          }),
        object: z
          .object({
            identifiers: z
              .object({
                ext_id: z
                  .string()
                  .meta({ description: 'External object ID', examples: ['sub-59374-linwn'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Internal object ID', examples: ['178140'] })
                  .exactOptional(),
              })
              .meta({ description: 'Identifiers for the object.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'Type of object (e.g., subscription, vehicle, etc.)',
                examples: ['subscription'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
          })
          .exactOptional(),
      }),
    ),
  }),
  response: z.union([BatchAcceptedResponseSchema, BatchEventsResponseSchema]),
})

export const getInboundEventsHandler = defineHandler({
  query: z.object({
    sender: z.string().exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    events: z
      .array(
        z.object({
          date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date when email was received on SMTP relay' }),
          recipient: z.email().meta({ description: 'Recipient’s email address' }),
          sender: z.email().meta({ description: 'Sender’s email address' }),
          uuid: z.uuid().meta({ description: 'UUID that can be used to fetch additional data' }),
        }),
      )
      .exactOptional(),
  }),
})

export const getInboundEventsUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  response: z.object({
    attachments: z
      .array(
        z.object({
          contentId: z
            .string()
            .meta({ description: 'value of the Content-ID header of the attachment.' })
            .exactOptional(),
          contentLength: z
            .int()
            .meta({ description: 'size of the attachment in bytes' })
            .exactOptional(),
          contentType: z
            .string()
            .meta({ description: 'value of the Content-Type header of the attachment' })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'filename specified in the Content-Disposition header of the attachment',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'List of attachments of the email. This will be present only after the processing is done.',
      })
      .exactOptional(),
    deliveredAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date when email was delivered successfully to the client’s webhook' })
      .exactOptional(),
    logs: z
      .array(
        z.object({
          date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date of the event' })
            .exactOptional(),
          type: z
            .enum(['received', 'processed', 'webhookFailed', 'webhookDelivered'])
            .meta({ description: 'Type of the event' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'List of events/logs that describe the lifecycle of the email on the Brevo platform',
      })
      .exactOptional(),
    messageId: z
      .string()
      .meta({
        description:
          'Value of the Message-ID header. This will be present only after the processing is done.',
      })
      .exactOptional(),
    receivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date when email was received on SMTP relay',
        examples: ['2019-05-25T11:53:26Z'],
      })
      .exactOptional(),
    recipient: z.email().meta({ description: 'Recipient’s email address' }).exactOptional(),
    sender: z.email().meta({ description: 'Sender’s email address' }).exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'Value of the Subject header. This will be present only after the processing is done.',
      })
      .exactOptional(),
  }),
})

export const getInboundAttachmentsDownloadTokenHandler = defineHandler({
  param: z.object({ downloadToken: z.string() }),
})

export const getLoyaltyBalanceProgramsPidActiveBalanceHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    sortField: z.literal('createdAt').exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    contactId: z.coerce.bigint().pipe(z.int64().min(1n)),
    balanceDefinitionId: z.uuid(),
    includeInternal: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Total number of active balances.' })
        .exactOptional(),
      loyaltyProgramId: z
        .uuid()
        .meta({ description: 'Unique identifier of the loyalty program.' })
        .exactOptional(),
      contactId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unique identifier of the contact.' })
        .exactOptional(),
      balanceDefinitionId: z
        .uuid()
        .meta({ description: 'Unique identifier of the balance definition.' })
        .exactOptional(),
      activeBalances: z
        .array(
          z.object({
            id: z
              .uuid()
              .meta({ description: 'Unique identifier of the balance entry.' })
              .exactOptional(),
            amount: z.float32().meta({ description: 'Current balance amount.' }).exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the balance was created.' })
              .exactOptional(),
            expiresAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the balance expires (if applicable).' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of active balances.' })
        .exactOptional(),
    })
    .meta({
      description: 'Active balance response for a specific contact and balance definition.',
    }),
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(200)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    sortField: z.enum(['name', 'created_at', 'updated_at']).default('updated_at').exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    version: z.enum(['active', 'draft']).default('draft').exactOptional(),
  }),
  response: z.union([
    z.object({
      items: z
        .array(BalanceDefinitionSchema)
        .meta({ description: 'list of balance definitions' })
        .exactOptional(),
    }),
    ErrorModelSchema,
  ]),
})

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z
    .object({
      balanceAvailabilityDurationModifier: z
        .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
        .meta({ description: 'Defines when the balance expires within the selected duration.' })
        .exactOptional(),
      balanceAvailabilityDurationUnit: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({ description: 'Unit of time for balance validity.' })
        .exactOptional(),
      balanceAvailabilityDurationValue: z
        .int()
        .meta({ description: 'Number of time units before the balance expires.' })
        .exactOptional(),
      balanceExpirationDate: z.iso
        .date()
        .meta({
          description:
            'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
        })
        .exactOptional(),
      balanceOptionAmountOvertakingStrategy: z
        .enum(['strict', 'partial'])
        .meta({
          description: 'Defines whether partial credit is allowed when reaching max balance.',
        })
        .exactOptional(),
      balanceOptionCreditRounding: z
        .enum(['lower', 'upper', 'natural'])
        .meta({ description: 'Defines rounding strategy for credit transactions.' })
        .exactOptional(),
      balanceOptionDebitRounding: z
        .enum(['lower', 'upper', 'natural'])
        .meta({ description: 'Defines rounding strategy for debit transactions.' })
        .exactOptional(),
      description: z
        .string()
        .max(256)
        .meta({ description: 'Short description of the balance definition.' })
        .exactOptional(),
      imageRef: z
        .string()
        .meta({ description: 'URL of an optional image reference.' })
        .exactOptional(),
      maxAmount: z
        .number()
        .meta({ description: 'Maximum allowable balance amount.' })
        .exactOptional(),
      maxCreditAmountLimit: z
        .number()
        .meta({ description: 'Maximum credit allowed per operation.' })
        .exactOptional(),
      maxDebitAmountLimit: z
        .number()
        .meta({ description: 'Maximum debit allowed per operation.' })
        .exactOptional(),
      meta: z
        .looseObject({
          isInternal: z
            .boolean()
            .meta({ description: 'Indicates whether the balance definition is internal.' })
            .exactOptional(),
        })
        .meta({
          description: 'Additional metadata for the balance definition.',
          examples: [{ isInternal: true }],
        })
        .exactOptional(),
      minAmount: z
        .number()
        .meta({ description: 'Minimum allowable balance amount.' })
        .exactOptional(),
      name: z.string().max(128).meta({ description: 'Name of the balance definition.' }),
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
        .meta({ description: 'Unit of balance measurement.' }),
    })
    .meta({
      description:
        'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
    }),
  response: BalanceDefinitionSchema,
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), bdid: z.uuid() }),
  query: z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
  response: BalanceDefinitionSchema,
})

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), bdid: z.uuid() }),
  json: z
    .object({
      balanceAvailabilityDurationModifier: z
        .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
        .meta({ description: 'Defines when the balance expires within the selected duration.' })
        .exactOptional(),
      balanceAvailabilityDurationUnit: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({ description: 'Unit of time for balance validity.' })
        .exactOptional(),
      balanceAvailabilityDurationValue: z
        .int()
        .meta({ description: 'Number of time units before the balance expires.' })
        .exactOptional(),
      balanceExpirationDate: z
        .string()
        .meta({ description: 'Expiration date (`dd/mm` format) or empty if not applicable.' })
        .exactOptional(),
      balanceOptionAmountOvertakingStrategy: z
        .enum(['strict', 'partial'])
        .meta({
          description: 'Defines whether partial credit is allowed when reaching max balance.',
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
      description: z
        .string()
        .max(256)
        .meta({ description: 'Short description of the balance definition.' })
        .exactOptional(),
      imageRef: z
        .string()
        .meta({ description: 'URL of an optional image reference.' })
        .exactOptional(),
      maxAmount: z
        .number()
        .meta({ description: 'Maximum allowable balance amount.' })
        .exactOptional(),
      maxCreditAmountLimit: z
        .number()
        .meta({ description: 'Maximum credit allowed per operation.' })
        .exactOptional(),
      maxDebitAmountLimit: z
        .number()
        .meta({ description: 'Maximum debit allowed per operation.' })
        .exactOptional(),
      meta: z
        .looseObject({
          isInternal: z
            .boolean()
            .meta({ description: 'Indicates whether the balance definition is internal.' })
            .exactOptional(),
        })
        .meta({
          description: 'Optional metadata for the balance definition.',
          examples: [{ isInternal: true }],
        })
        .exactOptional(),
      minAmount: z
        .number()
        .meta({ description: 'Minimum allowable balance amount.' })
        .exactOptional(),
      name: z.string().max(128).meta({ description: 'Name of the balance definition.' }),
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
        .meta({ description: 'Unit of balance measurement.' }),
    })
    .meta({
      description:
        'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
    }),
  response: BalanceDefinitionSchema,
})

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), bdid: z.uuid() }),
})

export const postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsHandler = defineHandler({
  param: z.object({ pid: z.uuid(), bdid: z.uuid() }),
  json: z
    .object({
      constraintType: z
        .enum(['transaction', 'amount'])
        .meta({ description: 'Defines whether the limit applies to transaction count or amount.' }),
      durationUnit: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({ description: 'Unit of time for which the limit is applicable.' }),
      durationValue: z.int().meta({ description: 'Number of time units for the balance limit.' }),
      slidingSchedule: z
        .boolean()
        .meta({ description: 'Determines if the limit resets on a rolling schedule.' })
        .exactOptional(),
      transactionType: z
        .enum(['credit', 'debit'])
        .meta({
          description: 'Specifies whether the limit applies to credit or debit transactions.',
        }),
      value: z
        .int()
        .meta({ description: 'Maximum allowed value for the specified constraint type.' }),
    })
    .meta({ description: 'Payload for setting transaction or amount-based limits on a balance.' }),
  response: BalanceLimitSchema,
})

export const getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() }),
  query: z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
  response: BalanceLimitSchema,
})

export const putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() }),
  json: z
    .object({
      constraintType: z
        .enum(['transaction', 'amount'])
        .meta({ description: 'Defines whether the limit applies to transaction count or amount.' }),
      durationUnit: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({ description: 'Unit of time for which the limit is applicable.' }),
      durationValue: z.int().meta({ description: 'Number of time units for the balance limit.' }),
      slidingSchedule: z
        .boolean()
        .meta({ description: 'Determines if the limit resets on a rolling schedule.' })
        .exactOptional(),
      transactionType: z
        .enum(['credit', 'debit'])
        .meta({
          description: 'Specifies whether the limit applies to credit or debit transactions.',
        }),
      value: z
        .int()
        .meta({ description: 'Maximum allowed value for the specified constraint type.' }),
    })
    .meta({
      description:
        'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
    }),
  response: BalanceLimitSchema,
})

export const deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler = defineHandler(
  { param: z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() }) },
)

export const getLoyaltyBalanceProgramsPidContactBalancesHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    includeInternal: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    sortField: z.enum(['updatedAt', 'value']).exactOptional(),
    balanceDefinitionId: z.uuid(),
  }),
  response: z.object({
    balanceDefinitionId: z.string().exactOptional(),
    balances: z
      .array(
        z.object({
          contactId: z.int().exactOptional(),
          loyaltySubscriptionId: z.string().exactOptional(),
          updatedAt: z.string().exactOptional(),
          value: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    loyaltyProgramId: z.string().exactOptional(),
  }),
})

export const postLoyaltyBalanceProgramsPidCreateOrderHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z
    .object({
      amount: z.number().meta({ description: 'Order amount (must be non-zero).' }),
      balanceDefinitionId: z
        .string()
        .meta({ description: 'Unique identifier (UUID) of the associated balance definition.' }),
      contactId: z
        .int()
        .min(1)
        .meta({ description: 'Unique identifier of the contact placing the order (must be ≥ 1).' }),
      dueAt: z
        .string()
        .meta({ description: 'RFC3339 timestamp specifying when the order is due.' }),
      expiresAt: z
        .string()
        .meta({ description: 'Optional RFC3339 timestamp defining order expiration.' })
        .exactOptional(),
      meta: z
        .any()
        .meta({ description: 'Optional metadata associated with the order.' })
        .exactOptional(),
      source: z
        .enum(['engine', 'user'])
        .meta({ description: 'Specifies the origin of the order.' }),
    })
    .meta({ description: 'Payload for creating an order linked to a balance definition.' }),
  response: z
    .object({
      amount: z.number().meta({ description: 'Order amount (must not be zero).' }),
      balanceDefinitionId: z
        .string()
        .meta({
          description: 'Optional unique identifier (UUID) of the associated balance definition.',
        })
        .exactOptional(),
      contactId: z
        .int()
        .min(1)
        .meta({ description: 'Unique identifier of the contact placing the order (must be ≥ 1).' }),
      createdAt: z
        .string()
        .meta({ description: 'RFC3339 timestamp indicating when the order was created.' }),
      dueAt: z
        .string()
        .meta({ description: 'RFC3339 timestamp specifying when the order is due in the future.' }),
      expiresAt: z
        .string()
        .meta({
          description: 'Optional RFC3339 timestamp defining order expiration in the future.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique identifier for the balance order.' })
        .exactOptional(),
      loyaltyProgramId: z
        .string()
        .meta({
          description: 'Unique identifier of the loyalty program associated with the order.',
        }),
      meta: z
        .any()
        .meta({ description: 'Optional metadata associated with the order.' })
        .exactOptional(),
      processedAt: z
        .string()
        .meta({
          description: 'Optional RFC3339 timestamp indicating when the order was processed.',
        })
        .exactOptional(),
      transactionid: z
        .string()
        .meta({ description: 'Optional reference to the associated transaction ID.' })
        .exactOptional(),
      updatedAt: z
        .string()
        .meta({ description: 'RFC3339 timestamp indicating the last update to the order.' }),
    })
    .meta({
      description:
        'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
    }),
})

export const getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler = defineHandler({
  param: z.object({ cid: z.string(), pid: z.uuid() }),
  query: z.object({ includeInternal: z.stringbool().exactOptional() }),
  response: z.object({
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Unique identifier of the loyalty program.' })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the contact.' })
      .exactOptional(),
    balance: z
      .array(
        z.object({
          balanceDefinitionId: z
            .uuid()
            .meta({ description: 'Balance definition ID.' })
            .exactOptional(),
          value: z
            .float32()
            .meta({ description: 'Aggregate balance value for this definition.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Aggregate balance per balance definition.' })
      .exactOptional(),
  }),
})

export const postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler = defineHandler({
  param: z.object({ pid: z.uuid(), cid: z.uuid() }),
  json: z
    .object({
      balanceDefinitionId: z
        .string()
        .meta({
          description:
            'Unique identifier (UUID) of the balance definition associated with the new balance.',
        }),
    })
    .meta({
      description: 'Payload for creating a new balance linked to a specific balance definition.',
    }),
  response: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the balance.' }).exactOptional(),
    amount: z
      .float32()
      .meta({ description: 'The current amount available in the balance.' })
      .exactOptional(),
    loyaltyProgramId: z.uuid().meta({ description: 'Loyalty program ID.' }).exactOptional(),
    organizationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Organization ID.' })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contact ID.' })
      .exactOptional(),
    balanceDefinitionId: z.uuid().meta({ description: 'Balance definition ID.' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the balance was created.' })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration timestamp of the balance.' })
      .exactOptional(),
    consumedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the balance was last consumed.' })
      .exactOptional(),
  }),
})

export const getLoyaltyBalanceProgramsPidTransactionHistoryHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    sortField: z.literal('createdAt').default('createdAt').exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    contactId: z.coerce.bigint().pipe(z.int64().min(1n)),
    balanceDefinitionId: z.uuid(),
    status: z.enum(['draft', 'completed', 'rejected', 'cancelled', 'expired']).exactOptional(),
    transactionType: z.enum(['credit', 'debit']).exactOptional(),
    loyaltySubscriptionId: z.string().exactOptional(),
  }),
  response: z
    .object({
      balanceDefinitionId: z
        .string()
        .meta({ description: 'Unique identifier of the associated balance definition.' })
        .exactOptional(),
      contactId: z
        .int()
        .meta({ description: 'Unique identifier of the contact related to the transactions.' })
        .exactOptional(),
      count: z
        .int()
        .meta({ description: 'Total number of transactions in the history.' })
        .exactOptional(),
      loyaltyProgramId: z
        .string()
        .meta({ description: 'Unique identifier of the associated loyalty program.' })
        .exactOptional(),
      transactionHistory: z
        .array(
          z
            .object({
              amount: z.float32().meta({ description: 'The transaction amount.' }).exactOptional(),
              transactionType: z
                .enum(['credit', 'debit'])
                .meta({ description: 'The type of the transaction.' })
                .exactOptional(),
              balanceExpirationDate: z
                .string()
                .meta({
                  description: 'Expiration date of the balance associated with this transaction.',
                })
                .exactOptional(),
              cancelledAt: z
                .string()
                .meta({
                  description: 'Timestamp when the transaction was canceled, if applicable.',
                })
                .exactOptional(),
              completedAt: z
                .string()
                .meta({ description: 'Timestamp when the transaction was successfully completed.' })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({ description: 'Timestamp when the transaction was initiated.' })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Unique identifier of the transaction.' })
                .exactOptional(),
              meta: z
                .any()
                .meta({ description: 'Optional metadata associated with the transaction.' })
                .exactOptional(),
              rejectReason: z
                .string()
                .meta({ description: 'Reason for rejection, if the transaction was declined.' })
                .exactOptional(),
              rejectedAt: z
                .string()
                .meta({ description: 'Timestamp when the transaction was rejected.' })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description:
                    'Current status of the transaction (e.g., pending, completed, rejected).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Represents a record of a past transaction, including status and key timestamps.',
            }),
        )
        .meta({ description: 'List of past transactions associated with the balance.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Response containing transaction history details for a specific balance and contact.',
    }),
})

export const postLoyaltyBalanceProgramsPidTransactionsHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z
    .object({
      amount: z
        .number()
        .meta({
          description:
            'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
        }),
      transactionType: z
        .enum(['credit', 'debit'])
        .meta({
          description:
            'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
        })
        .exactOptional(),
      balanceDefinitionId: z
        .uuid()
        .meta({ description: 'Unique identifier (UUID) of the associated balance definition.' }),
      contactId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .meta({
          description:
            'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
        })
        .exactOptional(),
      LoyaltySubscriptionId: z
        .string()
        .meta({
          description:
            'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
        })
        .exactOptional(),
      meta: z
        .any()
        .meta({ description: 'Optional metadata associated with the transaction.' })
        .exactOptional(),
      ttl: z
        .int()
        .min(10)
        .meta({
          description:
            'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
        })
        .exactOptional(),
      eventTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
        })
        .exactOptional(),
      autoComplete: z
        .boolean()
        .meta({ description: 'Whether the transaction should be automatically completed.' })
        .exactOptional(),
      balanceExpiryInMinutes: z
        .int()
        .min(1)
        .meta({
          description:
            'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Payload for creating a transaction, specifying balance details and optional expiration.',
    }),
  response: TransactionSchema,
})

export const postLoyaltyBalanceProgramsPidTransactionsTidCancelHandler = defineHandler({
  param: z.object({ pid: z.uuid(), tid: z.uuid() }),
  response: TransactionSchema,
})

export const postLoyaltyBalanceProgramsPidTransactionsTidCompleteHandler = defineHandler({
  param: z.object({ pid: z.uuid(), tid: z.uuid() }),
  response: TransactionSchema,
})

export const getLoyaltyConfigProgramsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort_field: z.enum(['name', 'created_at', 'updated_at']).exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
  }),
  response: z.object({
    items: z
      .array(LoyaltyProgramSchema)
      .meta({ description: 'Loyalty Program list' })
      .exactOptional(),
  }),
})

export const postLoyaltyConfigProgramsHandler = defineHandler({
  json: z.object({
    description: z
      .string()
      .max(256)
      .meta({ description: 'Optional description of the loyalty program (max 256 chars).' })
      .exactOptional(),
    documentId: z.string().meta({ description: 'Optional unique document ID.' }).exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Optional metadata related to the loyalty program.' })
      .exactOptional(),
    name: z
      .string()
      .max(128)
      .meta({ description: 'Required name of the loyalty program (max 128 chars).' }),
  }),
  response: LoyaltyProgramSchema,
})

export const getLoyaltyConfigProgramsPidHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  response: LoyaltyProgramSchema,
})

export const putLoyaltyConfigProgramsPidHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    description: z.string().meta({ description: 'Loyalty Program description' }).exactOptional(),
    meta: z.object({}).meta({ description: 'Loyalty Program meta data' }).exactOptional(),
    name: z.string().meta({ description: 'Loyalty Program name' }),
  }),
  response: LoyaltyProgramSchema,
})

export const deleteLoyaltyConfigProgramsPidHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
})

export const patchLoyaltyConfigProgramsPidHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    description: z.string().meta({ description: 'Loyalty Program description' }).exactOptional(),
    meta: z.object({}).meta({ description: 'Loyalty Program meta data' }).exactOptional(),
    name: z.string().meta({ description: 'Loyalty Program name' }).exactOptional(),
  }),
  response: LoyaltyProgramSchema,
})

export const getLoyaltyConfigProgramsPidAccountInfoHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    contactId: z.string().exactOptional(),
    params: z.string().exactOptional(),
    loyaltySubscriptionId: z.string().exactOptional(),
    includeInternal: z.stringbool().exactOptional(),
  }),
  response: z.object({
    balance: z
      .object({
        balances: z
          .array(
            z.object({
              balanceDefinitionId: z
                .string()
                .meta({ description: 'Unique identifier for the balance definition).' })
                .exactOptional(),
              balanceDefinitionName: z
                .string()
                .meta({ description: 'Name of the balance definition.' })
                .exactOptional(),
              value: z.number().meta({ description: 'The amount of the balance.' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of balance details associated with the contact.' })
          .exactOptional(),
        contactId: z
          .int()
          .meta({ description: 'Unique identifier of the contact.' })
          .exactOptional(),
        loyaltyProgramId: z
          .string()
          .meta({ description: 'Unique identifier of the loyalty program.' })
          .exactOptional(),
      })
      .meta({ description: 'Balance details for the subscription.' })
      .exactOptional(),
    loyaltyProgramName: z
      .string()
      .meta({ description: 'Name of the loyalty program.' })
      .exactOptional(),
    members: z
      .array(
        z.object({
          createdAt: z
            .string()
            .meta({ description: 'Timestamp when the member was created.' })
            .exactOptional(),
          memberContactId: z
            .int()
            .meta({ description: 'Unique identifier of the member.' })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ description: 'Timestamp when the member was last updated.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of members associated with the subscription.' })
      .exactOptional(),
    membership: z
      .object({
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the subscription was created.' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Unique identifier of the loyalty subscription.' })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the subscription was last updated.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
      })
      .exactOptional(),
    reward: z
      .array(
        z.object({
          code: z
            .string()
            .meta({ description: 'Reward code assigned to the contact.' })
            .exactOptional(),
          contactId: z
            .int()
            .meta({ description: 'Unique identifier of the contact.' })
            .exactOptional(),
          createdAt: z
            .string()
            .meta({ description: 'Timestamp when the reward was created.' })
            .exactOptional(),
          expirationDate: z
            .string()
            .meta({ description: 'Expiration date of the reward.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Unique identifier of the reward.' }).exactOptional(),
          loyaltyProgramId: z
            .string()
            .meta({ description: 'Unique identifier of the loyalty program.' })
            .exactOptional(),
          meta: z
            .record(z.string(), z.any())
            .meta({ description: 'Additional metadata related to the reward.' })
            .exactOptional(),
          publicDescription: z
            .string()
            .meta({
              description:
                'Customer-facing description of the reward, as configured on the reward definition.',
            })
            .exactOptional(),
          rewardId: z
            .string()
            .meta({ description: 'Unique identifier of the reward definition.' })
            .exactOptional(),
          rewardName: z
            .string()
            .meta({
              description:
                'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
            })
            .exactOptional(),
          unit: z
            .enum([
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
            ])
            .meta({
              description:
                "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
            })
            .exactOptional(),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp when the reward was last updated.' })
            .exactOptional(),
          validFrom: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date from which the voucher becomes valid.' })
            .exactOptional(),
          value: z
            .number()
            .meta({
              description:
                "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of rewards associated with the subscription.' })
      .exactOptional(),
    tier: z
      .array(
        z.object({
          contactId: z
            .int()
            .meta({ description: 'Unique identifier of the contact.' })
            .exactOptional(),
          createdAt: z
            .string()
            .meta({ description: 'Timestamp when the tier was assigned.' })
            .exactOptional(),
          groupId: z
            .string()
            .meta({ description: 'Unique identifier of the group associated with the tier.' })
            .exactOptional(),
          groupName: z
            .string()
            .meta({ description: 'Name of the group associated with the tier.' })
            .exactOptional(),
          loyaltyProgramId: z
            .string()
            .meta({ description: 'Unique identifier of the loyalty program.' })
            .exactOptional(),
          meta: z
            .record(z.string(), z.any())
            .meta({ description: 'Additional metadata related to the tier.' })
            .exactOptional(),
          tierId: z
            .string()
            .meta({ description: 'Unique identifier of the tier.' })
            .exactOptional(),
          tierName: z.string().meta({ description: 'Name of the tier.' }).exactOptional(),
          updatedAt: z
            .string()
            .meta({ description: 'Timestamp when the tier was last updated' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of tier assignments for the subscription.' })
      .exactOptional(),
  }),
})

export const deleteLoyaltyConfigProgramsPidContactCidHandler = defineHandler({
  param: z.object({
    pid: z.uuid(),
    cid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postLoyaltyConfigProgramsPidPublishHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
})

export const postLoyaltyConfigProgramsPidSubscriptionMembersHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    contactId: z
      .int()
      .meta({
        description: 'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
      })
      .exactOptional(),
    loyaltySubscriptionId: z
      .string()
      .max(64)
      .meta({ description: 'Required if ContactId is not provided, max length 64' })
      .exactOptional(),
    memberContactIds: z
      .array(z.int())
      .min(1)
      .meta({ description: 'Required, each item must be greater than or equal to 1' }),
  }),
  response: z.object({
    organizationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the organization.' })
      .exactOptional(),
    ownerContactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the subscription owner.' })
      .exactOptional(),
    memberContactIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'List of unique member contact IDs.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the subscription member was created.' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the subscription member was last updated.' })
      .exactOptional(),
  }),
})

export const deleteLoyaltyConfigProgramsPidSubscriptionMembersHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({ memberContactIds: z.string() }),
})

export const postLoyaltyConfigProgramsPidSubscriptionsHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Required contact ID; must be greater than 0.' }),
    loyaltySubscriptionId: z
      .string()
      .max(64)
      .meta({ description: 'Optional subscription ID (max length 64).' })
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
      })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Optional metadata associated with the subscription.' })
      .exactOptional(),
  }),
  response: z.object({
    organizationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the organization.' })
      .exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Unique identifier of the loyalty program.' })
      .exactOptional(),
    versionId: z.int().meta({ description: 'Version number of the subscription.' }).exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier of the contact.' })
      .exactOptional(),
    loyaltySubscriptionId: z
      .string()
      .meta({ description: 'Unique identifier of the subscription.' })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Metadata associated with the subscription.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the subscription was created.' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the subscription was last updated.' })
      .exactOptional(),
  }),
})

export const getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountHandler = defineHandler({
  param: z.object({ pid: z.uuid(), cpid: z.uuid() }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of codes' })
      .exactOptional(),
  }),
})

export const getLoyaltyOfferProgramsPidOffersHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    state: z.string().default('all').exactOptional(),
    version: z.enum(['active', 'draft']).default('draft').exactOptional(),
  }),
  response: z.object({
    items: z
      .array(
        z.object({
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp for when this reward was created' })
            .exactOptional(),
          endDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp for when this reward attribution ended' })
            .exactOptional(),
          id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
          loyaltyProgramId: z
            .uuid()
            .meta({ description: 'Loyalty Program to which current reward is associated' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
          publicImage: z
            .string()
            .meta({ description: 'Public image of the reward' })
            .exactOptional(),
          startDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp for when this reward attribution started' })
            .exactOptional(),
          state: z.string().meta({ description: 'State of the reward' }).exactOptional(),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp for when this reward attribution was updated' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Items for the current reward' })
      .exactOptional(),
    totalCount: z
      .int()
      .meta({ description: 'Count of the associated parameter in current reward' })
      .exactOptional(),
  }),
})

export const postLoyaltyOfferProgramsPidOffersHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    name: z.string().max(128).meta({ description: 'Internal name of the reward' }),
    publicDescription: z
      .string()
      .max(500)
      .meta({ description: 'Public facing description of the reward' })
      .exactOptional(),
    publicImage: z
      .url()
      .meta({ description: 'URL of the public image for the reward' })
      .exactOptional(),
    publicName: z
      .string()
      .max(128)
      .meta({ description: 'Public facing name of the reward' })
      .exactOptional(),
  }),
  response: z.object({
    id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Loyalty program to which the reward belongs' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
    publicDescription: z
      .string()
      .meta({ description: 'Public description of the reward' })
      .exactOptional(),
    publicImage: z.string().meta({ description: 'Public image URL of the reward' }).exactOptional(),
    publicName: z.string().meta({ description: 'Public name of the reward' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the reward was created' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the reward was last updated' })
      .exactOptional(),
  }),
})

export const postLoyaltyOfferProgramsPidRewardsAttributeHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    code: z
      .string()
      .max(128)
      .meta({ description: 'Code generated to attribute reward to a contact' })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Contact to attribute the reward' })
      .exactOptional(),
    expirationDate: z.string().meta({ description: 'Reward expiration date' }).exactOptional(),
    loyaltySubscriptionId: z
      .string()
      .meta({ description: 'One of contactId or loyaltySubscriptionId is required' })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Offer meta information (key/value object)' })
      .exactOptional(),
    rewardId: z.uuid().meta({ description: 'Reward id' }),
    value: z
      .number()
      .min(0.01)
      .max(99999999.99)
      .meta({ description: 'Value of the selected reward config' })
      .exactOptional(),
    validFrom: z
      .string()
      .meta({
        description:
          "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
      })
      .exactOptional(),
  }),
  response: z.object({
    code: z.string().meta({ description: 'Generated code' }).exactOptional(),
    consumedAt: z
      .string()
      .meta({ description: 'Timestamp for when this reward was consumed' })
      .exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the contact that attributed the reward' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp for when this reward was created' })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the reward' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier' }).exactOptional(),
    loyaltyProgramId: z
      .string()
      .meta({ description: 'Loyalty Program Id to which attributed reward belongs' })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional data to define the reward' })
      .exactOptional(),
    rewardId: z.string().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp for when this reward was updated' })
      .exactOptional(),
    value: z.number().meta({ description: 'Value of the selected reward config' }).exactOptional(),
    validFrom: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date from which the voucher becomes valid' })
      .exactOptional(),
  }),
})

export const postLoyaltyOfferProgramsPidRewardsRedeemHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    attributedRewardId: z
      .uuid()
      .meta({ description: 'Unique identifier for the attributed reward' })
      .exactOptional(),
    code: z.string().meta({ description: 'Redemption code for the reward' }).exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Unique identifier for the contact' })
      .exactOptional(),
    loyaltySubscriptionId: z
      .string()
      .meta({ description: 'Identifier for the loyalty subscription' })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional metadata associated with the redeem request' })
      .exactOptional(),
    order: z
      .object({
        amount: z.float64().meta({ description: 'Total amount of the order' }).exactOptional(),
        billing: z
          .object({
            address: z.string().meta({ description: 'Address of the user' }).exactOptional(),
            city: z.string().meta({ description: 'City of the user' }).exactOptional(),
            countryCode: z
              .string()
              .meta({ description: 'Country code of the user' })
              .exactOptional(),
            paymentMethod: z
              .string()
              .meta({ description: 'Payment method opted by the user' })
              .exactOptional(),
            phone: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Phone number of the user' })
              .exactOptional(),
            postCode: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: "Postal Code of user's location" })
              .exactOptional(),
            region: z.string().meta({ description: 'Region where user resides' }).exactOptional(),
          })
          .meta({ description: 'Billing information for the order' })
          .exactOptional(),
        contact_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier for the contact' })
          .exactOptional(),
        coupons: z
          .array(z.string())
          .meta({ description: 'List of coupon codes applied to the order' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the order was created' })
          .exactOptional(),
        email: z
          .email()
          .meta({ description: 'Email address associated with the order' })
          .exactOptional(),
        id: z.string().meta({ description: 'Unique identifier for the order' }).exactOptional(),
        identifiers: z
          .object({
            ext_id: z
              .string()
              .meta({ description: 'External identifier for the order' })
              .exactOptional(),
            loyalty_subscription_id: z
              .string()
              .meta({ description: 'Identifier for the loyalty subscription' })
              .exactOptional(),
          })
          .meta({ description: 'Additional identifiers for the order' })
          .exactOptional(),
        products: z
          .array(
            z.object({
              category: z
                .array(z.string())
                .meta({ description: 'List of categories the product belongs to' })
                .exactOptional(),
              price: z.float64().meta({ description: 'Price of the product' }).exactOptional(),
              productId: z
                .string()
                .meta({ description: 'Unique identifier for the product' })
                .exactOptional(),
              quantity: z
                .float64()
                .meta({ description: 'Quantity of the product' })
                .exactOptional(),
              variantId: z
                .string()
                .meta({ description: 'Identifier for the product variant' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of products in the order' })
          .exactOptional(),
        status: z.string().meta({ description: 'Current status of the order' }).exactOptional(),
        storeId: z
          .string()
          .meta({ description: 'Identifier for the store where the order was placed' })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the order was last updated' })
          .exactOptional(),
      })
      .meta({ description: 'Order details for the redemption' })
      .exactOptional(),
    rewardId: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
    ttl: z
      .int()
      .min(1)
      .meta({ description: 'Time to live in seconds for the redemption request' })
      .exactOptional(),
    autoComplete: z
      .boolean()
      .meta({ description: 'Whether the redemption should be automatically completed' })
      .exactOptional(),
  }),
  response: RedeemSchema,
})

export const postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteHandler = defineHandler({
  param: z.object({ pid: z.uuid(), tid: z.string() }),
  response: RedeemSchema,
})

export const deleteLoyaltyOfferProgramsPidRewardsRevokeHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({ attributedRewardIds: z.string().exactOptional() }),
})

export const postLoyaltyOfferProgramsPidRewardsValidateHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    attributedRewardId: z
      .uuid()
      .meta({ description: 'Unique identifier for the attributed reward' })
      .exactOptional(),
    code: z.string().meta({ description: 'Validation code for the reward' }).exactOptional(),
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Unique identifier for the contact' })
      .exactOptional(),
    loyaltySubscriptionId: z
      .string()
      .meta({ description: 'Identifier for the loyalty subscription' })
      .exactOptional(),
    pointOfSellId: z
      .string()
      .meta({ description: 'Identifier for the point of sale' })
      .exactOptional(),
    rewardId: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
  }),
  response: z.object({
    authorize: z
      .boolean()
      .meta({ description: 'Boolean value to authorize a reward or not' })
      .exactOptional(),
  }),
})

export const getLoyaltyOfferProgramsPidRewardsRidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), rid: z.uuid() }),
  query: z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
  response: z.object({
    attributionPerConsumer: z
      .int()
      .meta({ description: 'Maximum number of times a consumer can be attributed this reward' })
      .exactOptional(),
    balanceDefinitionId: z
      .uuid()
      .meta({ description: 'Unique identifier for the balance definition' })
      .exactOptional(),
    code: z.string().meta({ description: 'Unique code for the reward' }).exactOptional(),
    codeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of codes generated' })
      .exactOptional(),
    codeGeneratorId: z
      .uuid()
      .meta({ description: 'Unique identifier for the code generator' })
      .exactOptional(),
    codePoolId: z
      .uuid()
      .meta({ description: 'Unique identifier for the code pool' })
      .exactOptional(),
    config: z
      .string()
      .meta({ description: 'Configuration settings for the reward' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the reward was created' })
      .exactOptional(),
    disabledAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Disabled date of the reward' })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End date of the reward validity' })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the reward' })
      .exactOptional(),
    expirationModifier: z
      .enum(['startOfPeriod', 'endOfPeriod', 'noModification'])
      .default('noModification')
      .meta({
        description:
          'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
      })
      .exactOptional(),
    expirationUnit: z
      .string()
      .meta({
        description: "Unit of time for the rewards's availability (e.g., day/week/month/year).",
      })
      .exactOptional(),
    expirationValue: z
      .int()
      .meta({ description: 'Number of days/weeks/month/year for reward expiry' })
      .exactOptional(),
    generator: z
      .object({
        createdAt: z
          .string()
          .meta({ description: 'Timestamp when the reward was created' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Public facing description of the reward' })
          .exactOptional(),
        id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
        pattern: z.string().meta({ description: 'Generated pattern' }).exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the reward was created' })
          .exactOptional(),
      })
      .meta({ description: 'object' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the reward' }).exactOptional(),
    limits: z
      .array(
        z.object({
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp when the reward limit was created' })
            .exactOptional(),
          durationUnit: z
            .string()
            .meta({
              description:
                "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
            })
            .exactOptional(),
          durationValue: z
            .int()
            .meta({ description: 'Number of days/weeks/month/year for reward limit' })
            .exactOptional(),
          limitValue: z.int().meta({ description: 'Value of the limit' }).exactOptional(),
          rewardLimitId: z
            .string()
            .meta({ description: 'Unique identifier for the reward limit' })
            .exactOptional(),
          slidingSchedule: z
            .boolean()
            .meta({
              description:
                'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
            })
            .exactOptional(),
          type: z.string().meta({ description: 'Type of reward' }).exactOptional(),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp when the reward limit was created' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Attribution / Redeem Limits for the reward' })
      .exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Id of the loyalty program to which the current reward belongs to' })
      .exactOptional(),
    meta: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional data for reward definition' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
    products: z
      .array(
        z.object({
          createdAt: z
            .string()
            .meta({ description: 'Timestamp when the product was created' })
            .exactOptional(),
          imageRef: z.string().meta({ description: 'URL of the product image' }).exactOptional(),
          productId: z
            .string()
            .meta({ description: 'Unique identifier for the product' })
            .exactOptional(),
          value: z.string().meta({ description: 'string' }).exactOptional(),
        }),
      )
      .meta({ description: 'Selected products for reward definition' })
      .exactOptional(),
    publicDescription: z
      .string()
      .meta({ description: 'Public description for the reward' })
      .exactOptional(),
    publicImage: z.string().meta({ description: 'Public Image for the reward' }).exactOptional(),
    publicName: z.string().meta({ description: 'Public name for the reward' }).exactOptional(),
    redeemPerConsumer: z
      .int()
      .meta({ description: 'Defines the redeem limit for the consumer' })
      .exactOptional(),
    redeemRules: z
      .array(z.string())
      .meta({ description: 'Rules defined to redeem a reward' })
      .exactOptional(),
    rewardConfigs: z
      .object({
        attribution: z
          .string()
          .meta({ description: 'Attribution config of the reward' })
          .exactOptional(),
        code: z.string().meta({ description: 'Code config of the reward' }).exactOptional(),
        value: z.string().meta({ description: 'Value config of the reward' }).exactOptional(),
      })
      .meta({ description: 'object' })
      .exactOptional(),
    rule: z
      .object({
        condition: RuleConditionResponseSchema.meta({
          description: 'Selected rule condition',
        }).exactOptional(),
        createdAt: z
          .string()
          .meta({ description: 'Timestamp when the rule was created' })
          .exactOptional(),
        description: z.string().meta({ description: 'Description of the rule' }).exactOptional(),
        event: z
          .object({
            name: z.string().meta({ description: 'Name of the event' }).exactOptional(),
            source: z.string().meta({ description: 'Source of the event' }).exactOptional(),
          })
          .meta({ description: 'Selected event in the rule' })
          .exactOptional(),
        isInternal: z
          .boolean()
          .meta({ description: "Metric to identify if it's an internal rule or not" })
          .exactOptional(),
        loyaltyProgramId: z
          .string()
          .meta({ description: 'Loyalty Program id to which current rule is associated' })
          .exactOptional(),
        loyaltyVersionId: z
          .int()
          .meta({ description: 'Loyalty Version id to which current rule is associated' })
          .exactOptional(),
        meta: z.any().meta({ description: 'Additional data to define the rule' }).exactOptional(),
        name: z.string().meta({ description: 'Rule name' }).exactOptional(),
        results: z
          .array(
            z.object({
              action: z
                .string()
                .meta({ description: 'Action for the defined rule' })
                .exactOptional(),
              parameters: z
                .array(
                  z.object({
                    name: z.string().meta({ description: 'Name of the rule' }).exactOptional(),
                    value: ValueResponseSchema.meta({
                      description: 'Selected value of the parameter to define the rule',
                    }).exactOptional(),
                  }),
                )
                .meta({ description: 'Parameters to define the reward' })
                .exactOptional(),
              service: z
                .string()
                .meta({ description: 'Selected service to define the reward' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Results of the rule definition' })
          .exactOptional(),
        ruleId: z.string().meta({ description: 'Unique identifier for the rule' }).exactOptional(),
        ruleType: z.string().meta({ description: 'Type of the rule' }).exactOptional(),
        updatedAt: z
          .string()
          .meta({ description: 'Timestamp when the rule was updated' })
          .exactOptional(),
      })
      .meta({ description: 'Rule to define the reward' })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date of attribution of the reward' })
      .exactOptional(),
    subtractBalanceDefinitionId: z
      .string()
      .meta({ description: 'Id of the selected balance while redeeming / attributing a reward' })
      .exactOptional(),
    subtractBalanceStrategy: z
      .string()
      .meta({ description: 'Strategy of the Balance while redeeming / attributing a reward' })
      .exactOptional(),
    subtractBalanceValue: z
      .int()
      .meta({
        description: 'Amount of balance to be selected while redeeming / attributing a reward',
      })
      .exactOptional(),
    subtractTotalBalance: z
      .boolean()
      .meta({ description: 'Value to indicate to subtract full balance or not' })
      .exactOptional(),
    totalAttribution: z
      .int()
      .meta({ description: 'Defines the limit to which a consumer can attribute a reward' })
      .exactOptional(),
    totalRedeem: z
      .int()
      .meta({ description: 'Defines the limit to which a consumer can redeem a reward' })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({ description: 'Id of the Rule to be updated for that reward' })
      .exactOptional(),
    unit: z.string().meta({ description: 'Selected unit of the balance' }).exactOptional(),
    updatedAt: z
      .string()
      .meta({ description: 'Timestamp for when this reward was last updated.' })
      .exactOptional(),
    value: z
      .float64()
      .meta({ description: 'Value of metric in selected config for reward definition' })
      .exactOptional(),
    valueType: z
      .string()
      .meta({ description: 'Type of config selected for reward definition' })
      .exactOptional(),
  }),
})

export const getLoyaltyOfferProgramsPidVouchersHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    sortField: z.enum(['updatedAt', 'createdAt']).default('updatedAt').exactOptional(),
    contactId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    ),
    metadata_key_value: z.string().exactOptional(),
    rewardId: z.string().exactOptional(),
  }),
  response: z.object({
    contactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contact id associated with the current reward' })
      .exactOptional(),
    contactRewards: z
      .array(
        z.object({
          code: z.string().meta({ description: 'Generated code' }).exactOptional(),
          consumedAt: z
            .string()
            .meta({ description: 'Timestamp when the reward limit was consumed' })
            .exactOptional(),
          createdAt: z
            .string()
            .meta({ description: 'Timestamp when the reward limit was created' })
            .exactOptional(),
          expirationDate: z
            .string()
            .meta({ description: 'Reward expiration date' })
            .exactOptional(),
          id: z.string().meta({ description: 'Unique identifier for the contact' }).exactOptional(),
          meta: z
            .record(z.string(), z.any())
            .meta({ description: 'Additional data for the reward' })
            .exactOptional(),
          rewardId: z
            .string()
            .meta({ description: 'Unique identifier for the reward' })
            .exactOptional(),
          unit: z
            .string()
            .meta({ description: 'Unit of the balance selected in the reward definition' })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ description: 'Timestamp when the reward limit was updated' })
            .exactOptional(),
          value: z
            .number()
            .meta({ description: 'Value of the selected reward config' })
            .exactOptional(),
          validFrom: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date from which the voucher becomes valid' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of all the rewards for current contact' })
      .exactOptional(),
    count: z
      .int()
      .meta({ description: 'Count of the rewards associated with the current contact' })
      .exactOptional(),
    loyaltyProgramId: z
      .string()
      .meta({ description: 'Loyalty Program Id for the contact' })
      .exactOptional(),
    loyaltySubscriptionId: z
      .string()
      .meta({ description: 'Loyalty Subscription Id for the contact' })
      .exactOptional(),
  }),
})

export const postLoyaltyTierProgramsPidContactsCidTiersTidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), cid: z.uuid(), tid: z.uuid() }),
  response: z.object({
    contactId: z
      .int()
      .meta({ description: 'Contact to which the tier is assigned' })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    groupId: z
      .uuid()
      .meta({ description: 'Group Id to which the tier is associated' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the assigned tier' }).exactOptional(),
    loyaltyProgramId: z
      .uuid()
      .meta({ description: 'Associated loyalty program Id' })
      .exactOptional(),
    meta: z.record(z.string(), z.any()).meta({ description: 'object' }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getLoyaltyTierProgramsPidTierGroupsHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
  response: z.object({ items: z.array(TierGroupSchema).exactOptional() }),
})

export const postLoyaltyTierProgramsPidTierGroupsHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  json: z.object({
    downgradeStrategy: z
      .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
      .default('real_time')
      .meta({
        description:
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the tier group' }),
    meta: z
      .looseObject({
        isInternal: z
          .boolean()
          .meta({ description: 'Indicates whether the tier group is internal.' })
          .exactOptional(),
      })
      .meta({
        description: 'Additional metadata for the tier group.',
        examples: [{ isInternal: true }],
      })
      .exactOptional(),
    tierOrder: z
      .array(z.string())
      .meta({ description: 'Order of the tiers in the group in ascending order' })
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
      .meta({
        description:
          'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
      })
      .exactOptional(),
    downgradeSchedule: z
      .object({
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
      .meta({
        description:
          'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
      })
      .exactOptional(),
  }),
  response: TierGroupSchema,
})

export const getLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), gid: z.uuid() }),
  query: z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
  response: TierGroupSchema,
})

export const putLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), gid: z.uuid() }),
  json: z.object({
    downgradeStrategy: z
      .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
      .default('real_time')
      .meta({
        description:
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      }),
    name: z.string().meta({ description: 'Name of the tier group' }),
    meta: z
      .looseObject({
        isInternal: z
          .boolean()
          .meta({ description: 'Indicates whether the tier group is internal.' })
          .exactOptional(),
      })
      .meta({
        description: 'Additional metadata for the tier group.',
        examples: [{ isInternal: true }],
      })
      .exactOptional(),
    tierOrder: z
      .array(z.uuid())
      .meta({ description: 'Order of the tiers in the group in ascending order', examples: [[]] }),
    upgradeStrategy: z
      .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
      .default('real_time')
      .meta({
        description:
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      }),
  }),
  response: TierGroupSchema,
})

export const deleteLoyaltyTierProgramsPidTierGroupsGidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), gid: z.uuid() }),
  response: z.string(),
})

export const postLoyaltyTierProgramsPidTierGroupsGidTiersHandler = defineHandler({
  param: z.object({ pid: z.uuid(), gid: z.uuid() }),
  json: z.object({
    accessConditions: z.array(
      z.object({
        balanceDefinitionId: z
          .uuid()
          .meta({ description: 'Balance definition identifier for accessing the tier' })
          .exactOptional(),
        minimumValue: z
          .int()
          .meta({ description: 'Minimum value required to access the tier' })
          .exactOptional(),
      }),
    ),
    imageRef: z.string().meta({ description: 'Image of the tier' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the tier to be created' }),
    tierRewards: z
      .array(
        z.object({
          rewardId: z.uuid().meta({ description: 'Reward unique identifier' }).exactOptional(),
        }),
      )
      .exactOptional(),
  }),
  response: TierSchema,
})

export const getLoyaltyTierProgramsPidTiersHandler = defineHandler({
  param: z.object({ pid: z.uuid() }),
  query: z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
  response: z.object({ items: z.array(TierSchema).exactOptional() }),
})

export const putLoyaltyTierProgramsPidTiersTidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), tid: z.uuid() }),
  json: z.object({
    accessConditions: z.array(
      z.object({
        balanceDefinitionId: z
          .uuid()
          .meta({ description: 'Balance definition identifier for accessing the tier' })
          .exactOptional(),
        minimumValue: z
          .int()
          .meta({ description: 'Minimum value required to access the tier' })
          .exactOptional(),
      }),
    ),
    imageRef: z.string().meta({ description: 'Image of the tier' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the tier to be created' }),
    tierRewards: z.array(
      z.object({
        rewardId: z.uuid().meta({ description: 'Reward unique identifier' }).exactOptional(),
      }),
    ),
  }),
  response: TierSchema,
})

export const deleteLoyaltyTierProgramsPidTiersTidHandler = defineHandler({
  param: z.object({ pid: z.uuid(), tid: z.uuid() }),
  response: z.string(),
})

export const getWalletPassesPassIdInstallUrlContactIdHandler = defineHandler({
  param: z.object({ passId: z.uuid(), contactId: z.string() }),
  query: z.object({ byExtId: z.stringbool().default(false).exactOptional() }),
  response: WalletPassInstallUrlSchema,
})

export const postWalletPassesInstallationIdRedeemHandler = defineHandler({
  param: z.object({ installationId: z.uuid() }),
  json: WalletPassRedeemRequestSchema,
  response: WalletPassRedeemResponseSchema,
})

export const getAutomationCatalogHandler = defineHandler({
  query: z.object({
    category: z
      .enum([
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
      ])
      .exactOptional(),
  }),
  response: z
    .object({
      triggers: z
        .array(
          z.object({
            type: z
              .string()
              .meta({ description: 'The trigger type, as used in `triggers[].type`' })
              .exactOptional(),
            category: z
              .string()
              .meta({
                description: 'Category of the type, as accepted by the `category` parameter',
                examples: ['contacts'],
              })
              .exactOptional(),
            description: z.string().exactOptional(),
            event_names: z
              .array(z.string())
              .meta({
                description:
                  'custom_event only. The custom events the account already receives; `event_name` must be one of them.',
              })
              .exactOptional(),
            readiness: z
              .string()
              .meta({
                description:
                  'no_event_yet for order_created or cart_updated when eCommerce is active but the account has not received such an event yet; the automation starts with the first one. Absent otherwise.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Trigger types this account can use' })
        .exactOptional(),
      unavailable_triggers: z
        .array(
          z.object({
            type: z.string().meta({ description: 'The trigger type' }).exactOptional(),
            category: z
              .string()
              .meta({
                description: 'Category of the type, as accepted by the `category` parameter',
                examples: ['contacts'],
              })
              .exactOptional(),
            requires: z
              .string()
              .meta({ description: 'What is missing, for example ecommerce_activation' })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: 'What must be set up in Brevo before the trigger can be used.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Triggers this account cannot use yet, with what they need. Always present (empty when none).',
        })
        .exactOptional(),
      steps: z
        .array(
          z.object({
            type: z
              .string()
              .meta({ description: 'The step type, as used in `steps[].type`' })
              .exactOptional(),
            category: z
              .string()
              .meta({
                description: 'Category of the type, as accepted by the `category` parameter',
                examples: ['contacts'],
              })
              .exactOptional(),
            description: z.string().exactOptional(),
            unavailable_fields: z
              .array(z.string())
              .meta({
                description:
                  'Fields of this step that are not enabled for this account and are refused with `not_available`, for example ["auth", "headers"] on call_webhook when webhook authentication is not enabled. Absent when every field is available.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Step types this account can use' })
        .exactOptional(),
    })
    .meta({
      description:
        'The trigger types and step types this account can use, each with its name and a short description.',
    }),
})

export const getAutomationCatalogTypeSchemaHandler = defineHandler({
  param: z.object({ type: z.string().regex(/^[a-z][a-z0-9_]{0,63}$/) }),
  response: z
    .object({
      title: z.string().meta({ description: 'The type name' }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'What the trigger or step does' })
        .exactOptional(),
      'x-kind': z
        .enum(['trigger', 'step'])
        .meta({ description: 'trigger or step' })
        .exactOptional(),
      type: z.string().meta({ description: 'Always object' }).exactOptional(),
      properties: z
        .any()
        .meta({ description: 'The fields of the trigger or step object, as JSON Schema' })
        .exactOptional(),
      required: z
        .array(z.string())
        .meta({ description: 'Fields that must be sent' })
        .exactOptional(),
      additionalProperties: z
        .boolean()
        .meta({ description: 'Always false. Unknown fields are refused.' })
        .exactOptional(),
    })
    .meta({
      description:
        'JSON Schema of one trigger object (for `triggers[]`) or one step object (for `steps[]`), with `title` (the type), `description`, `x-kind` (`trigger` or `step`), `properties`, `required` and `additionalProperties: false`. A field with `x-lookup` takes an ID from another resource; the value names that lookup (see the operation description).\n',
    }),
})

export const getAutomationWorkflowsHandler = defineHandler({
  query: z.object({
    name: z.string().min(1).max(255).exactOptional(),
    status: z.enum(['active', 'pause', 'inactive']).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    triggerTypes: z.string().exactOptional(),
  }),
  response: z.object({
    total_workflows_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of automations that match the filters, whatever `limit` and `offset`',
      })
      .exactOptional(),
    workflows: z
      .array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'ID of the automation, for `GET /automation/workflows/{workflowId}` and `PUT /automation/workflows/{workflowId}`',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the automation, as shown in Brevo' })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'active, pause, or inactive (a draft or a stopped automation)' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The matching automations, newest first' })
      .exactOptional(),
  }),
})

export const postAutomationWorkflowsHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .max(255)
      .meta({
        description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
        examples: ['Welcome series'],
      }),
    description: z
      .string()
      .meta({
        description: 'Optional internal description of the automation',
        examples: ['Welcomes new newsletter subscribers'],
      })
      .exactOptional(),
    reentry: z
      .object({
        allowed: z
          .boolean()
          .meta({
            description:
              'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
          })
          .exactOptional(),
        delay: z
          .string()
          .meta({
            description:
              'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
      })
      .exactOptional(),
    triggers: z
      .array(
        z.strictObject({
          type: z
            .enum([
              'added_to_lists',
              'order_created',
              'cart_updated',
              'custom_event',
              'contact_match_one_segment',
              'anniversary',
              'page_visited',
              'removed_from_lists',
              'manual_trigger',
            ])
            .meta({ description: 'Trigger type, as listed by `GET /automation/catalog`' }),
          lists: z
            .array(
              z.object({
                id: z.int().min(1).meta({ description: 'List ID' }),
                name: z
                  .string()
                  .meta({
                    description:
                      "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                  }),
              }),
            )
            .meta({
              description:
                'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
            })
            .exactOptional(),
          event_name: z
            .string()
            .max(100)
            .meta({
              description:
                'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
            })
            .exactOptional(),
          segment: z
            .object({
              id: z.int().min(1).meta({ description: 'Segment ID' }),
              name: z.string().meta({ description: 'Segment name' }),
            })
            .meta({
              description:
                'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
            })
            .exactOptional(),
          schedule: z
            .any()
            .meta({
              description:
                'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
            })
            .exactOptional(),
          attribute: z
            .string()
            .meta({
              description:
                "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
            })
            .exactOptional(),
          when: z
            .enum(['same_day', 'before_the_date', 'after_the_date'])
            .meta({
              description:
                'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
            })
            .exactOptional(),
          offset: z
            .object({
              duration: z
                .int()
                .min(1)
                .meta({ description: 'How many units before or after the date' }),
              unit: z.enum(['day', 'week', 'month']).meta({ description: 'Unit of duration' }),
            })
            .meta({
              description:
                'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(3)
      .meta({
        description:
          'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
      }),
    steps: z
      .array(
        z.strictObject({
          id: z
            .string()
            .regex(/^[A-Za-z0-9_-]{1,32}$/)
            .meta({
              description:
                'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
              examples: ['mail'],
            }),
          type: z
            .enum([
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
            ])
            .meta({ description: 'Step type, as listed by `GET /automation/catalog`' }),
          next: z
            .string()
            .nullable()
            .meta({
              description:
                'The id of the step that runs after this one, or null for the last step. Always send it.',
            }),
          send_email: z
            .any()
            .meta({
              description:
                'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
            })
            .exactOptional(),
          time_delay: z
            .any()
            .meta({
              description:
                'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
            })
            .exactOptional(),
          add_to_list: z
            .any()
            .meta({
              description:
                'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            })
            .exactOptional(),
          remove_from_list: z
            .any()
            .meta({
              description:
                'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            })
            .exactOptional(),
          update_contact_attribute: z
            .any()
            .meta({
              description:
                'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
            })
            .exactOptional(),
          call_webhook: z
            .any()
            .meta({
              description:
                'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
            })
            .exactOptional(),
          send_sms: z
            .any()
            .meta({
              description:
                'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
            })
            .exactOptional(),
          delete_contact: z
            .any()
            .meta({
              description:
                'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
            })
            .exactOptional(),
          blocklist_contact: z
            .any()
            .meta({
              description:
                'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
            })
            .exactOptional(),
          start_another_workflow: z
            .any()
            .meta({
              description:
                'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
            })
            .exactOptional(),
          go_to_step: z
            .any()
            .meta({
              description:
                'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
            })
            .exactOptional(),
          percentage_split: z
            .any()
            .meta({
              description:
                'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(50)
      .meta({
        description:
          'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
      }),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'ID of the new automation. The draft is listed in Brevo under Automations.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of the new automation. Always a draft (inactive) until it is activated.',
      })
      .exactOptional(),
    warnings: z
      .array(
        z.object({
          path: z
            .string()
            .meta({
              description:
                'Where the problem is, for example steps[1].send_email.template_id or triggers[0]',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'template_inactive, template_no_sender, reentry_recommended, event_data_unavailable, list_name_replaced, segment_name_replaced, unicode_needed or us_compliance_off',
            })
            .exactOptional(),
          message: z
            .string()
            .meta({ description: 'What the warning means and how to resolve it' })
            .exactOptional(),
          template_id: z
            .int()
            .meta({ description: 'The template concerned (template warnings only)' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "Problems that do not block the draft but should be resolved before activating it, the same as validate returns, for example an email template that is inactive or has no sender, a recurring trigger without re-entry, or a list name replaced by the account's.",
      })
      .exactOptional(),
    definition: AutomationWorkflowDefinitionSchema.meta({
      description:
        'The new workflow, as `GET /automation/workflows/{workflowId}` returns it, with `editor_url`',
    }).exactOptional(),
  }),
})

export const postAutomationWorkflowsValidateHandler = defineHandler({
  query: z.object({ workflow_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional() }),
  json: z.object({
    name: z
      .string()
      .max(255)
      .meta({
        description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
        examples: ['Welcome series'],
      }),
    description: z
      .string()
      .meta({
        description: 'Optional internal description of the automation',
        examples: ['Welcomes new newsletter subscribers'],
      })
      .exactOptional(),
    reentry: z
      .object({
        allowed: z
          .boolean()
          .meta({
            description:
              'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
          })
          .exactOptional(),
        delay: z
          .string()
          .meta({
            description:
              'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
      })
      .exactOptional(),
    triggers: z
      .array(
        z.strictObject({
          id: z
            .union([z.int(), z.string()])
            .meta({
              description:
                'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
              examples: [1],
            })
            .exactOptional(),
          type: z
            .enum([
              'added_to_lists',
              'order_created',
              'cart_updated',
              'custom_event',
              'contact_match_one_segment',
              'anniversary',
              'page_visited',
              'removed_from_lists',
              'manual_trigger',
            ])
            .meta({ description: 'Trigger type, as listed by `GET /automation/catalog`' }),
          lists: z
            .array(
              z.object({
                id: z.int().min(1).meta({ description: 'List ID' }),
                name: z
                  .string()
                  .meta({
                    description:
                      "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                  }),
              }),
            )
            .meta({
              description:
                'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
            })
            .exactOptional(),
          event_name: z
            .string()
            .max(100)
            .meta({
              description:
                'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
            })
            .exactOptional(),
          segment: z
            .object({
              id: z.int().min(1).meta({ description: 'Segment ID' }),
              name: z.string().meta({ description: 'Segment name' }),
            })
            .meta({
              description:
                'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
            })
            .exactOptional(),
          schedule: z
            .any()
            .meta({
              description:
                'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
            })
            .exactOptional(),
          attribute: z
            .string()
            .meta({
              description:
                "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
            })
            .exactOptional(),
          when: z
            .enum(['same_day', 'before_the_date', 'after_the_date'])
            .meta({
              description:
                'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
            })
            .exactOptional(),
          offset: z
            .object({
              duration: z
                .int()
                .min(1)
                .meta({ description: 'How many units before or after the date' }),
              unit: z.enum(['day', 'week', 'month']).meta({ description: 'Unit of duration' }),
            })
            .meta({
              description:
                'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(3)
      .meta({
        description:
          'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
      }),
    steps: z
      .array(
        z.strictObject({
          id: z
            .union([z.int(), z.string()])
            .meta({
              description:
                'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
              examples: ['mail'],
            }),
          type: z
            .enum([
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
            ])
            .meta({ description: 'Step type, as listed by `GET /automation/catalog`' }),
          next: z
            .union([z.int().nullable(), z.string().nullable()])
            .meta({
              description:
                'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
            }),
          send_email: z
            .any()
            .meta({
              description:
                'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
            })
            .exactOptional(),
          time_delay: z
            .any()
            .meta({
              description:
                'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
            })
            .exactOptional(),
          add_to_list: z
            .any()
            .meta({
              description:
                'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            })
            .exactOptional(),
          remove_from_list: z
            .any()
            .meta({
              description:
                'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            })
            .exactOptional(),
          update_contact_attribute: z
            .any()
            .meta({
              description:
                'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
            })
            .exactOptional(),
          call_webhook: z
            .any()
            .meta({
              description:
                'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
            })
            .exactOptional(),
          send_sms: z
            .any()
            .meta({
              description:
                'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
            })
            .exactOptional(),
          delete_contact: z
            .any()
            .meta({
              description:
                'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
            })
            .exactOptional(),
          blocklist_contact: z
            .any()
            .meta({
              description:
                'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
            })
            .exactOptional(),
          start_another_workflow: z
            .any()
            .meta({
              description:
                'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
            })
            .exactOptional(),
          go_to_step: z
            .any()
            .meta({
              description:
                'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
            })
            .exactOptional(),
          percentage_split: z
            .any()
            .meta({
              description:
                'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(50)
      .meta({
        description:
          'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
      }),
    version: z
      .string()
      .meta({
        description:
          'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
      })
      .exactOptional(),
    confirm_contact_exit: z
      .boolean()
      .meta({
        description:
          'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
      })
      .exactOptional(),
  }),
  response: z.object({
    valid: z
      .boolean()
      .meta({ description: 'True when `POST /automation/workflows` would accept this body' })
      .exactOptional(),
    errors: z
      .array(
        z.object({
          path: z.string().exactOptional(),
          code: z.string().exactOptional(),
          message: z.string().exactOptional(),
        }),
      )
      .meta({
        description:
          'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` (required, invalid_value, invalid_graph, unknown_field (a key the request does not have; `version` or `confirm_contact_exit` without `workflow_id` means an update body: validate it with `workflow_id`), unknown_step, unsupported_type, restricted_by_plan, not_available, event_not_found, template_not_found; with `workflow_id` also version_required, version_conflict, unsupported_workflow, unknown_step_id, unknown_trigger_id, unsupported_setting and contacts_would_exit) and a `message`. Empty when valid.\n',
      })
      .exactOptional(),
    warnings: z
      .array(
        z.object({
          path: z.string().exactOptional(),
          code: z.string().exactOptional(),
          message: z.string().exactOptional(),
          template_id: z.int().exactOptional(),
        }),
      )
      .meta({
        description:
          "Problems that do not block the draft but should be resolved before activating it, each with `path`, `code` and `message`: template_inactive and template_no_sender (with `template_id`; a template made with `POST /smtp/templates` sends from the sender of its `senderId`, so pass an active sender from `GET /senders` when you make one), reentry_recommended (path triggers[i]) for an order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger when `reentry` is not allowed, because each contact will then run the workflow at most once, ever; list_name_replaced and segment_name_replaced (a list or segment name differs from the account's; the account's name is stored); unicode_needed (SMS content with characters outside the GSM 7-bit alphabet and unicode false); us_compliance_off (organisation_prefix or unsubscribe_instructions sent with manage_us_compliance false; they are not stored); event_data_unavailable (a call_webhook include_event_data, or SMS content with `{{ params.* }}` and no event_data, when not every trigger is an event: the event variables stay empty).\n",
      })
      .exactOptional(),
    definition: AutomationWorkflowDefinitionSchema.meta({
      description:
        'When valid, the automation as it would be created or, with `workflow_id`, as it would be after the edit. Its `version` is only a preview of the version after the edit; never send it as `version` (send `current_version`).',
    }).exactOptional(),
    changes: z
      .any()
      .meta({
        description:
          'With `workflow_id` only. What the edit would do, as `PUT /automation/workflows/{workflowId}` returns it (workflow name_changed, description_changed and reentry_changed; triggers and steps kept, changed, added, replaced, removed, moved, where moved is a subset of kept; templates copied and kept)',
      })
      .exactOptional(),
    impact: z
      .any()
      .meta({
        description:
          'With `workflow_id` only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts waiting on steps the edit removes from an active or paused automation; they would leave it',
      })
      .exactOptional(),
    current_version: z
      .string()
      .meta({
        description:
          "With `workflow_id`, always (valid or not). The automation's stored version, the one to send as `version` to `PUT /automation/workflows/{workflowId}`; when it differs from the `version` you sent, the answer has a version_conflict error.",
      })
      .exactOptional(),
    unsupported: z
      .array(z.any())
      .meta({
        description:
          'With `workflow_id`, on an unsupported_workflow error only. The parts the public API cannot express, each `{kind (trigger, step, condition or workflow, as for more than 3 entry triggers), id, type, reason}`; the automation can only be edited in the Brevo editor.',
      })
      .exactOptional(),
  }),
})

export const getAutomationWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({ format: z.literal('request').exactOptional() }),
  response: z.xor([AutomationWorkflowDefinitionSchema, AutomationWorkflowEditableSchema]),
})

export const putAutomationWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: z.object({
    name: z
      .string()
      .max(255)
      .meta({
        description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
        examples: ['Welcome series'],
      }),
    description: z
      .string()
      .meta({
        description:
          'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
        examples: ['Welcomes new newsletter subscribers'],
      })
      .exactOptional(),
    reentry: z
      .object({
        allowed: z
          .boolean()
          .meta({
            description:
              'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
          })
          .exactOptional(),
        delay: z
          .string()
          .meta({
            description:
              'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
      })
      .exactOptional(),
    triggers: z
      .array(
        z.strictObject({
          id: z
            .union([z.int(), z.string()])
            .meta({
              description:
                'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
              examples: [1],
            })
            .exactOptional(),
          type: z
            .enum([
              'added_to_lists',
              'order_created',
              'cart_updated',
              'custom_event',
              'contact_match_one_segment',
              'anniversary',
              'page_visited',
              'removed_from_lists',
              'manual_trigger',
            ])
            .meta({ description: 'Trigger type, as listed by `GET /automation/catalog`' }),
          lists: z
            .array(
              z.object({
                id: z.int().min(1).meta({ description: 'List ID' }),
                name: z
                  .string()
                  .meta({
                    description:
                      "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                  }),
              }),
            )
            .meta({
              description:
                'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
            })
            .exactOptional(),
          event_name: z
            .string()
            .max(100)
            .meta({
              description:
                'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
            })
            .exactOptional(),
          segment: z
            .object({
              id: z.int().min(1).meta({ description: 'Segment ID' }),
              name: z.string().meta({ description: 'Segment name' }),
            })
            .meta({
              description:
                'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
            })
            .exactOptional(),
          schedule: z
            .any()
            .meta({
              description:
                'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
            })
            .exactOptional(),
          attribute: z
            .string()
            .meta({
              description:
                "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
            })
            .exactOptional(),
          when: z
            .enum(['same_day', 'before_the_date', 'after_the_date'])
            .meta({
              description:
                'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
            })
            .exactOptional(),
          offset: z
            .object({
              duration: z
                .int()
                .min(1)
                .meta({ description: 'How many units before or after the date' }),
              unit: z.enum(['day', 'week', 'month']).meta({ description: 'Unit of duration' }),
            })
            .meta({
              description:
                'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(3)
      .meta({
        description:
          'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
      }),
    steps: z
      .array(
        z.strictObject({
          id: z
            .union([z.int(), z.string()])
            .meta({
              description:
                'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
              examples: [3],
            }),
          type: z
            .enum([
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
            ])
            .meta({ description: 'Step type, as listed by `GET /automation/catalog`' }),
          next: z
            .union([z.int().nullable(), z.string().nullable()])
            .meta({
              description:
                'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
            }),
          send_email: z
            .any()
            .meta({
              description:
                'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
            })
            .exactOptional(),
          time_delay: z
            .any()
            .meta({
              description:
                'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
            })
            .exactOptional(),
          add_to_list: z
            .any()
            .meta({
              description:
                'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            })
            .exactOptional(),
          remove_from_list: z
            .any()
            .meta({
              description:
                'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
            })
            .exactOptional(),
          update_contact_attribute: z
            .any()
            .meta({
              description:
                'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
            })
            .exactOptional(),
          call_webhook: z
            .any()
            .meta({
              description:
                'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
            })
            .exactOptional(),
          send_sms: z
            .any()
            .meta({
              description:
                'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
            })
            .exactOptional(),
          delete_contact: z
            .any()
            .meta({
              description:
                'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
            })
            .exactOptional(),
          blocklist_contact: z
            .any()
            .meta({
              description:
                'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
            })
            .exactOptional(),
          start_another_workflow: z
            .any()
            .meta({
              description:
                'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
            })
            .exactOptional(),
          go_to_step: z
            .any()
            .meta({
              description:
                'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
            })
            .exactOptional(),
          percentage_split: z
            .any()
            .meta({
              description:
                'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(50)
      .meta({
        description:
          'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
      }),
    version: z
      .string()
      .meta({
        description:
          'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
        examples: ['v1.b8ae68c34cca6767f93e7a371b35a9ec'],
      }),
    confirm_contact_exit: z
      .boolean()
      .meta({
        description:
          'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the automation' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status of the automation, unchanged by the edit' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The new version, the one `GET /automation/workflows/{workflowId}` now returns; send it with the next edit',
      })
      .exactOptional(),
    warnings: z
      .array(
        z.object({
          path: z.string().exactOptional(),
          code: z.string().exactOptional(),
          message: z.string().exactOptional(),
          template_id: z.int().exactOptional(),
        }),
      )
      .meta({
        description:
          'Problems that do not block, each with `path`, `code`, `message` and, for template warnings, `template_id`. The codes of validation with `workflow_id`, plus: `template_already_copied` (a step kept its copy of a template, so later edits of the source are not used); `contacts_may_exit` (steps of an active or paused workflow were removed, returned even when no contact was waiting on them); `restricted_by_plan`, `not_available`, `event_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `workflow_not_found` and `workflow_step_not_found` on a trigger or step the edit kept unchanged (create would refuse them); and `propagation_incomplete` (the change is saved but may take up to an hour to reach running contacts; sending the same edit again repairs it).',
      })
      .exactOptional(),
    changes: z
      .any()
      .meta({
        description:
          'What the edit did: `workflow` `{"name_changed", "description_changed", "reentry_changed"}`; `triggers` and `steps` each `{"kept", "changed", "added" [{ref, id, type}], "replaced" [{old_id, old_type, id, type}], "removed", "moved"}` (`moved` is a subset of `kept`: kept nodes now at another place in the chain); and `templates` `{"copied" [{step_id, source_template_id, template_id}], "kept" [{step_id, template_id}]}`',
      })
      .exactOptional(),
    impact: z
      .any()
      .meta({
        description:
          '`{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts that were waiting on removed steps of an active or paused automation',
      })
      .exactOptional(),
    definition: AutomationWorkflowDefinitionSchema.meta({
      description:
        'The workflow after the edit, as `GET /automation/workflows/{workflowId}` returns it',
    }).exactOptional(),
  }),
})

export const getAutomationWorkflowsWorkflowIdMetricsHandler = defineHandler({
  param: z.object({ workflowId: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    date_range: z.enum(['last_7_days', 'last_30_days', 'last_90_days']).exactOptional(),
    from_date: z.string().exactOptional(),
    to_date: z.string().exactOptional(),
    include: z.literal('steps').exactOptional(),
  }),
  response: AutomationWorkflowMetricsSchema,
})

export const putAutomationWorkflowsWorkflowIdStatusHandler = defineHandler({
  param: z.object({ workflowId: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: z.strictObject({
    status: z
      .enum(['active', 'pause', 'inactive'])
      .meta({
        description:
          'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
      }),
  }),
  response: z.object({
    status: z.boolean().meta({ description: 'True when the status changed' }).exactOptional(),
    reason: z
      .string()
      .meta({ description: 'Why the status was not changed, when it was not' })
      .exactOptional(),
  }),
})

export const getEmailCampaignsHandler = defineHandler({
  query: z.object({
    type: z.enum(['classic', 'trigger']).exactOptional(),
    status: z
      .enum([
        'suspended',
        'archive',
        'sent',
        'queued',
        'draft',
        'inProcess',
        'inReview',
        'cancelling',
        'cancelled',
      ])
      .exactOptional(),
    statistics: z.enum(['globalStats', 'linksStats', 'statsByDomain']).exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    excludeHtmlContent: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
    excludePdfAttachment: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
  }),
  response: z.object({
    campaigns: z
      .array(
        z.intersection(
          GetExtendedCampaignOverviewSchema,
          z.object({
            recipients: GetCampaignRecipientsSchema,
            shareLink: z
              .url()
              .meta({
                description: 'Link to share the campaign on social medias',
                examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
              })
              .exactOptional(),
            statistics: GetExtendedCampaignStatsSchema,
          }),
        ),
      )
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of Email campaigns retrieved', examples: [24] })
      .exactOptional(),
  }),
})

export const postEmailCampaignsHandler = defineHandler({
  json: z.object({
    abTesting: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        examples: [true],
      })
      .exactOptional(),
    attachmentUrl: z
      .url()
      .meta({
        description:
          'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
        examples: ['https://attachment.domain.com'],
      })
      .exactOptional(),
    emailExpirationDate: z
      .object({
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(3600n))
          .meta({
            description:
              'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
            examples: [30],
          })
          .exactOptional(),
        unit: z
          .enum(['days', 'weeks', 'months'])
          .meta({ description: 'unit of the duration', examples: ['weeks'] })
          .exactOptional(),
      })
      .meta({
        description:
          'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
      })
      .exactOptional(),
    footer: z
      .string()
      .meta({ description: 'Footer of the email campaign', examples: ['[DEFAULT_FOOTER]'] })
      .exactOptional(),
    header: z
      .string()
      .meta({ description: 'Header of the email campaign', examples: ['[DEFAULT_HEADER]'] })
      .exactOptional(),
    htmlContent: z
      .string()
      .meta({
        description:
          '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
        examples: [
          '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
        ],
      })
      .exactOptional(),
    htmlUrl: z
      .url()
      .meta({
        description:
          '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
        examples: ['https://html.domain.com'],
      })
      .exactOptional(),
    increaseRate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(100n))
      .meta({
        description:
          '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        examples: [70],
      })
      .exactOptional(),
    initialQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        examples: [3000],
      })
      .exactOptional(),
    inlineImageActivation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
        examples: [true],
      })
      .exactOptional(),
    ipWarmupEnable: z
      .boolean()
      .default(false)
      .meta({
        description:
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
        examples: [true],
      })
      .exactOptional(),
    mirrorActive: z
      .boolean()
      .meta({ description: 'Use true to enable the mirror link', examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the campaign', examples: ['Newsletter - May 2017'] }),
    params: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
        examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
      })
      .exactOptional(),
    previewText: z
      .string()
      .meta({
        description: 'Preview text or preheader of the email campaign',
        examples: ['Thanks for your order!'],
      })
      .exactOptional(),
    recipients: z
      .object({
        exclusionListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8] }),
          )
          .meta({ description: 'List ids to exclude from the campaign' })
          .exactOptional(),
        exclusionSegmentIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [13] }),
          )
          .meta({ description: 'Segment ids which have to be excluded from a campaign.\n' })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [32] }),
          )
          .meta({
            description:
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          })
          .exactOptional(),
        segmentIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [23] }),
          )
          .meta({
            description:
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
      .exactOptional(),
    replyTo: z
      .email()
      .meta({
        description: 'Email on which the campaign recipients will be able to reply to',
        examples: ['support@myshop.com'],
      })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
        examples: ['2017-06-01T12:30:00+02:00'],
      })
      .exactOptional(),
    sendAtBestTime: z
      .boolean()
      .default(false)
      .meta({
        description: 'Set this to true if you want to send your campaign at best time.',
        examples: [true],
      })
      .exactOptional(),
    sender: z
      .object({
        email: z
          .email()
          .meta({
            description:
              'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
            examples: ['newsletter@myshop.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
            examples: [3],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Sender Name', examples: ['Mary from MyShop'] })
          .exactOptional(),
      })
      .meta({
        description:
          'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
      }),
    splitRule: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(50n))
      .meta({
        description:
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        examples: [50],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
        examples: ['Discover the New Collection !'],
      })
      .exactOptional(),
    subjectA: z
      .string()
      .meta({
        description:
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        examples: ['Discover the New Collection!'],
      })
      .exactOptional(),
    subjectB: z
      .string()
      .meta({
        description:
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        examples: ['Want to discover the New Collection?'],
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
      .exactOptional(),
    templateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
      })
      .exactOptional(),
    toField: z
      .string()
      .meta({
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        examples: ['{FNAME} {LNAME}'],
      })
      .exactOptional(),
    unsubscriptionPageId: z
      .string()
      .meta({
        description:
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
        examples: ['62cbb7fabbe85021021aac52'],
      })
      .exactOptional(),
    updateFormId: z
      .string()
      .meta({
        description:
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
        examples: ['6313436b9ad40e23b371d095'],
      })
      .exactOptional(),
    utmCampaign: z
      .string()
      .meta({
        description:
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
        examples: ['NL_05_2017'],
      })
      .exactOptional(),
    utmContent: z
      .string()
      .meta({
        description:
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        examples: ['hero_button'],
      })
      .exactOptional(),
    utmId: z
      .string()
      .meta({
        description:
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
        examples: ['promo_042'],
      })
      .exactOptional(),
    utmMedium: z
      .string()
      .meta({
        description:
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
        examples: ['email'],
      })
      .exactOptional(),
    utmSource: z
      .string()
      .meta({
        description:
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
        examples: ['brevo'],
      })
      .exactOptional(),
    utmTerm: z
      .string()
      .meta({
        description:
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        examples: ['summer_sale'],
      })
      .exactOptional(),
    winnerCriteria: z
      .enum(['open', 'click'])
      .meta({
        description:
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        examples: ['open'],
      })
      .exactOptional(),
    winnerDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(168n))
      .meta({
        description:
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        examples: [50],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const postEmailCampaignsImagesHandler = defineHandler({
  json: z.object({
    imageUrl: z
      .string()
      .meta({
        description:
          'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
        examples: ['https://somedomain.com/image1.jpg'],
      }),
    name: z
      .string()
      .meta({
        description:
          'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
        examples: ['product-banner.png'],
      })
      .exactOptional(),
  }),
  response: z.object({
    url: z
      .string()
      .meta({
        description: 'URL of the image uploaded',
        examples: [
          'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
        ],
      })
      .exactOptional(),
  }),
})

export const getEmailCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    statistics: z
      .enum(['globalStats', 'linksStats', 'statsByDomain', 'statsByDevice', 'statsByBrowser'])
      .exactOptional(),
    excludeHtmlContent: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .exactOptional(),
  }),
  response: z.intersection(
    GetExtendedCampaignOverviewSchema,
    z.object({
      recipients: GetCampaignRecipientsSchema,
      statistics: GetExtendedCampaignStatsSchema,
    }),
  ),
})

export const putEmailCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    abTesting: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
        examples: [true],
      })
      .exactOptional(),
    attachmentUrl: z
      .url()
      .meta({
        description:
          "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
        examples: ['https://attachment.domain.com'],
      })
      .exactOptional(),
    emailExpirationDate: z
      .object({
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(3600n))
          .meta({
            description:
              'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
            examples: [30],
          })
          .exactOptional(),
        unit: z
          .enum(['days', 'weeks', 'months'])
          .meta({ description: 'unit of the duration', examples: ['weeks'] })
          .exactOptional(),
      })
      .meta({
        description:
          'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
      })
      .exactOptional(),
    footer: z
      .string()
      .meta({ description: 'Footer of the email campaign', examples: ['[DEFAULT_FOOTER]'] })
      .exactOptional(),
    header: z
      .string()
      .meta({ description: 'Header of the email campaign', examples: ['[DEFAULT_HEADER]'] })
      .exactOptional(),
    htmlContent: z
      .string()
      .meta({
        description:
          'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
        examples: [
          '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
        ],
      })
      .exactOptional(),
    htmlUrl: z
      .url()
      .meta({
        description:
          'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
        examples: ['https://html.domain.com'],
      })
      .exactOptional(),
    increaseRate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(100n))
      .meta({
        description:
          'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
        examples: [70],
      })
      .exactOptional(),
    initialQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
        examples: [3000],
      })
      .exactOptional(),
    inlineImageActivation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
        examples: [true],
      })
      .exactOptional(),
    ipWarmupEnable: z
      .boolean()
      .default(false)
      .meta({
        description:
          '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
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
    name: z
      .string()
      .meta({ description: 'Name of the campaign', examples: ['Newsletter - May 2017'] })
      .exactOptional(),
    params: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
        examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
      })
      .exactOptional(),
    previewText: z
      .string()
      .meta({
        description: 'Preview text or preheader of the email campaign',
        examples: ['Thanks for your order!'],
      })
      .exactOptional(),
    recipients: z
      .object({
        exclusionListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8] }),
          )
          .meta({ description: 'List ids which have to be excluded from a campaign' })
          .exactOptional(),
        exclusionSegmentIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [13] }),
          )
          .meta({ description: 'Segment ids which have to be excluded from a campaign.\n' })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [32] }),
          )
          .meta({
            description:
              'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
          })
          .exactOptional(),
        segmentIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [23] }),
          )
          .meta({
            description:
              '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
      .exactOptional(),
    recurring: z
      .boolean()
      .default(false)
      .meta({
        description:
          '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
        examples: [false],
      })
      .exactOptional(),
    replyTo: z
      .email()
      .meta({
        description: 'Email on which campaign recipients will be able to reply to',
        examples: ['support@myshop.com'],
      })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
        examples: ['2017-06-01T12:30:00+02:00'],
      })
      .exactOptional(),
    sendAtBestTime: z
      .boolean()
      .meta({
        description:
          'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
        examples: [true],
      })
      .exactOptional(),
    sender: z
      .object({
        email: z
          .email()
          .meta({
            description: 'Sender email from which the campaign emails are sent',
            examples: ['newsletter@myshop.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
            examples: [3],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Sender Name from which the campaign emails are sent',
            examples: ['Mary from MyShop'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      })
      .exactOptional(),
    splitRule: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(50n))
      .meta({
        description:
          "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
        examples: [50],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'Subject of the campaign', examples: ['Discover the New Collection !'] })
      .exactOptional(),
    subjectA: z
      .string()
      .meta({
        description:
          'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        examples: ['Discover the New Collection!'],
      })
      .exactOptional(),
    subjectB: z
      .string()
      .meta({
        description:
          'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
        examples: ['Want to discover the New Collection?'],
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'Tag of the campaign', examples: ['Newsletter'] })
      .exactOptional(),
    toField: z
      .string()
      .meta({
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        examples: ['{FNAME} {LNAME}'],
      })
      .exactOptional(),
    unsubscriptionPageId: z
      .string()
      .meta({
        description:
          'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
        examples: ['62cbb7fabbe85021021aac52'],
      })
      .exactOptional(),
    updateFormId: z
      .string()
      .meta({
        description:
          '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
        examples: ['6313436b9ad40e23b371d095'],
      })
      .exactOptional(),
    utmCampaign: z
      .string()
      .meta({
        description:
          'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
        examples: ['NL_05_2017'],
      })
      .exactOptional(),
    utmContent: z
      .string()
      .meta({
        description:
          'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        examples: ['hero_button'],
      })
      .exactOptional(),
    utmId: z
      .string()
      .meta({
        description:
          "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
        examples: ['promo_042'],
      })
      .exactOptional(),
    utmMedium: z
      .string()
      .meta({
        description:
          "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
        examples: ['email'],
      })
      .exactOptional(),
    utmSource: z
      .string()
      .meta({
        description:
          "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
        examples: ['brevo'],
      })
      .exactOptional(),
    utmTerm: z
      .string()
      .meta({
        description:
          'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
        examples: ['summer_sale'],
      })
      .exactOptional(),
    winnerCriteria: z
      .enum(['open', 'click'])
      .meta({
        description:
          'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
        examples: ['open'],
      })
      .exactOptional(),
    winnerDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(168n))
      .meta({
        description:
          'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
        examples: [50],
      })
      .exactOptional(),
  }),
})

export const deleteEmailCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getEmailCampaignsCampaignIdAbTestCampaignResultHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    clickRate: z
      .string()
      .meta({ description: 'Click rate for current winning version', examples: ['70%'] })
      .exactOptional(),
    clickedLinks: z
      .object({ 'Version A': AbTestVersionClicksSchema, 'Version B': AbTestVersionClicksSchema })
      .exactOptional(),
    openRate: z
      .string()
      .meta({ description: 'Open rate for current winning version', examples: ['70%'] })
      .exactOptional(),
    statistics: z
      .object({
        clicks: AbTestVersionStatsSchema,
        complaints: AbTestVersionStatsSchema,
        hardBounces: AbTestVersionStatsSchema,
        openers: AbTestVersionStatsSchema,
        softBounces: AbTestVersionStatsSchema,
        unsubscribed: AbTestVersionStatsSchema,
      })
      .exactOptional(),
    winningCriteria: z
      .enum(['Open', 'Click'])
      .meta({ description: 'Criteria chosen for winning version (Open/Click)', examples: ['Open'] })
      .exactOptional(),
    winningSubjectLine: z
      .string()
      .meta({
        description: 'Subject Line of current winning version',
        examples: ['Subject Line A'],
      })
      .exactOptional(),
    winningVersion: z
      .enum(['notAvailable', 'pending', 'tie', 'A', 'B'])
      .meta({
        description:
          'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
        examples: ['A'],
      })
      .exactOptional(),
    winningVersionRate: z
      .string()
      .meta({ description: 'Open/Click rate for the winner version', examples: ['70%'] })
      .exactOptional(),
  }),
})

export const postEmailCampaignsCampaignIdExportRecipientsHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    notifyURL: z
      .url()
      .meta({
        description:
          'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        examples: ['http://requestb.in/173lyyx1'],
      })
      .exactOptional(),
    recipientsType: z
      .enum([
        'all',
        'nonClickers',
        'nonOpeners',
        'clickers',
        'openers',
        'softBounces',
        'hardBounces',
        'unsubscribed',
      ])
      .meta({ description: 'Type of recipients to export for a campaign', examples: ['openers'] }),
  }),
  response: z.object({
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the process created', examples: [78] }),
  }),
})

export const postEmailCampaignsCampaignIdSendNowHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postEmailCampaignsCampaignIdSendReportHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: SendReportSchema,
})

export const postEmailCampaignsCampaignIdSendTestHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: SendTestEmailSchema,
})

export const getEmailCampaignsCampaignIdSharedUrlHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    sharedUrl: z
      .url()
      .meta({
        description:
          'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
        examples: [
          'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
        ],
      }),
  }),
})

export const putEmailCampaignsCampaignIdStatusHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateCampaignStatusSchema,
})

export const getSmsCampaignsHandler = defineHandler({
  query: z.object({
    status: z
      .enum(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess'])
      .exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(500n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    campaigns: z
      .array(
        z.intersection(
          GetSmsCampaignOverviewSchema,
          z.object({
            recipients: GetCampaignRecipientsSchema,
            statistics: GetSmsCampaignStatsSchema,
          }),
        ),
      )
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of SMS campaigns retrieved', examples: [12] })
      .exactOptional(),
  }),
})

export const postSmsCampaignsHandler = defineHandler({
  json: z.object({
    content: z
      .string()
      .meta({
        description:
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
        examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
      }),
    name: z.string().meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] }),
    organisationPrefix: z
      .string()
      .meta({
        description:
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        examples: ['MyCompany'],
      })
      .exactOptional(),
    recipients: z
      .object({
        exclusionListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
          )
          .meta({ description: 'List ids which have to be excluded from a campaign' })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List Id to send the campaign to', examples: [54] }),
          )
          .meta({
            description:
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          }),
      })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        examples: ['2017-05-05T12:30:00+02:00'],
      })
      .exactOptional(),
    sender: z
      .string()
      .max(15)
      .meta({
        description:
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        examples: ['MyShop'],
      }),
    unicodeEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        examples: [true],
      })
      .exactOptional(),
    unsubscribeInstruction: z
      .string()
      .meta({
        description:
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        examples: ['send Stop if you want to unsubscribe.'],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const getSmsCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.intersection(
    GetSmsCampaignOverviewSchema,
    z.object({
      recipients: z
        .object({
          exclusionLists: z
            .array(
              z.object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the exclusion list', examples: [13] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the exclusion list', examples: ['Exclusion List'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          lists: z
            .array(
              z.object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the list', examples: [21] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the list', examples: ['Main List'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
        }),
      statistics: GetSmsCampaignStatsSchema,
      tags: z
        .array(z.string().meta({ description: 'Tag name', examples: ['promo'] }))
        .meta({
          description:
            'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
        })
        .exactOptional(),
    }),
  ),
})

export const putSmsCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    content: z
      .string()
      .meta({
        description:
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
        examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] })
      .exactOptional(),
    organisationPrefix: z
      .string()
      .meta({
        description:
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        examples: ['MyCompany'],
      })
      .exactOptional(),
    recipients: z
      .object({
        exclusionListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
          )
          .meta({ description: 'List ids which have to be excluded from a campaign' })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List Id to send the campaign to', examples: [54] }),
          )
          .meta({
            description:
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
          }),
      })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        examples: ['2017-05-05T12:30:00+02:00'],
      })
      .exactOptional(),
    sender: z
      .string()
      .max(15)
      .meta({
        description:
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
        examples: ['MyShop'],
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
    unsubscribeInstruction: z
      .string()
      .meta({
        description:
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        examples: ['send Stop if you want to unsubscribe.'],
      })
      .exactOptional(),
  }),
})

export const deleteSmsCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postSmsCampaignsCampaignIdExportRecipientsHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    notifyURL: z
      .url()
      .meta({
        description:
          'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        examples: ['http://requestb.in/173lyyx1'],
      })
      .exactOptional(),
    recipientsType: z
      .enum(['all', 'delivered', 'answered', 'softBounces', 'hardBounces', 'unsubscribed'])
      .meta({
        description: 'Filter the recipients based on how they interacted with the campaign',
        examples: ['answered'],
      }),
  }),
  response: z.object({
    processId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the process created', examples: [78] }),
  }),
})

export const postSmsCampaignsCampaignIdSendNowHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postSmsCampaignsCampaignIdSendReportHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: SendReportSchema,
})

export const postSmsCampaignsCampaignIdSendTestHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    phoneNumber: z
      .string()
      .meta({
        description:
          'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
        examples: ['33689965433'],
      })
      .exactOptional(),
  }),
})

export const putSmsCampaignsCampaignIdStatusHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateCampaignStatusSchema,
})

export const getWhatsappCampaignsHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    campaigns: z
      .array(
        z.object({
          campaignName: z
            .string()
            .meta({ description: 'Name of the WhatsApp Campaign', examples: ['Test Campaign'] }),
          campaignStatus: z
            .enum([
              'draft',
              'scheduled',
              'pending',
              'approved',
              'running',
              'suspended',
              'rejected',
              'sent',
            ])
            .meta({ description: 'Status of the Whatsapp Campaign', examples: ['draft'] }),
          createdAt: z
            .string()
            .meta({
              description:
                'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-06-01T12:30:00Z'],
            }),
          errorReason: z
            .string()
            .meta({ description: 'Error Reason associated with the WhatsApp campaign sending' })
            .exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the WhatsApp Campaign', examples: [1672035851100690] }),
          invalidatedContacts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Count of invalidated contacts', examples: [0] })
            .exactOptional(),
          modifiedAt: z
            .string()
            .meta({
              description:
                'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-05-01T12:30:00Z'],
            }),
          readPercentage: z
            .float32()
            .meta({
              description: 'Read percentage of the the whatsapp campaign created',
              examples: [28.57],
            })
            .exactOptional(),
          scheduledAt: z
            .string()
            .meta({
              description:
                'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
              examples: ['2017-06-01T12:30:00Z'],
            }),
          stats: WhatsappCampStatsSchema.exactOptional(),
          templateId: z
            .string()
            .meta({ description: 'Id of the WhatsApp template', examples: [637660278078655] }),
        }),
      )
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of WhatsApp campaigns retrieved', examples: [40] })
      .exactOptional(),
  }),
})

export const postWhatsappCampaignsHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({ description: 'Name of the WhatsApp campaign creation', examples: ['Test Campaign'] }),
    recipients: z
      .object({
        excludedListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8] }),
          )
          .meta({ description: 'List ids to exclude from the campaign' })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [32] }),
          )
          .meta({
            description:
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          })
          .exactOptional(),
        segments: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [23] }),
          )
          .meta({
            description:
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'Segment ids and List ids to include/exclude from campaign' }),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
        examples: ['2017-06-01T12:30:00+02:00'],
      }),
    templateId: z
      .int()
      .meta({ description: 'Id of the WhatsApp template in **approved** state', examples: [19] }),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const getWhatsappCampaignsConfigHandler = defineHandler({
  response: z.object({
    businessStatus: z
      .string()
      .meta({
        description: 'Verification status information of the Business account',
        examples: ['verified'],
      })
      .exactOptional(),
    phoneNumberNameStatus: z
      .enum(['APPROVED', 'PENDING', 'REJECTED'])
      .meta({
        description: 'Status of the name associated with WhatsApp Phone number',
        examples: ['APPROVED'],
      })
      .exactOptional(),
    phoneNumberQuality: z
      .enum(['GREEN', 'YELLOW', 'RED'])
      .meta({
        description:
          'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
        examples: ['GREEN'],
      })
      .exactOptional(),
    sendingLimit: z
      .string()
      .meta({ description: 'Sending limit of the WhatsApp account', examples: ['TIER_1K'] })
      .exactOptional(),
    whatsappBusinessAccountId: z
      .string()
      .meta({ description: 'Id of the WhatsApp business account', examples: [105569359072383] })
      .exactOptional(),
    whatsappBusinessAccountStatus: z
      .enum(['APPROVED', 'PENDING', 'REJECTED'])
      .meta({
        description: 'Status information related to WhatsApp Api account',
        examples: ['APPROVED'],
      })
      .exactOptional(),
  }),
})

export const postWhatsappCampaignsTemplateHandler = defineHandler({
  json: z.object({
    bodyText: z
      .string()
      .meta({
        description: 'Body of the template. **Maximum allowed characters are 1024**',
        examples: ['making it look like readable English'],
      }),
    category: z
      .enum(['MARKETING', 'UTILITY'])
      .meta({ description: 'Category of the template', examples: ['MARKETING'] }),
    headerText: z
      .string()
      .meta({
        description:
          'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
        examples: ['Test WhatsApp campaign'],
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: 'Language of the template. For Example :\n**en** for English\n',
        examples: ['en'],
      }),
    mediaUrl: z
      .string()
      .meta({
        description:
          'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
        examples: ['https://attachment.domain.com'],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the template', examples: ['Test template'] }),
    source: z
      .enum(['Automation', 'Conversations'])
      .meta({ description: 'source of the template' })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const getWhatsappCampaignsTemplateListHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    source: z.enum(['Automation', 'Conversations']).exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of whatsApp templates retrieved', examples: [24] })
      .exactOptional(),
    templates: z
      .array(
        z.object({
          category: z
            .string()
            .meta({ description: 'category of the template', examples: ['MARKETING'] }),
          createdAt: z
            .string()
            .meta({
              description:
                'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-06-01T12:30:00Z'],
            }),
          errorReason: z
            .string()
            .meta({ description: 'Error reason in the template creation', examples: ['NONE'] })
            .exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the whatsApp template', examples: [235] }),
          language: z
            .string()
            .meta({ description: 'Language in which template exists', examples: ['en'] }),
          modifiedAt: z
            .string()
            .meta({
              description:
                'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-05-01T12:30:00Z'],
            }),
          name: z
            .string()
            .meta({ description: 'Name of the whatsApp template', examples: ['Test template'] }),
          status: z
            .string()
            .meta({ description: 'Status of the whatsApp template', examples: ['approved'] }),
          type: z
            .string()
            .meta({ description: 'Type of the whatsApp template', examples: ['whatsapp'] }),
        }),
      )
      .exactOptional(),
  }),
})

export const postWhatsappCampaignsTemplateApprovalTemplateIdHandler = defineHandler({
  param: z.object({ templateId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    campaignName: z
      .string()
      .meta({ description: 'Name of the WhatsApp Campaign', examples: ['Test Campaign'] }),
    campaignStatus: z
      .enum([
        'draft',
        'scheduled',
        'pending',
        'approved',
        'running',
        'suspended',
        'rejected',
        'sent',
      ])
      .meta({ description: 'Status of the WhatsApp Campaign', examples: ['draft'] }),
    createdAt: z
      .string()
      .meta({
        description: 'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-06-01T12:30:00Z'],
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the WhatsApp Campaign', examples: [1672035851100690] }),
    modifiedAt: z
      .string()
      .meta({
        description:
          'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-01T12:30:00Z'],
      }),
    scheduledAt: z
      .string()
      .meta({
        description:
          'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
        examples: ['2017-06-01T12:30:00Z'],
      })
      .exactOptional(),
    recipients: z
      .object({
        excludedLists: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [45] }),
          )
          .meta({ description: 'List of excluded list IDs' })
          .exactOptional(),
        includedLists: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [22] }),
          )
          .meta({ description: 'List of included list IDs' })
          .exactOptional(),
        segments: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [23] }),
          )
          .meta({ description: 'List of segment IDs' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Type of recipients (list or segment)', examples: ['list'] })
          .exactOptional(),
      })
      .meta({ description: 'Recipients of the WhatsApp Campaign' }),
    senderNumber: z
      .string()
      .meta({ description: 'Sender of the WhatsApp Campaign', examples: [9368207029] }),
    stats: WhatsappCampStatsSchema.exactOptional(),
    template: z.object({
      body_variables: z
        .array(VariablesItemsSchema)
        .meta({ description: 'array of variables item variables' })
        .exactOptional(),
      button_type: z
        .string()
        .meta({ examples: ['QUICK_REPLIES'] })
        .exactOptional(),
      category: z
        .string()
        .meta({ description: 'description of the template', examples: ['Marketing'] })
        .exactOptional(),
      components: z
        .array(
          z.object({
            text: z
              .string()
              .meta({ examples: ['Life is a long lesson in humility'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['BODY'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'array of component item objects' })
        .exactOptional(),
      contains_button: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      display_header: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      header_type: z
        .string()
        .meta({ description: 'type of header', examples: ['text'] })
        .exactOptional(),
      header_variables: z
        .array(VariablesItemsSchema)
        .meta({ description: 'array of variables item object' })
        .exactOptional(),
      hide_footer: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      language: z
        .string()
        .meta({ description: 'language of the template', examples: ['en_GB'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'name of the template', examples: ['wta107'] })
        .exactOptional(),
    }),
  }),
})

export const putWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    campaignName: z
      .string()
      .meta({ description: 'Name of the campaign', examples: ['Test WhatsApp'] })
      .exactOptional(),
    campaignStatus: z
      .enum(['scheduled', 'suspended'])
      .default('scheduled')
      .meta({ description: 'Status of the campaign', examples: ['scheduled'] })
      .exactOptional(),
    recipients: z
      .object({
        excludedListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [8] }),
          )
          .meta({ description: 'List ids to exclude from the campaign' })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [32] }),
          )
          .meta({
            description:
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
          })
          .exactOptional(),
        segments: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [23] }),
          )
          .meta({
            description:
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
      .exactOptional(),
    rescheduleFor: z
      .string()
      .meta({
        description:
          'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
        examples: ['2017-06-01T12:30:00+02:00'],
      })
      .exactOptional(),
  }),
})

export const deleteWhatsappCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getCompaniesHandler = defineHandler({
  query: z.object({
    'filters[attributes.name]': z.string().exactOptional(),
    linkedContactsIds: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    linkedDealsIds: z.string().exactOptional(),
    modifiedSince: z.string().exactOptional(),
    createdSince: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    sortBy: z.string().exactOptional(),
  }),
  response: z
    .object({
      items: z.array(CompanySchema).meta({ description: 'List of companies' }).exactOptional(),
    })
    .meta({ description: 'List of companies' }),
})

export const postCompaniesHandler = defineHandler({
  json: z.object({
    attributes: z
      .object({})
      .meta({
        description: 'Attributes for company creation',
        examples: [
          { domain: 'https://example.com', industry: 'Fabric', owner: '60e68d60582a3b006f524197' },
        ],
      })
      .exactOptional(),
    countryCode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Country code if phone_number is passed in attributes.',
        examples: [91],
      })
      .exactOptional(),
    linkedContactsIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'Contact ids to be linked with company', examples: [[1, 2, 3]] })
      .exactOptional(),
    linkedDealsIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids to be linked with company',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of company', examples: ['company'] }),
  }),
  response: z
    .object({
      id: z
        .string()
        .meta({ description: 'Unique company id', examples: ['61a5cd07ca1347c82306ad06'] }),
    })
    .meta({ description: 'Created company id' }),
})

export const postCompaniesImportHandler = defineHandler({
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
        examples: [false],
      })
      .exactOptional(),
    mapping: z
      .object({})
      .meta({
        description:
          'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
      })
      .exactOptional(),
  }),
  response: z.object({
    processId: z
      .int()
      .meta({ description: 'The ID of the import process', examples: [50] })
      .exactOptional(),
  }),
})

export const patchCompaniesLinkUnlinkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    linkContactIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Contact ids for contacts to be linked with company',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
    linkDealsIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids for deals to be linked with company',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    unlinkContactIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Contact ids for contacts to be unlinked from company',
        examples: [[4, 5, 6]],
      })
      .exactOptional(),
    unlinkDealsIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids for deals to be unlinked from company',
        examples: [
          ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
        ],
      })
      .exactOptional(),
  }),
})

export const getCompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CompanySchema,
})

export const deleteCompaniesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchCompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    attributes: z
      .object({})
      .meta({
        description: 'Attributes for company update',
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
      })
      .exactOptional(),
    countryCode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Country code if phone_number is passed in attributes.',
        examples: [91],
      })
      .exactOptional(),
    linkedContactsIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
    linkedDealsIds: z
      .array(z.string())
      .meta({
        description:
          'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of company', examples: ['company'] })
      .exactOptional(),
  }),
  response: CompanySchema,
})

export const postCrmAttributesHandler = defineHandler({
  json: z.object({
    attributeType: z
      .enum(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice'])
      .meta({
        description: 'The type of attribute (must be one of the defined enums)',
        examples: ['single-select'],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of the attribute',
        examples: ['This is a sample attribute description.'],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'The label for the attribute (max 50 characters, cannot be empty)',
        examples: ['Attribute Label'],
      }),
    objectType: z
      .enum(['companies', 'deals'])
      .meta({
        description:
          'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
        examples: ['companies'],
      }),
    optionsLabels: z
      .array(z.string())
      .meta({
        description: 'Options for multi-choice or single-select attributes',
        examples: [['Option 1', 'Option 2', 'Option 3']],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .string()
      .meta({
        description: 'Unique ID of the created attribute',
        examples: ['61a5cd07ca1347c82306ad07'],
      }),
  }),
})

export const deleteCrmAttributesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchCrmAttributesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.strictObject({
    label: z
      .string()
      .meta({ description: 'Attribute display label', examples: ['New label'] })
      .exactOptional(),
    optionsLabels: z
      .array(
        z.strictObject({
          key: z
            .string()
            .meta({ description: 'Internal option identifier', examples: ['value_1'] }),
          value: z
            .string()
            .meta({ description: 'Display label for the option', examples: ['Updated value'] }),
        }),
      )
      .meta({ description: 'Updated labels for selectable options' })
      .exactOptional(),
    objectType: z
      .enum(['companies', 'deals'])
      .meta({
        description:
          'The type of object the attribute belongs to, it cannot be updated after creation',
        examples: ['companies'],
      })
      .exactOptional(),
  }),
})

export const getCrmAttributesCompaniesHandler = defineHandler({
  response: z
    .array(
      z
        .object({
          internalName: z
            .string()
            .meta({ description: 'Internal name of the attribute', examples: ['name'] })
            .exactOptional(),
          attributeTypeName: z
            .string()
            .meta({ description: 'Type of the attribute', examples: ['text'] })
            .exactOptional(),
          label: z
            .string()
            .meta({ description: 'Display label of the attribute', examples: ['Company Name'] })
            .exactOptional(),
          attributeOptions: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({ examples: ['custom key'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ examples: ['custom label'] })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Options for single-select or multi-choice attributes' })
            .exactOptional(),
          isRequired: z
            .boolean()
            .meta({ description: 'Whether this attribute is required', examples: [true] })
            .exactOptional(),
          isValueReadonly: z
            .boolean()
            .meta({ description: 'Whether this attribute value is read-only', examples: [false] })
            .exactOptional(),
        })
        .meta({ description: 'Company attribute details' }),
    )
    .meta({ description: 'List of company attributes' }),
})

export const getCrmAttributesDealsHandler = defineHandler({
  response: z
    .array(
      z
        .object({
          internalName: z
            .string()
            .meta({ description: 'Internal name of the attribute', examples: ['deal_name'] })
            .exactOptional(),
          attributeTypeName: z
            .string()
            .meta({ description: 'Type of the attribute', examples: ['text'] })
            .exactOptional(),
          label: z
            .string()
            .meta({ description: 'Display label of the attribute', examples: ['Deal Name'] })
            .exactOptional(),
          attributeOptions: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({ examples: ['custom key'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ examples: ['custom label'] })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Options for single-select or multi-choice attributes' })
            .exactOptional(),
          isRequired: z
            .boolean()
            .meta({ description: 'Whether this attribute is required', examples: [true] })
            .exactOptional(),
          isValueReadonly: z
            .boolean()
            .meta({ description: 'Whether this attribute value is read-only', examples: [false] })
            .exactOptional(),
        })
        .meta({ description: 'Deal attribute details' }),
    )
    .meta({ description: 'List of deal attributes' }),
})

export const getCrmDealsHandler = defineHandler({
  query: z.object({
    'filters[attributes.deal_name]': z.string().exactOptional(),
    'filters[attributes.deal_owner]': z.string().exactOptional(),
    'filters[attributes.deal_stage]': z.string().exactOptional(),
    'filters[attributes.pipeline]': z.string().exactOptional(),
    'filters[linkedCompaniesIds]': z.string().exactOptional(),
    'filters[linkedContactsIds]': z.string().exactOptional(),
    modifiedSince: z.string().exactOptional(),
    createdSince: z.string().exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    sortBy: z.string().exactOptional(),
  }),
  response: z
    .object({ items: z.array(DealSchema).meta({ description: 'List of deals' }).exactOptional() })
    .meta({ description: 'List of Deals' }),
})

export const postCrmDealsHandler = defineHandler({
  json: z.object({
    attributes: z
      .object({})
      .meta({
        description:
          'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
      })
      .exactOptional(),
    linkedCompaniesIds: z
      .array(z.string())
      .meta({
        description: 'Company ids to be linked with deal',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    linkedContactsIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'Contact ids to be linked with deal', examples: [[1, 2, 3]] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of deal', examples: ['Deal: Connect with company'] }),
  }),
  response: z
    .object({
      id: z
        .string()
        .meta({ description: 'Unique deal id', examples: ['61a5cd07ca1347c82306ad06'] }),
    })
    .meta({ description: 'Created deal id' }),
})

export const postCrmDealsImportHandler = defineHandler({
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
        examples: [false],
      })
      .exactOptional(),
    mapping: z
      .object({})
      .meta({
        description:
          'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
      })
      .exactOptional(),
  }),
  response: z.object({
    processId: z
      .int()
      .meta({ description: 'The ID of the import process', examples: [50] })
      .exactOptional(),
  }),
})

export const patchCrmDealsLinkUnlinkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    linkCompanyIds: z
      .array(z.string())
      .meta({
        description: 'Company ids to be linked with deal',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    linkContactIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Contact ids for contacts to be linked with deal',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
    unlinkCompanyIds: z
      .array(z.string())
      .meta({
        description: 'Company ids to be unlinked from deal',
        examples: [
          ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
        ],
      })
      .exactOptional(),
    unlinkContactIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'Contact ids for contacts to be unlinked from deal',
        examples: [[4, 5, 6]],
      })
      .exactOptional(),
  }),
})

export const getCrmDealsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DealSchema,
})

export const deleteCrmDealsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchCrmDealsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    attributes: z
      .object({})
      .meta({
        description:
          'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
      })
      .exactOptional(),
    linkedCompaniesIds: z
      .array(z.string())
      .meta({
        description:
          'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    linkedContactsIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of deal', examples: ['Deal: Connect with client'] })
      .exactOptional(),
  }),
})

export const getCrmFilesHandler = defineHandler({
  query: z.object({
    entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
    entityIds: z.string().exactOptional(),
    dateFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    dateTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
  }),
  response: z.array(FileDataSchema).meta({ description: 'List of files' }),
})

export const postCrmFilesHandler = defineHandler({
  form: z.object({
    companyId: z.string().exactOptional(),
    contactId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    dealId: z.string().exactOptional(),
    file: z.file().meta({ description: 'File data to create a file.' }),
  }),
  response: FileDataSchema,
})

export const getCrmFilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z
    .object({
      fileUrl: z
        .string()
        .meta({
          description: 'A unique link to download the requested file.',
          examples: ['https://storage.googleapis.com/brevo-app-crm.......-sample.pdf'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Downloadable file link' }),
})

export const deleteCrmFilesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getCrmFilesIdDataHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: FileDataSchema,
})

export const getCrmNotesHandler = defineHandler({
  query: z.object({
    entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
    entityIds: z.string().exactOptional(),
    dateFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    dateTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
  }),
  response: z.array(NoteSchema).meta({ description: 'List of notes' }),
})

export const postCrmNotesHandler = defineHandler({
  json: NoteDataSchema,
  response: z
    .object({
      id: z
        .string()
        .meta({ description: 'Unique note Id', examples: ['61a5cd07ca1347c82306ad09'] })
        .exactOptional(),
    })
    .meta({ description: 'Created Note ID' }),
})

export const getCrmNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NoteSchema,
})

export const deleteCrmNotesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchCrmNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: NoteDataSchema,
})

export const getCrmPipelineDetailsHandler = defineHandler({ response: PipelineSchema })

export const getCrmPipelineDetailsAllHandler = defineHandler({ response: PipelinesSchema })

export const getCrmPipelineDetailsPipelineIDHandler = defineHandler({
  param: z.object({ pipelineID: z.string() }),
  response: PipelinesSchema,
})

export const getCrmTasksHandler = defineHandler({
  query: z.object({
    'filter[type]': z.string().exactOptional(),
    'filter[status]': z.enum(['done', 'undone']).exactOptional(),
    'filter[date]': z.enum(['overdue', 'today', 'tomorrow', 'week', 'range']).exactOptional(),
    'filter[assignTo]': z.string().exactOptional(),
    'filter[contacts]': z.string().exactOptional(),
    'filter[deals]': z.string().exactOptional(),
    'filter[companies]': z.string().exactOptional(),
    dateFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    dateTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
    sort: z.enum(['asc', 'desc']).exactOptional(),
    sortBy: z.string().exactOptional(),
  }),
  response: z
    .object({ items: z.array(TaskSchema).meta({ description: 'List of tasks' }).exactOptional() })
    .meta({ description: 'List of tasks' }),
})

export const postCrmTasksHandler = defineHandler({
  json: z.object({
    assignToId: z
      .string()
      .meta({
        description: 'To assign a task to a user you can use either the account email or ID.',
        examples: ['5faab4b7f195bb3c4c31e62a'],
      })
      .exactOptional(),
    companiesIds: z
      .array(z.string())
      .meta({
        description: 'Companies ids for companies a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    contactsIds: z
      .array(z.int())
      .meta({ description: 'Contact ids for contacts linked to this task', examples: [[1, 2, 3]] })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task due date and time', examples: ['2021-11-01T17:44:54.668Z'] }),
    dealsIds: z
      .array(z.string())
      .meta({
        description: 'Deal ids for deals a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Task marked as done', examples: [false] })
      .exactOptional(),
    duration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
        examples: [600000],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of task', examples: ['Task: Connect with client'] }),
    notes: z
      .string()
      .meta({
        description: 'Notes added to a task',
        examples: ['In communication with client for resolution of queries.'],
      })
      .exactOptional(),
    reminder: TaskReminderSchema.exactOptional(),
    taskTypeId: z
      .string()
      .meta({
        description: 'Id for type of task e.g Call / Email / Meeting etc.',
        examples: ['61a5cd07ca1347c82306ad09'],
      }),
  }),
  response: z
    .object({
      id: z
        .string()
        .meta({ description: 'Unique task id', examples: ['61a5cd07ca1347c82306ad06'] }),
    })
    .meta({ description: 'Task Details' }),
})

export const getCrmTasksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TaskSchema,
})

export const deleteCrmTasksIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchCrmTasksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    assignToId: z
      .string()
      .meta({
        description: 'To assign a task to a user you can use either the account email or ID.',
        examples: ['5faab4b7f195bb3c4c31e62a'],
      })
      .exactOptional(),
    companiesIds: z
      .array(z.string())
      .meta({
        description: 'Companies ids for companies a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      })
      .exactOptional(),
    contactsIds: z
      .array(z.int())
      .meta({ description: 'Contact ids for contacts linked to this task', examples: [[1, 2, 3]] })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task date/time', examples: ['2021-11-01T17:44:54.668Z'] })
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
    done: z
      .boolean()
      .meta({ description: 'Task marked as done', examples: [false] })
      .exactOptional(),
    duration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
        examples: [600000],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of task', examples: ['Task: Connect with client'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Notes added to a task',
        examples: ['In communication with client for resolution of queries.'],
      })
      .exactOptional(),
    reminder: TaskReminderSchema.exactOptional(),
    taskTypeId: z
      .string()
      .meta({
        description: 'Id for type of task e.g Call / Email / Meeting etc.',
        examples: ['61a5cd07ca1347c82306ad09'],
      })
      .exactOptional(),
  }),
})

export const getCrmTasktypesHandler = defineHandler({
  response: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ description: 'Id of task type', examples: ['61a88a2eb7a574180261234'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Title of task type', examples: ['Email'] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of task types' }),
})

export const postWhatsappSendMessageHandler = defineHandler({
  json: z.xor([
    z.object({
      contactNumbers: z
        .array(
          z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
        )
        .meta({ description: 'List of phone numbers of the contacts' }),
      params: z
        .object({})
        .meta({
          description:
            'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
          examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
        })
        .exactOptional(),
      senderNumber: z
        .string()
        .meta({
          description: 'WhatsApp Number with country code. Example, 85264318721',
          examples: [919876543210],
        }),
      templateId: z.int().meta({ description: 'ID of the template to send', examples: [123] }),
    }),
    z.object({
      contactNumbers: z
        .array(
          z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
        )
        .meta({ description: 'List of phone numbers of the contacts' }),
      senderNumber: z
        .string()
        .meta({
          description: 'WhatsApp Number with country code. Example, 85264318721',
          examples: [919876543210],
        }),
      text: z
        .string()
        .meta({
          description:
            'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
          examples: ['Hi! There i am a message'],
        }),
    }),
  ]),
  response: z.object({
    messageId: z
      .uuidv4()
      .meta({
        description: 'messageId of sent message',
        examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
      }),
  }),
})

export const getWhatsappStatisticsEventsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(10000n)).default(2500n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    contactNumber: z.string().exactOptional(),
    event: z
      .enum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'])
      .exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    events: z
      .array(
        z.object({
          body: z
            .string()
            .meta({
              description:
                'Text of the reply (will be there only in case of `reply` event with text)',
              examples: ['Hi! I am a reply'],
            })
            .exactOptional(),
          contactNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          date: z
            .string()
            .meta({
              description: 'UTC date-time on which the event has been generated',
              examples: ['2017-03-12T12:30:00Z'],
            }),
          event: z
            .enum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'])
            .meta({ description: 'Event which occurred', examples: ['delivered'] }),
          mediaUrl: z
            .url()
            .meta({
              description:
                'Url of the media reply (will be there only in case of `reply` event with media)',
              examples: ['https://example.com/media.png'],
            })
            .exactOptional(),
          messageId: z
            .string()
            .meta({
              description: 'Message ID which generated the event',
              examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
            }),
          reason: z
            .string()
            .meta({
              description:
                'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
              examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
            })
            .exactOptional(),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
        }),
      )
      .exactOptional(),
  }),
})

export const getSmtpBlockedContactsHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    senders: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    contacts: z
      .array(
        z.object({
          blockedAt: z
            .string()
            .meta({
              description: 'Date when the contact was blocked or unsubscribed on',
              examples: ['2017-05-01T12:30:00Z'],
            }),
          email: z
            .email()
            .meta({
              description: 'Email address of the blocked or unsubscribed contact',
              examples: ['john.smith@example.com'],
            }),
          reason: z
            .object({
              code: z
                .enum([
                  'unsubscribedViaMA',
                  'unsubscribedViaEmail',
                  'adminBlocked',
                  'unsubscribedViaApi',
                  'hardBounce',
                  'contactFlaggedAsSpam',
                ])
                .meta({
                  description:
                    'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                  examples: ['AdminBlocked'],
                })
                .exactOptional(),
              message: z
                .string()
                .meta({
                  description:
                    'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                  examples: ['Admin blocked'],
                })
                .exactOptional(),
            })
            .meta({
              description: 'Reason for blocking / unsubscribing',
              examples: ['Admin blocked'],
            }),
          senderEmail: z
            .email()
            .meta({
              description: 'Sender email address of the blocked or unsubscribed contact',
              examples: ['john.smith@example.com'],
            }),
        }),
      )
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of blocked or unsubscribed contact', examples: [1] })
      .exactOptional(),
  }),
})

export const deleteSmtpBlockedContactsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
})

export const getSmtpBlockedDomainsHandler = defineHandler({
  response: z.object({
    domains: z
      .array(z.string().meta({ description: 'name of blocked domain', examples: ['contact.com'] }))
      .meta({ description: 'List of all blocked domains' }),
  }),
})

export const postSmtpBlockedDomainsHandler = defineHandler({
  json: z.object({
    domain: z
      .string()
      .meta({ description: 'name of the domain to be blocked', examples: ['example.com'] }),
  }),
})

export const deleteSmtpBlockedDomainsDomainHandler = defineHandler({
  param: z.object({ domain: z.string() }),
})

export const postSmtpDeleteHardbouncesHandler = defineHandler({
  json: z.object({
    contactEmail: z
      .email()
      .meta({ description: 'Target a specific email address', examples: ['alex76@example.com'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
        examples: ['2017-01-31'],
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
        examples: ['2016-12-31'],
      })
      .exactOptional(),
  }),
})

export const postSmtpEmailHandler = defineHandler({
  json: z.object({
    attachment: z
      .array(
        z.object({
          content: z
            .string()
            .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
            .meta({ description: 'Base64-encoded attachment data', examples: ['b3JkZXIucGRm'] })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Attachment filename. Required when `content` is provided.\n',
              examples: ['myAttachment.png'],
            })
            .exactOptional(),
          url: z
            .url()
            .meta({
              description: 'Absolute URL of the attachment. Local file paths are not supported.\n',
              examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
      })
      .exactOptional(),
    batchId: z
      .string()
      .meta({
        description:
          'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
        examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
      })
      .exactOptional(),
    bcc: z
      .array(
        z.object({
          contactPixelTrackingConsent: z
            .boolean()
            .meta({
              description:
                'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              examples: [true],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({
              description: 'BCC recipient email address',
              examples: ['helen9766@example.com'],
            }),
          name: z
            .string()
            .meta({
              description: 'Display name of the BCC recipient. Maximum length is 70 characters.\n',
              examples: ['Helen'],
            })
            .exactOptional(),
          removeTrackingPixel: z
            .boolean()
            .meta({
              description:
                'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
      })
      .exactOptional(),
    cc: z
      .array(
        z.object({
          contactPixelTrackingConsent: z
            .boolean()
            .meta({
              description:
                'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              examples: [true],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({ description: 'CC recipient email address', examples: ['ann6533@example.com'] }),
          name: z
            .string()
            .meta({
              description: 'Display name of the CC recipient. Maximum length is 70 characters.\n',
              examples: ['Ann'],
            })
            .exactOptional(),
          removeTrackingPixel: z
            .boolean()
            .meta({
              description:
                'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
        examples: [
          {
            'X-Mailin-custom': 'some_custom_header',
            idempotencyKey: 'abc-123',
            'sender.ip': '1.2.3.4',
          },
        ],
      })
      .exactOptional(),
    htmlContent: z
      .string()
      .meta({
        description:
          'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
        examples: [
          '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
        ],
      })
      .exactOptional(),
    messageVersions: z
      .array(
        z.object({
          bcc: z
            .array(
              z.object({
                contactPixelTrackingConsent: z
                  .boolean()
                  .meta({
                    description:
                      'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    examples: [true],
                  })
                  .exactOptional(),
                email: z
                  .email()
                  .meta({
                    description: 'BCC recipient email address',
                    examples: ['helen9766@example.com'],
                  }),
                name: z
                  .string()
                  .meta({
                    description:
                      'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                    examples: ['Helen'],
                  })
                  .exactOptional(),
                removeTrackingPixel: z
                  .boolean()
                  .meta({
                    description:
                      'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    examples: [false],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            })
            .exactOptional(),
          cc: z
            .array(
              z.object({
                contactPixelTrackingConsent: z
                  .boolean()
                  .meta({
                    description:
                      'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    examples: [true],
                  })
                  .exactOptional(),
                email: z
                  .email()
                  .meta({
                    description: 'CC recipient email address',
                    examples: ['ann6533@example.com'],
                  }),
                name: z
                  .string()
                  .meta({
                    description:
                      'Display name of the CC recipient. Maximum length is 70 characters.\n',
                    examples: ['Ann'],
                  })
                  .exactOptional(),
                removeTrackingPixel: z
                  .boolean()
                  .meta({
                    description:
                      'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    examples: [false],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            })
            .exactOptional(),
          htmlContent: z
            .string()
            .meta({
              description:
                'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
              examples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            })
            .exactOptional(),
          params: z
            .record(z.string(), z.any())
            .meta({
              description:
                'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
              examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            })
            .exactOptional(),
          replyTo: z
            .object({
              email: z
                .email()
                .meta({
                  description: 'Email address in reply to',
                  examples: ['ann6533@example.com'],
                }),
              name: z
                .string()
                .meta({
                  description:
                    'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  examples: ['Ann'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            })
            .exactOptional(),
          subject: z
            .string()
            .meta({
              description: 'Email subject line for this message version\n',
              examples: ['Login Email confirmation'],
            })
            .exactOptional(),
          textContent: z
            .string()
            .meta({
              description:
                'Plain text body content of the email. Ignored when `templateId` is provided.\n',
              examples: [
                'Please confirm your email address by clicking on the link https://text.domain.com',
              ],
            })
            .exactOptional(),
          to: z
            .array(
              z.object({
                contactPixelTrackingConsent: z
                  .boolean()
                  .meta({
                    description:
                      'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    examples: [true],
                  })
                  .exactOptional(),
                email: z
                  .email()
                  .meta({
                    description: 'Email address of the recipient',
                    examples: ['jimmy98@example.com'],
                  }),
                name: z
                  .string()
                  .meta({
                    description:
                      'Display name of the recipient. Maximum length is 70 characters.\n',
                    examples: ['Jimmy'],
                  })
                  .exactOptional(),
                removeTrackingPixel: z
                  .boolean()
                  .meta({
                    description:
                      'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    examples: [false],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of recipient objects. Each object contains an email address and an optional display name.\n',
            }),
        }),
      )
      .meta({
        description:
          'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
        examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
      })
      .exactOptional(),
    replyTo: z
      .object({
        email: z
          .email()
          .meta({ description: 'Email address in reply to', examples: ['ann6533@example.com'] }),
        name: z
          .string()
          .meta({
            description:
              'Display name for the reply-to address. Maximum length is 70 characters.\n',
            examples: ['Ann'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
      })
      .exactOptional(),
    scheduledAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
        examples: ['2022-04-05T12:30:00+02:00'],
      })
      .exactOptional(),
    sender: z
      .object({
        email: z
          .email()
          .meta({
            description: 'Sender email address. Required when `id` is not provided.',
            examples: ['no-reply@myshop.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
            examples: [2],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
            examples: ['Mary from MyShop'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description: 'Email subject line. Required when `templateId` is not provided.\n',
        examples: ['Login Email confirmation'],
      })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ examples: ['tag1'] }))
      .meta({ description: 'Array of tags for categorizing and filtering emails' })
      .exactOptional(),
    templateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Template identifier', examples: [2] })
      .exactOptional(),
    textContent: z
      .string()
      .meta({
        description:
          'Plain text body content of the email. Ignored when `templateId` is provided.\n',
        examples: [
          'Please confirm your email address by clicking on the link https://text.domain.com',
        ],
      })
      .exactOptional(),
    to: z
      .array(
        z.object({
          contactPixelTrackingConsent: z
            .boolean()
            .meta({
              description:
                'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              examples: [true],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({
              description: 'Email address of the recipient',
              examples: ['jimmy98@example.com'],
            }),
          name: z
            .string()
            .meta({
              description: 'Display name of the recipient. Maximum length is 70 characters.\n',
              examples: ['Jimmy'],
            })
            .exactOptional(),
          removeTrackingPixel: z
            .boolean()
            .meta({
              description:
                'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
      })
      .exactOptional(),
  }),
  response: z.union([
    z.object({
      messageId: z
        .string()
        .meta({
          description: 'Message ID of the transactional email sent',
          examples: ['<201798300811.5787683@relay.domain.com>'],
        })
        .exactOptional(),
      messageIds: z
        .array(
          z
            .string()
            .meta({
              description: 'Message ID for each version of the transactional email sent',
              examples: [
                [
                  '<201798300811.5787683@relay.domain.com>',
                  '<201798300811.5787683@relay.domain.com>',
                ],
              ],
            }),
        )
        .exactOptional(),
    }),
    z.object({
      batchId: z
        .string()
        .meta({
          description: 'Batch identifier for the scheduled transactional email',
          examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
        })
        .exactOptional(),
      messageId: z
        .string()
        .meta({
          description: 'Message ID of the transactional email scheduled',
          examples: ['<201798300811.5787683@relay.domain.com>'],
        })
        .exactOptional(),
      messageIds: z
        .array(
          z
            .string()
            .meta({
              description: 'Message ID for each version of the transactional email scheduled',
            }),
        )
        .exactOptional(),
    }),
  ]),
})

export const deleteSmtpEmailIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
})

export const getSmtpEmailStatusIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
  query: z.object({
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    status: z.enum(['processed', 'inProgress', 'queued']).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: z.xor([
    z.object({
      batches: z
        .array(
          z.object({
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Datetime on which the batch was scheduled' }),
            scheduledAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Datetime for which the batch was scheduled' }),
            status: z
              .enum(['inProgress', 'queued', 'processed', 'error'])
              .meta({ description: 'Current status of the scheduled batch' }),
          }),
        )
        .exactOptional(),
      count: z.int().meta({ description: 'Total number of batches' }).exactOptional(),
    }),
    z.object({
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Datetime on which the email was scheduled' }),
      scheduledAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Datetime for which the email was scheduled' }),
      status: z
        .enum(['inProgress', 'queued', 'processed', 'error'])
        .meta({ description: 'Current status of the scheduled email' }),
    }),
  ]),
})

export const getSmtpEmailsHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    templateId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    messageId: z.string().exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)).default(500n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Total number of transactional emails available on your account according to the passed filter',
        examples: [5],
      })
      .exactOptional(),
    transactionalEmails: z
      .array(
        z.object({
          date: z
            .string()
            .meta({
              description: 'Date on which transactional email was sent',
              examples: ['2017-03-12T12:30:00Z'],
            }),
          email: z
            .email()
            .meta({
              description: 'Email address to which transactional email has been sent',
              examples: ['john.smith@example.com'],
            }),
          from: z
            .email()
            .meta({
              description: 'Email address of the sender from which the email was sent',
              examples: ['diana.doe@example.com'],
            })
            .exactOptional(),
          messageId: z
            .string()
            .meta({
              description: 'Message Id of the sent email',
              examples: ['<201798300811.5700093@relay.domain.com>'],
            }),
          subject: z
            .string()
            .meta({ description: 'Subject of the sent email', examples: ['Summer Camp'] }),
          tags: z
            .array(z.string().meta({ examples: ['tag1'] }))
            .meta({ description: 'Tags used for your email' })
            .exactOptional(),
          templateId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Id of the template', examples: [2] })
            .exactOptional(),
          uuid: z
            .string()
            .meta({
              description: 'Unique id of the email sent to a particular contact',
              examples: ['5a78c-209ok98262910-s99a341'],
            }),
        }),
      )
      .exactOptional(),
  }),
})

export const getSmtpEmailsUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  response: z.object({
    attachmentCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of the attachments that were sent in the email', examples: [2] })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'Actual content of the transactional email that has been sent',
        examples: [
          '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
        ],
      })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description: 'Date on which transactional email was sent',
        examples: ['2017-03-12T12:30:00Z'],
      }),
    email: z
      .email()
      .meta({
        description: 'Email address to which transactional email has been sent',
        examples: ['abc@example.com'],
      }),
    events: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description: 'Name of the event that occurred on the sent email',
              examples: ['delivered'],
            }),
          time: z
            .string()
            .meta({
              description: 'Time at which the event occurred',
              examples: ['2017-03-12T12:30:00Z'],
            }),
        }),
      )
      .meta({ description: 'Series of events which occurred on the transactional email' }),
    subject: z
      .string()
      .meta({ description: 'Subject of the sent email', examples: ['Summer Camp'] }),
    templateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Id of the template', examples: [2] })
      .exactOptional(),
  }),
})

export const deleteSmtpLogIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
  query: z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
})

export const getSmtpStatisticsAggregatedReportHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    days: z.coerce.bigint().pipe(z.int64().max(90n)).exactOptional(),
    tag: z.string().exactOptional(),
  }),
  response: z.object({
    blocked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of blocked contact emails for the timeframe', examples: [2] })
      .exactOptional(),
    clicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of clicks for the timeframe', examples: [12] })
      .exactOptional(),
    delivered: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of delivered emails for the timeframe', examples: [249] })
      .exactOptional(),
    hardBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
      .exactOptional(),
    invalid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of invalid emails for the timeframe', examples: [0] })
      .exactOptional(),
    opens: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of openings for the timeframe', examples: [47] })
      .exactOptional(),
    range: z
      .string()
      .meta({ description: 'Time frame of the report', examples: ['2016-09-08|2017-04-06'] })
      .exactOptional(),
    requests: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of requests for the timeframe', examples: [263] })
      .exactOptional(),
    softBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
      .exactOptional(),
    spamReports: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of complaint (spam report) for the timeframe', examples: [0] })
      .exactOptional(),
    uniqueClicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unique clicks for the timeframe', examples: [8] })
      .exactOptional(),
    uniqueOpens: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unique openings for the timeframe', examples: [37] })
      .exactOptional(),
    unsubscribed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unsubscribed emails for the timeframe', examples: [0] })
      .exactOptional(),
  }),
})

export const getSmtpStatisticsEventsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).default(2500n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    days: z.coerce.bigint().pipe(z.int64().max(90n)).exactOptional(),
    email: z.email().exactOptional(),
    event: z
      .enum([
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
      ])
      .exactOptional(),
    tags: z.string().exactOptional(),
    messageId: z.string().exactOptional(),
    templateId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    events: z
      .array(
        z.object({
          date: z
            .string()
            .meta({
              description: 'UTC date-time on which the event has been generated',
              examples: ['2017-03-12T12:30:00Z'],
            }),
          email: z
            .email()
            .meta({
              description: 'Email address which generates the event',
              examples: ['john.smith@example.com'],
            }),
          event: z
            .enum([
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
            ])
            .meta({ description: 'Event which occurred', examples: ['delivered'] }),
          from: z
            .email()
            .meta({
              description: 'Sender email from which the emails are sent',
              examples: ['john@example.com'],
            })
            .exactOptional(),
          ip: z
            .string()
            .meta({
              description:
                'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
              examples: ['165.87.3.15'],
            })
            .exactOptional(),
          link: z
            .string()
            .meta({
              description:
                'The link which is sent to the user (only available if the event is requests or opened or clicks)',
              examples: ['https://www.someexamplelink.com'],
            })
            .exactOptional(),
          messageId: z
            .string()
            .meta({
              description: 'Message ID which generated the event',
              examples: ['<201798300811.5787683@relay.domain.com>'],
            }),
          reason: z
            .string()
            .meta({
              description:
                'Reason of bounce (only available if the event is hardbounce or softbounce)',
              examples: ['Error connection timeout'],
            })
            .exactOptional(),
          subject: z
            .string()
            .meta({ description: 'Subject of the event', examples: ['Sib client test'] })
            .exactOptional(),
          tag: z
            .string()
            .meta({
              description: 'Tag of the email which generated the event',
              examples: ['OrderConfirmation'],
            })
            .exactOptional(),
          templateId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'ID of the template (only available if the email is template based)',
              examples: [4],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getSmtpStatisticsReportsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(30n)).default(10n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    days: z.coerce.bigint().pipe(z.int64().max(30n)).exactOptional(),
    tag: z.string().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    reports: z
      .array(
        z.object({
          blocked: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of blocked emails for the date', examples: [0] }),
          clicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of clicks for the date', examples: [6] }),
          date: z.iso
            .date()
            .meta({ description: 'Date of the statistics', examples: ['2017-04-06'] }),
          delivered: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of delivered emails for the date', examples: [63] }),
          hardBounces: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of hardbounces for the date', examples: [1] }),
          invalid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of invalid emails for the date', examples: [0] }),
          opens: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of openings for the date', examples: [58] }),
          requests: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of requests for the date', examples: [65] }),
          softBounces: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of softbounces for the date', examples: [1] }),
          spamReports: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Number of complaints (spam reports) for the date',
              examples: [0],
            }),
          uniqueClicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of unique clicks for the date', examples: [5] }),
          uniqueOpens: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of unique openings for the date', examples: [52] }),
          unsubscribed: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of unsubscribed emails for the date', examples: [0] }),
        }),
      )
      .exactOptional(),
  }),
})

export const postSmtpTemplatePreviewHandler = defineHandler({
  json: z.union([z.any(), z.any()]),
  response: z.object({
    fromEmail: z
      .string()
      .meta({ description: 'Sender email address', examples: ['nikon.doe@example.com'] })
      .exactOptional(),
    fromName: z
      .string()
      .meta({ description: 'Sender Name', examples: ['Nikon doe'] })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description: 'Html content of the template',
        examples: [
          '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
        ],
      })
      .exactOptional(),
    previewText: z
      .string()
      .meta({ description: 'Preview text of the template', examples: ['Preview text'] })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'subject of the template', examples: ['Template preview subject'] })
      .exactOptional(),
    usedFeedNames: z
      .array(z.string().meta({ description: 'feeds alias used in the template' }))
      .meta({ examples: [['feed_1', 'feed_2']] })
      .exactOptional(),
  }),
})

export const getSmtpTemplatesHandler = defineHandler({
  query: z.object({
    templateStatus: z.stringbool().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(1000n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    editorType: z.literal('richTextEditor').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of transactional email templates', examples: [1] })
      .exactOptional(),
    templates: z.array(GetSmtpTemplateOverviewSchema).exactOptional(),
  }),
})

export const postSmtpTemplatesHandler = defineHandler({
  json: z.object({
    attachmentUrl: z
      .url()
      .meta({
        description:
          "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
        examples: ['https://attachment.domain.com'],
      })
      .exactOptional(),
    htmlContent: z
      .string()
      .meta({
        description:
          'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
        examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
      })
      .exactOptional(),
    htmlUrl: z
      .url()
      .meta({
        description:
          'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
        examples: ['https://html.domain.com'],
      })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          'Status of template. isActive = true means template is active and isActive = false means template is inactive',
        examples: [true],
      })
      .exactOptional(),
    replyTo: z
      .email()
      .meta({
        description: 'Email on which campaign recipients will be able to reply to',
        examples: ['support@myshop.com'],
      })
      .exactOptional(),
    sender: z
      .object({
        email: z
          .email()
          .meta({ description: 'Email of the sender', examples: ['contact@myshop.com'] })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
            examples: [3],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the sender. **If not passed, will be set to default**\n',
            examples: ['Mary from MyShop'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      }),
    subject: z
      .string()
      .meta({ description: 'Subject of the template', examples: ['Thanks for your purchase !'] }),
    tag: z
      .string()
      .meta({ description: 'Tag of the template', examples: ['OrderConfirmation'] })
      .exactOptional(),
    templateName: z
      .string()
      .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] }),
    toField: z
      .string()
      .meta({
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        examples: ['{FNAME} {LNAME}'],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the object created', examples: [5] }),
  }),
})

export const getSmtpTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
  response: GetSmtpTemplateOverviewSchema,
})

export const putSmtpTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ templateId: z.union([z.coerce.bigint().pipe(z.int64()), z.string()]) }),
  json: z.object({
    attachmentUrl: z
      .url()
      .meta({
        description:
          'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
        examples: ['https://attachment.domain.com'],
      })
      .exactOptional(),
    htmlContent: z
      .string()
      .meta({
        description:
          '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
        examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
      })
      .exactOptional(),
    htmlUrl: z
      .url()
      .meta({
        description: '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
        examples: ['https://html.domain.com'],
      })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
        examples: [true],
      })
      .exactOptional(),
    replyTo: z
      .email()
      .meta({
        description: 'Email on which campaign recipients will be able to reply to',
        examples: ['support@myshop.com'],
      })
      .exactOptional(),
    sender: z
      .object({
        email: z
          .email()
          .meta({ description: 'Email of the sender', examples: ['contact@myshop.com'] })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
            examples: [3],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the sender', examples: ['Mary from MyShop'] })
          .exactOptional(),
      })
      .meta({
        description:
          'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'Subject of the email', examples: ['Thanks for your purchase !'] })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'Tag of the template', examples: ['OrderConfirmation'] })
      .exactOptional(),
    templateName: z
      .string()
      .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] })
      .exactOptional(),
    toField: z
      .string()
      .meta({
        description:
          'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
        examples: ['{FNAME} {LNAME}'],
      })
      .exactOptional(),
  }),
})

export const deleteSmtpTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ templateId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postSmtpTemplatesTemplateIdSendTestHandler = defineHandler({
  param: z.object({ templateId: z.coerce.bigint().pipe(z.int64()) }),
  json: SendTestEmailSchema,
})

export const postTransactionalSMSSendHandler = defineHandler({
  json: SendTransacSmsSchema,
  response: z.object({
    messageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1511882900176220] }),
  }),
})

export const postTransactionalSMSSmsHandler = defineHandler({
  json: SendTransacSmsSchema,
  response: z.object({
    messageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1511882900176220] }),
    reference: z.string().meta({ examples: ['ab1cde2fgh3i4jklmno'] }),
    remainingCredits: z
      .float32()
      .meta({ description: 'Remaining SMS credits of the user', examples: [82.85] })
      .exactOptional(),
    smsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Count of SMS's to send multiple text messages", examples: [2] })
      .exactOptional(),
    usedCredits: z
      .float32()
      .meta({ description: 'SMS credits used per text message', examples: [0.7] })
      .exactOptional(),
  }),
})

export const getTransactionalSMSStatisticsAggregatedReportHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    tag: z.string().exactOptional(),
  }),
  response: z.object({
    accepted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of accepted SMS for the timeframe', examples: [252] })
      .exactOptional(),
    blocked: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of blocked contact for the timeframe', examples: [2] })
      .exactOptional(),
    delivered: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of delivered SMS for the timeframe', examples: [249] })
      .exactOptional(),
    hardBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
      .exactOptional(),
    range: z
      .string()
      .meta({ description: 'Time frame of the report', examples: ['2016-09-08|2017-04-06'] })
      .exactOptional(),
    rejected: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of rejected SMS for the timeframe', examples: [8] })
      .exactOptional(),
    replied: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of answered SMS for the timeframe', examples: [12] })
      .exactOptional(),
    requests: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of requests for the timeframe', examples: [263] })
      .exactOptional(),
    skipped: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of skipped SMS for the timeframe', examples: [1] })
      .exactOptional(),
    softBounces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
      .exactOptional(),
    unsubscribed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of unsubscription for the timeframe', examples: [6] })
      .exactOptional(),
  }),
})

export const getTransactionalSMSStatisticsEventsHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    phoneNumber: z.string().exactOptional(),
    event: z
      .enum([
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
      ])
      .exactOptional(),
    tags: z.string().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    events: z
      .array(
        z.object({
          date: z
            .string()
            .meta({
              description: 'UTC date-time on which the event has been generated',
              examples: ['2017-03-12T12:30:00Z'],
            })
            .exactOptional(),
          event: z
            .enum([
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
            ])
            .meta({ description: 'Event which occurred', examples: ['accepted'] })
            .exactOptional(),
          messageId: z
            .string()
            .meta({
              description: 'Message ID which generated the event',
              examples: ['1472640582425378'],
            })
            .exactOptional(),
          phoneNumber: z
            .string()
            .meta({
              description: 'Phone number which has generated the event',
              examples: [189001094],
            })
            .exactOptional(),
          reason: z
            .string()
            .meta({
              description:
                'Reason of bounce (only available if the event is hardbounce or softbounce)',
              examples: [
                'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
              ],
            })
            .exactOptional(),
          reply: z.string().exactOptional(),
          tag: z
            .string()
            .meta({
              description: 'Tag of the SMS which generated the event',
              examples: ['CabWaiting'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getTransactionalSMSStatisticsReportsHandler = defineHandler({
  query: z.object({
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    tag: z.string().exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    reports: z
      .array(
        z.object({
          accepted: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of accepted SMS for the date', examples: [85] })
            .exactOptional(),
          blocked: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of blocked contact for the date', examples: [0] })
            .exactOptional(),
          date: z.iso
            .date()
            .meta({
              description: 'Date for which statistics are retrieved',
              examples: ['2017-03-17'],
            })
            .exactOptional(),
          delivered: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of delivered SMS for the date', examples: [85] })
            .exactOptional(),
          hardBounces: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of hardbounces for the date', examples: [1] })
            .exactOptional(),
          rejected: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of rejected SMS for the date', examples: [1] })
            .exactOptional(),
          replied: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of answered SMS for the date', examples: [2] })
            .exactOptional(),
          requests: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of requests for the date', examples: [87] })
            .exactOptional(),
          skipped: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of skipped SMS for the date', examples: [1] })
            .exactOptional(),
          softBounces: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of softbounces for the date', examples: [1] })
            .exactOptional(),
          unsubscribed: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of unsubscription for the date', examples: [1] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getTransactionalSMSTemplatesHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of transactional sms templates', examples: [1] })
      .exactOptional(),
    templates: z
      .array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the template', examples: [4] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the template', examples: ['Order Confirmation - EN'] })
            .exactOptional(),
          short_url_enabled: z
            .boolean()
            .meta({ description: 'URL shortening is enabled', examples: [false] })
            .exactOptional(),
          message: z
            .string()
            .meta({
              description: 'message content for the sms',
              examples: ['Thanks for your order !'],
            })
            .exactOptional(),
          compliance: z
            .object({
              compliance_toggle: z
                .boolean()
                .meta({ description: 'US compliance is enabled.', examples: [true] })
                .exactOptional(),
              organisation_prefix: z
                .string()
                .meta({
                  description:
                    'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                  examples: ['BREVO'],
                })
                .exactOptional(),
              stop_keyword: z
                .string()
                .meta({
                  description:
                    'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                  examples: ['STOP'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Manage US compliance' })
            .exactOptional(),
          encryption: z
            .boolean()
            .meta({ description: 'Enable Unicode encryption.' })
            .exactOptional(),
          unicode_sms: z
            .boolean()
            .meta({ description: 'Support unicode characters in the sms.', examples: [true] })
            .exactOptional(),
          media_file: z
            .string()
            .meta({ description: 'file name of the media.', examples: ['brv-logo.png'] })
            .exactOptional(),
          media_file_size: z
            .string()
            .meta({ description: 'file size in bytes.', examples: [39752] })
            .exactOptional(),
          media_url: z
            .string()
            .meta({
              description: 'URL of the image.',
              examples: [
                'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
              ],
            })
            .exactOptional(),
          createdAt: z
            .string()
            .meta({
              description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2025-05-01T12:30:00Z'],
            })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({
              description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2025-05-01T12:30:00Z'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})
