import { t } from 'elysia'

export const ErrorModelSchema = t.Object({
  code: t.Optional(
    t.String({
      example: 'method_not_allowed',
      description: 'Error code displayed in case of a failure',
    }),
  ),
  message: t.String({
    example: 'POST Method is not allowed on this path',
    description: 'Readable message associated to the failure',
  }),
})

export const GetSsoTokenSchema = t.Object({
  token: t.String({
    example: 'ede520dxxxxxxxxxxxx76d631fba2',
    description: 'Session token, it will remain valid for 15 days.',
  }),
})

export const CustomRoleRequestSchema = t.Object({
  name: t.String({
    maxLength: 256,
    example: 'Campaign manager',
    description: 'Name of the role. Must be unique in the organization.',
  }),
  all_features_access: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Grant every feature available to the organization. When `true`, `privileges` is ignored.',
    }),
  ),
  privileges: t.Optional(
    t.Array(
      t.Object({
        feature: t.String({ example: 'email_campaigns' }),
        permissions: t.Array(t.String({ example: 'create_edit_delete' })),
      }),
      {
        description:
          'Feature permissions of the role. Required when `all_features_access` is `false`. Features and permissions are the same as for inviting a user.',
      },
    ),
  ),
})

export const InviteuserSchema = t.Object({
  all_features_access: t.Union([t.Literal(true), t.Literal(false)], {
    example: true,
    description: 'All access to the features',
  }),
  email: t.String({
    format: 'email',
    example: 'inviteuser@example.com',
    description: 'Email address for the organization',
  }),
  privileges: t.Array(
    t.Object(
      {
        feature: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { example: 'email_campaigns', description: 'Feature name', default: undefined },
          ),
        ),
        permissions: t.Optional(
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { example: "'create_edit_delete', 'send_schedule_suspend'", default: undefined },
            ),
            { description: 'Permissions for a given feature' },
          ),
        ),
      },
      {
        example: [
          {
            feature: 'email_campaigns',
            permissions: ['create_edit_delete', 'send_schedule_suspend'],
          },
          {
            feature: 'sms_campaigns',
            permissions: ['create_edit_delete', 'send_schedule_suspend'],
          },
        ],
        description: 'Privileges given to the user',
      },
    ),
  ),
})

export const GetWebhookSchema = t.Object({
  auth: t.Optional(
    t.Object(
      {},
      {
        example: { token: 'test-auth-token1234', type: 'bearer' },
        description: 'Authentication header to be send with the webhook requests',
      },
    ),
  ),
  batched: t.Optional(
    t.Boolean({
      example: true,
      description: 'Batching configuration of the webhook, we send batched webhooks if its\ntrue',
    }),
  ),
  createdAt: t.String({
    example: '2016-12-01T12:50:00Z',
    description: 'Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  description: t.String({
    example: 'Webhook triggered on campaign openings',
    description: 'Description of the webhook',
  }),
  events: t.Array(
    t.String({
      example: 'opens,clicks',
      description: 'Events which will trigger the webhook when they occure',
    }),
  ),
  headers: t.Optional(
    t.Array(
      t.Object(
        {},
        {
          example: { key: 'cf-secret', value: 'test-header-value' },
          description: 'Headers send with the requests to the webhook',
        },
      ),
    ),
  ),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 654,
    description: 'ID of the webhook',
  }),
  modifiedAt: t.String({
    example: '2017-05-12T13:15:00Z',
    description: 'Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  type: t.UnionEnum(['marketing', 'transactional', 'inbound'], {
    example: 'marketing',
    description: 'Type of webhook (marketing, transactional, or inbound)',
    default: undefined,
  }),
  domain: t.Optional(
    t.String({
      example: 'example.com',
      description: 'Inbound domain of the webhook, only returned for inbound type webhooks',
    }),
  ),
  url: t.String({
    format: 'url',
    example: 'http://requestb.in/173lyyx1',
    description: 'URL of the webhook',
  }),
})

export const ConsentGroupItemSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 42,
      description: 'ID of the consent group',
    }),
    status: t.UnionEnum(['subscribed', 'unsubscribed'], {
      example: 'subscribed',
      description: "The contact's subscription status within this consent group",
      default: undefined,
    }),
  },
  { description: "A contact's membership status in a single consent group." },
)

export const GetContactDetailsSchema = t.Object({
  attributes: t.Object(
    {},
    {
      example: { email: 'joe@example.com', name: 'Joe' },
      description: 'Set of attributes of the contact',
    },
  ),
  createdAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  email: t.Optional(
    t.String({
      format: 'email',
      example: 'john.smith@example.com',
      description: 'Email address of the contact for which you requested the details',
    }),
  ),
  emailBlacklisted: t.Boolean({
    example: false,
    description: 'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 32,
    description: 'ID of the contact for which you requested the details',
  }),
  listIds: t.Array(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'List(s) in which the contact is included',
    }),
  ),
  listUnsubscribed: t.Optional(
    t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'List(s) in which the contact is included (only available if unsubscription per list is activated for the account)',
      }),
    ),
  ),
  modifiedAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  smsBlacklisted: t.Boolean({
    example: true,
    description: 'Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted)',
  }),
  whatsappBlacklisted: t.Boolean({
    example: false,
    description:
      'Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted)',
  }),
  consentGroups: t.Optional(
    t.Array(ConsentGroupItemSchema, {
      description:
        'Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account.',
    }),
  ),
})

export const GetContactsSchema = t.Object({
  contacts: t.Array(GetContactDetailsSchema),
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 17655,
    description: 'Number of contacts',
  }),
})

export const ContactErrorModelSchema = t.Object({
  code: t.UnionEnum(
    [
      'invalid_parameter',
      'missing_parameter',
      'document_not_found',
      'account_in_process',
      'duplicate_parameter',
      'method_not_allowed',
      'out_of_range',
    ],
    {
      example: 'duplicate_parameter',
      description: 'Error code displayed in case of a failure',
      default: undefined,
    },
  ),
  message: t.String({
    example: 'email is already associated with another Contact',
    description: 'Readable message associated to the failure',
  }),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { duplicate_identifiers: ['email'] },
        description: 'Additional information about the error',
      },
    ),
  ),
})

export const GetFolderSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2,
    description: 'ID of the folder',
  }),
  name: t.String({ example: 'Magento Customers', description: 'Name of the folder' }),
  totalBlacklisted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 32,
    description: 'Number of blacklisted contacts in the folder',
  }),
  totalSubscribers: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 19777,
    description: 'Number of contacts in the folder',
  }),
  uniqueSubscribers: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 16222,
    description: 'Number of unique contacts in the folder',
  }),
})

export const CreateUpdateFolderSchema = t.Object({
  name: t.Optional(t.String({ example: 'Wordpress Contacts', description: 'Name of the folder' })),
})

export const GetListSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 23,
    description: 'ID of the list',
  }),
  name: t.String({ example: 'Magento Customers - EN', description: 'Name of the list' }),
  totalBlacklisted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 13,
    description: 'Number of blacklisted contacts in the list',
  }),
  totalSubscribers: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1776,
    description: 'Number of contacts in the list',
  }),
  uniqueSubscribers: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1789,
    description: 'Number of unique contacts in the list',
  }),
})

export const GetCampaignStatsSchema = t.Object({
  appleMppOpens: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 10,
    description: 'Numbers of times your email has been opened automatically through Apple MPP.',
  }),
  clickers: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2665,
    description: 'Number of total clicks for the campaign',
  }),
  complaints: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Number of complaints (Spam reports) for the campaign',
  }),
  deferred: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 30,
      description: 'Number of deferred emails for the campaign',
    }),
  ),
  delivered: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 19765,
    description: 'Number of delivered emails for the campaign',
  }),
  estimatedViews: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 560,
      description:
        'Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails',
    }),
  ),
  hardBounces: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 87,
    description: 'Number of hard bounces for the campaign',
  }),
  listId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 2,
      description:
        'List Id of email campaign (only in case of get email campaign(s)(not for global stats))',
    }),
  ),
  opensRate: t.Number({
    format: 'float',
    example: 29.54,
    description:
      'Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens.',
  }),
  returnBounce: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'Total number of non-delivered campaigns for a particular campaign id.',
    }),
  ),
  sent: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 19887,
    description: 'Number of sent emails for the campaign',
  }),
  softBounces: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 100,
    description: 'Number of softbounce for the campaign',
  }),
  trackableViews: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 5661,
    description:
      'Recipients without any privacy protection option enabled in their email email client',
  }),
  trackableViewsRate: t.Optional(
    t.Number({
      format: 'float',
      example: 23.45,
      description:
        'Rate of recipients without any privacy protection option enabled in their email client',
    }),
  ),
  uniqueClicks: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2300,
    description: 'Number of unique clicks for the campaign',
  }),
  uniqueViews: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 7779,
    description: 'Number of unique openings for the campaign',
  }),
  unsubscriptions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2,
    description: 'Number of unsubscription for the campaign',
  }),
  viewed: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 8999,
    description: 'Number of openings for the campaign',
  }),
})

export const PostContactInfoSchema = t.Object({
  contacts: t.Object({
    failure: t.Optional(
      t.Union([
        t.Array(
          t.String({
            format: 'email',
            example: 'jeff32@example.com, jim56@example.com',
            description:
              "Email addresses which can not be imported/removed, could be already in/out list and/or doesn't exist",
          }),
        ),
        t.Array(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: '5, 6',
            description:
              "IDs which can not be imported/removed, could be already in/out list and/or doesn't exist",
          }),
        ),
      ]),
    ),
    processId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 78,
        description:
          'Id of the process created to remove contacts from list when user opts for "all" option.',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.Array(
          t.String({
            format: 'email',
            description: 'Email addresses which are successfully imported/removed',
          }),
          { example: 'jeff32@example.com, jim56@example.com' },
        ),
        t.Array(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'IDs which are successfully imported/removed',
          }),
          { example: '1, 2' },
        ),
      ]),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 27,
        description:
          'Displays the count of total number of contacts removed from list when user opts for "all" option.',
      }),
    ),
  }),
})

export const ConsentGroupSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'Unique identifier for the consent group',
    }),
    name: t.String({ example: 'Newsletter EU', description: 'Display name of the consent group' }),
    description: t.Optional(
      t.String({
        example: 'Consent group for EU newsletter subscribers',
        description: 'Optional description of the consent group',
      }),
    ),
    signupMode: t.UnionEnum(['manual', 'automatic'], {
      example: 'manual',
      description:
        'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
      default: undefined,
    }),
    contactsCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1234,
      description: 'Number of contacts currently in this consent group',
    }),
    isDefault: t.Boolean({
      example: false,
      description: 'Whether this is a system-created default consent group',
    }),
    createdAt: t.Date({
      example: '2024-01-15T10:00:00Z',
      description: 'UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    }),
    updatedAt: t.Date({
      example: '2024-06-01T08:30:00Z',
      description:
        'UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    }),
  },
  { description: 'A consent group representing a category of contact opt-in/opt-out preferences.' },
)

export const ConsentGroupsListResponseSchema = t.Object(
  {
    consentGroups: t.Array(ConsentGroupSchema, {
      description: 'List of consent groups matching the filter',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'Total number of consent groups matching the filter',
    }),
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 10,
      description: 'Maximum number of results returned',
    }),
    offset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description: 'Number of results skipped',
    }),
  },
  { description: 'Paginated list of consent groups.' },
)

export const CreateConsentGroupRequestSchema = t.Object(
  {
    name: t.String({
      example: 'Newsletter EU',
      description: 'Unique name for the consent group (max 255 characters)',
    }),
    description: t.Optional(
      t.String({
        example: 'Consent group for EU newsletter subscribers',
        description: 'Optional description (max 500 characters)',
      }),
    ),
    signupMode: t.UnionEnum(['manual', 'automatic'], {
      example: 'manual',
      description:
        'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
      default: undefined,
    }),
    listIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time.',
      }),
    ),
  },
  { description: 'Request body for creating a consent group.' },
)

export const UpdateConsentGroupRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'New name for the consent group (max 255 characters)' }),
    ),
    description: t.Optional(t.String({ description: 'New description (max 500 characters)' })),
    signupMode: t.Optional(
      t.UnionEnum(['manual', 'automatic'], { description: 'New signup mode', default: undefined }),
    ),
  },
  {
    minProperties: 1,
    description: 'Request body for updating a consent group. At least one field must be provided.',
  },
)

export const ConversationsMessageSchema = t.Object(
  {
    agentId: t.Optional(
      t.String({
        example: 'd9nKoegKSjmCtyK78',
        description:
          'ID of the agent on whose behalf the message was sent (only in messages sent by an agent).',
      }),
    ),
    agentName: t.Optional(
      t.String({
        example: 'Liz',
        description:
          'Agent’s name as displayed to the visitor. Only in the messages sent by an agent.',
      }),
    ),
    agentUserpic: t.Optional(
      t.String({
        example: 'https://www.brevo.com/',
        description: 'Only set if the agent has uploaded a profile picture.',
      }),
    ),
    attachments: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'The name of the file.' })),
          link: t.Optional(t.String({ description: 'The URL of the file.' })),
          mimeType: t.Optional(t.String({ description: 'The MIME type of the file.' })),
          isImage: t.Optional(t.Boolean({ description: '`true` for images.' })),
          isSticker: t.Optional(t.Boolean({ description: '`true` for sticker files.' })),
          isInline: t.Optional(t.Boolean({ description: '`true` for inline files.' })),
          inlineId: t.Optional(t.String({ description: 'The ID of the inline file.' })),
          size: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The size of the file in bytes.',
            }),
          ),
          imageInfo: t.Optional(
            t.Object(
              {
                width: t.Optional(
                  t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'Width of the image in pixels.',
                  }),
                ),
                height: t.Optional(
                  t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'Height of the image in pixels.',
                  }),
                ),
                previewLink: t.Optional(t.String({ description: 'URL of the image preview.' })),
              },
              { description: 'Image information (only present for image files).' },
            ),
          ),
          isAllowedFileType: t.Optional(
            t.Boolean({ description: 'Whether the file extension is allowed for download.' }),
          ),
        }),
        { description: 'An array of file attachments.' },
      ),
    ),
    bcc: t.Optional(
      t.Array(t.Object({ email: t.Optional(t.String()), name: t.Optional(t.String()) }), {
        description:
          'An array containing details of the blind carbon copy (BCC) recipients (applicable only to messages in email threads).',
      }),
    ),
    cc: t.Optional(
      t.Array(t.Object({ email: t.Optional(t.String()), name: t.Optional(t.String()) }), {
        description:
          'An array containing details of the carbon copy (CC) recipients (applicable only to messages in email threads).',
      }),
    ),
    createdAt: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1470222622433,
        description: 'Timestamp in milliseconds.',
      }),
    ),
    file: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'conversations.png', description: 'Name of the file.' }),
        ),
        link: t.Optional(
          t.String({
            example: 'https://ucarecdn.com/cee5c10c-8302-45c1-b1fb-43860ca941a9/',
            description: 'URL of the file.',
          }),
        ),
        mimeType: t.Optional(t.String({ description: 'MIME type of the file.' })),
        isImage: t.Optional(
          t.Boolean({ example: true, description: 'Whether the file is an image.' }),
        ),
        isSticker: t.Optional(t.Boolean({ description: 'Whether the file is a sticker.' })),
        isInline: t.Optional(t.Boolean({ description: 'Whether the file is inline.' })),
        inlineId: t.Optional(t.String({ description: 'The ID of the inline file.' })),
        size: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 15538,
            description: 'Size in bytes.',
          }),
        ),
        imageInfo: t.Optional(
          t.Object(
            {
              width: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: 1129,
                  description: 'Width of the image in pixels.',
                }),
              ),
              height: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: 525,
                  description: 'Height of the image in pixels.',
                }),
              ),
              previewLink: t.Optional(
                t.String({
                  example:
                    'https://ucarecdn.com/03cd56cd-1de9-4f65-996d-08afdf27fa1b/-/preview/800x800/-/quality/better/',
                  description: 'URL of the image preview.',
                }),
              ),
            },
            { description: 'Image info, present when the file is an image.' },
          ),
        ),
        isAllowedFileType: t.Optional(
          t.Boolean({ description: 'Whether the file extension is allowed for download.' }),
        ),
      }),
    ),
    forwardedToSourceStatus: t.Optional(
      t.Object(
        { error: t.Optional(t.String()), isSuccess: t.Optional(t.Boolean()) },
        { description: 'Status of the message forwarding to the source.' },
      ),
    ),
    from: t.Optional(
      t.Object(
        { email: t.Optional(t.String()), name: t.Optional(t.String()) },
        {
          description:
            'An object containing details about the email sender (applicable only to messages in email threads).',
        },
      ),
    ),
    html: t.Optional(
      t.String({
        example: 'Good morning!<br>How can I help you?',
        description: 'The HTML content of the message.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'eYBEm3gq3zc5ayE2g',
        description: 'Message ID. It can be used for further manipulations with the message.',
      }),
    ),
    integrations: t.Optional(t.Object({}, { description: 'Integration details.' })),
    isBot: t.Optional(
      t.Boolean({ description: '`true` for automated messages generated by an AI bot.' }),
    ),
    isMissed: t.Optional(
      t.Boolean({ example: false, description: '`true` for missed and offline messages.' }),
    ),
    isMissedByVisitor: t.Optional(
      t.Boolean({
        example: false,
        description: '`true` for unread agent’s messages in finished chats.',
      }),
    ),
    isPushed: t.Optional(t.Boolean({ example: true, description: '`true` for pushed messages' })),
    isTrigger: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` for automatic messages from “Targeted chats & triggers” and API (https://developers.brevo.com/docs/javascript-api-reference#sendautomessage)',
      }),
    ),
    rawUnsafeHtml: t.Optional(
      t.String({
        example: 'Good morning!<br>How can I help you?',
        description: 'Unescaped HTML content of the message (may include unsafe HTML).',
      }),
    ),
    receivedFrom: t.Optional(
      t.String({
        example: 'SuperAwesomeHelpdesk',
        description:
          'In two-way integrations, messages sent via REST API can be marked with receivedFrom property and then filtered out when received in a webhook to avoid infinite loop.',
      }),
    ),
    replyTo: t.Optional(
      t.Object(
        { email: t.Optional(t.String()), name: t.Optional(t.String()) },
        {
          description:
            'An object containing details of the reply-to email address (applicable only to messages in email threads).',
        },
      ),
    ),
    sourceMessageId: t.Optional(
      t.String({ description: 'The ID of the message assigned by the integration source.' }),
    ),
    subject: t.Optional(
      t.String({
        example: 'Invitation to a meeting',
        description:
          'The subject line of the email message (only for messages sent to email threads).',
      }),
    ),
    text: t.Optional(
      t.String({
        example: 'Good morning! How can I help you?',
        description: 'Message text or name of the attached file',
      }),
    ),
    to: t.Optional(
      t.Array(t.Object({ email: t.Optional(t.String()), name: t.Optional(t.String()) }), {
        description:
          'An array containing details of the recipients (applicable only to messages in email threads).',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['agent', 'visitor'], {
        example: 'agent',
        description: '`"agent"` for agents’ messages, `"visitor"` for visitors’ messages.',
        default: undefined,
      }),
    ),
    isSentViaJsApi: t.Optional(
      t.Boolean({ description: '‘`true` if the message was sent via JavaScript API.’' }),
    ),
    messageType: t.Optional(
      t.String({
        description: 'The type of message content (e.g. for integration-specific message types).',
      }),
    ),
    isForward: t.Optional(
      t.Boolean({ description: '‘`true` if the message is a forwarded message.’' }),
    ),
    source: t.Optional(t.Object({}, { description: 'Source information for the message.' })),
    visitorId: t.Optional(
      t.String({ example: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg', description: 'visitor’s ID' }),
    ),
  },
  { description: 'a Conversations message' },
)

export const GetCategoryDetailsSchema = t.Object({
  createdAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Creation UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  id: t.String({ example: 'C11', description: 'Category ID for which you requested the details' }),
  isDeleted: t.Boolean({ example: true, description: "category deleted from the shop's database" }),
  modifiedAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Last modification UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  name: t.String({
    example: 'Electronics',
    description: 'Name of the category for which you requested the details',
  }),
  url: t.Optional(
    t.String({
      example: 'http://mydomain.com/category/clothing',
      description: 'URL to the category',
    }),
  ),
})

export const GetCouponCollectionSchema = t.Object({
  createdAt: t.Date({
    example: '2023-01-06T05:03:47.053000000Z',
    description: 'Datetime on which the collection was created.',
  }),
  defaultCoupon: t.String({
    example: '10 OFF',
    description: 'The default coupon of the collection.',
  }),
  expirationDate: t.Optional(
    t.Date({
      example: '2024-01-01T00:00:00Z',
      description: 'Expiration date for the coupon collection in RFC3339 format.',
    }),
  ),
  id: t.String({
    pattern:
      '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$',
    example: '23befbae-1505-47a8-bd27-e30ef739f32c',
    description: 'The id of the collection.',
  }),
  name: t.String({ example: 'SummerPromotions', description: 'The name of the collection.' }),
  remainingCoupons: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 5000,
    description: 'Number of coupons that have not been sent yet.',
  }),
  remainingCouponsAlert: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'If present, an email notification is going to be sent when the total number of available coupons falls below the defined threshold.',
    }),
  ),
  remainingDaysAlert: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'If present, an email notification is going to be sent the defined amount of days before to the expiration date.',
    }),
  ),
  totalCoupons: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 10000,
    description: 'Total number of coupons in the collection.',
  }),
})

export const ConversionSourceMetricsSchema = t.Object({
  averageBasket: t.Number({ format: 'float' }),
  conversionSource: t.UnionEnum(
    ['email_campaign', 'sms_campaign', 'automation_workflow_email', 'automation_workflow_sms'],
    { default: undefined },
  ),
  id: t.Number({ format: 'integer' }),
  ordersCount: t.Number({ format: 'integer' }),
  revenue: t.Number({ format: 'float' }),
})

export const OrderSchema = t.Object({
  amount: t.Number({
    example: 308.42,
    description:
      'Total amount of the order, including all shipping expenses, tax and the price of items.',
  }),
  billing: t.Optional(
    t.Object(
      {
        address: t.Optional(
          t.String({
            example: '15 Somewhere Road, Brynmenyn',
            description: 'Full billing address.',
          }),
        ),
        city: t.Optional(t.String({ example: 'Basel', description: 'Exact city of the address.' })),
        country: t.Optional(t.String({ example: 'Canada', description: 'Billing country name.' })),
        countryCode: t.Optional(
          t.String({ example: 'CA', description: 'Billing country 2-letter ISO code.' }),
        ),
        paymentMethod: t.Optional(
          t.String({
            example: 'PayPal',
            description: 'How the visitor will pay for the item(s), e.g. paypal, check, etc.',
          }),
        ),
        phone: t.Optional(
          t.String({ example: '01559 032133', description: 'Billing phone number.' }),
        ),
        postCode: t.Optional(
          t.String({ example: '4052', description: 'Postcode for delivery and billing.' }),
        ),
        region: t.Optional(
          t.String({
            example: 'Northwestern Switzerland',
            description: 'Exact region (state/province) for delivery and billing.',
          }),
        ),
      },
      { description: 'Billing details of an order.' },
    ),
  ),
  coupons: t.Optional(
    t.Array(t.String(), {
      example: ['EASTER15OFF'],
      description: 'Coupons applied to the order. Stored case insensitive.',
    }),
  ),
  createdAt: t.String({
    example: '2021-07-29T20:59:23.383Z',
    description:
      'Event occurrence UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when order is actually created.',
  }),
  id: t.String({ example: '14', description: 'Unique ID of the order.' }),
  identifiers: t.Optional(
    t.Object(
      {
        email_id: t.Optional(
          t.String({
            example: 'example@brevo.com',
            description: 'Email of the contact associated with the order',
          }),
        ),
        ext_id: t.Optional(
          t.String({ example: 'ext_id_1', description: 'ext_id associated with the order' }),
        ),
        loyalty_subscription_id: t.Optional(
          t.String({
            example: 'loyalty_id_1',
            description: 'loyalty_subscription_id associated with the order',
          }),
        ),
        phone_id: t.Optional(
          t.String({
            example: '01559 032133',
            description: 'Phone number of the contact associated with the order',
          }),
        ),
      },
      { description: 'Identifies the contact associated with the order.' },
    ),
  ),
  metaInfo: t.Optional(
    t.Record(
      t.String(),
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Boolean()]),
      {
        example: {
          customer_loyalty_tier: 'Gold',
          gift_message: 'Happy Birthday!',
          order_source: 'Website',
        },
        description:
          'Meta data of order to store additional detail such as custom message, customer type, source.',
      },
    ),
  ),
  products: t.Array(
    t.Object(
      {
        price: t.Number({ example: 99.99, description: 'The price of a unit of product' }),
        productId: t.String({ example: 'P1', description: 'ID of the product.' }),
        variantId: t.Optional(
          t.String({ example: 'P100', description: 'Product ID of the red color shirts.' }),
        ),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              '**Required if quantityFloat is empty.**\n\nNumber of product units added to the cart (whole numbers only, e.g., 10)\n',
          }),
        ),
        quantityFloat: t.Optional(
          t.Number({
            example: 20.52,
            description:
              '**Required if quantity is empty.**\n\nNumber of product units added to the cart(supports decimals, e.g., 20.52)\n',
          }),
        ),
      },
      { description: 'Details for the Products in an order.' },
    ),
  ),
  status: t.String({ example: 'completed', description: 'State of the order.' }),
  storeId: t.Optional(
    t.String({ example: 'ST-21', description: 'ID of store where the order is placed' }),
  ),
  updatedAt: t.String({
    example: '2021-07-30T10:59:23.383Z',
    description:
      'Event updated UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when the status of the order is actually changed/updated.',
  }),
})

export const CartSchema = t.Object(
  {
    currency: t.Literal('EUR', {
      example: 'EUR',
      description: 'Currency code for the payment amount.\n',
    }),
    specificAmount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1200,
      description:
        'Payment amount, in cents. e.g. if you want to request €12.00, then the amount in cents is 1200.\n',
    }),
  },
  { description: 'Specify the payment currency and amount.\n' },
)

export const ConfigurationSchema = t.Object(
  {
    customSuccessUrl: t.String({
      format: 'url',
      example: 'https://my-company.com/payment-success',
      description: 'Absolute URL of the custom success page.\n',
    }),
  },
  {
    description:
      'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
  },
)

export const NotificationSchema = t.Object(
  {
    channel: t.Literal('email', {
      example: 'email',
      description: 'Channel used to send the notifications.\n',
    }),
    text: t.String({
      example: 'Please pay for your yoga class.',
      description:
        'Use this field if you want to give more context to your contact about the payment request.\n',
    }),
  },
  {
    description:
      'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
  },
)

export const GetProductDetailsSchema = t.Object({
  brand: t.Optional(
    t.String({ maxLength: 128, example: 'Adidas', description: 'Brand of the product' }),
  ),
  categories: t.Optional(t.Array(t.String(), { description: 'Category ID-s of the product' })),
  createdAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Creation UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  description: t.Optional(
    t.String({
      maxLength: 3000,
      example: 'Shoes for sports',
      description: 'Description of the product',
    }),
  ),
  id: t.String({ example: 'P11', description: 'Product ID for which you requested the details' }),
  imageUrl: t.Optional(
    t.String({
      example: 'http://mydomain.com/product-absoulte-url/img.jpeg',
      description: 'Absolute URL to the cover image of the product',
    }),
  ),
  isDeleted: t.Optional(
    t.Boolean({
      example: true,
      description: "Product deleted from the shop's database but not from Brevo",
    }),
  ),
  metaInfo: t.Optional(
    t.Object(
      {},
      {
        example: { brand: 'addidas', description: 'Shoes for sports' },
        description:
          'Meta data of product such as description, vendor, producer, stock level, etc.',
      },
    ),
  ),
  modifiedAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Last modification UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  name: t.String({
    example: 'Iphone 11',
    description: 'Name of the product for which you requested the details',
  }),
  parentId: t.Optional(t.String({ description: 'Parent product id of the product' })),
  price: t.Optional(t.Number({ format: 'float', description: 'Price of the product' })),
  alternativePrice: t.Optional(
    t.Number({ format: 'float', description: 'Alternative price of the product' }),
  ),
  s3Original: t.Optional(t.String({ description: 'S3 url of original image' })),
  s3ThumbAnalytics: t.String({
    description: 'S3 thumbnail url of original image in 120x120 dimension for analytics section',
  }),
  s3ThumbEditor: t.String({
    description: 'S3 thumbnail url of original image in 600x400 dimension for editor section',
  }),
  sku: t.Optional(t.String({ description: 'Product identifier from the shop' })),
  stock: t.Optional(
    t.Number({
      example: 100,
      description: "Current stock value of the product from the shop's database",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'http://mydomain.com/product/electronics/product1',
      description: 'URL to the product',
    }),
  ),
})

export const GetEventsListSchema = t.Object(
  {
    events: t.Optional(
      t.Array(
        t.Object({
          contact_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Contact ID associated with the event',
            }),
          ),
          event_date: t.Optional(t.Date({ description: 'Date and time of the event' })),
          event_name: t.Optional(t.String({ description: 'Name of the event' })),
          event_filter_id: t.Optional(t.String({ description: 'Filter ID of the event' })),
          object_type: t.Optional(
            t.String({ description: 'Object type associated with the event' }),
          ),
          event_properties: t.Optional(
            t.Object({}, { description: 'Event-level custom properties' }),
          ),
          contact_properties: t.Optional(
            t.Object({}, { description: 'Contact-level properties at time of event' }),
          ),
        }),
        { description: 'List of matching events ordered by event_date descending' },
      ),
    ),
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total count of events matching the filters (use for pagination)',
    }),
  },
  { description: 'Response containing a list of events and the total count for pagination' },
)

export const BatchAcceptedResponseSchema = t.Object(
  {
    message: t.String({
      example: 'Batch accepted. Valid events have been added to the processing queue.',
      description: 'Confirmation message indicating the batch was accepted',
    }),
    count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 7,
      description: 'Number of events queued for processing',
    }),
  },
  {
    description: 'Response returned when all events in the batch are accepted for async processing',
  },
)

export const BatchEventsResponseSchema = t.Object(
  {
    status: t.String({ description: 'Status of the batch request' }),
    total_events: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of events submitted in the batch',
    }),
    successful_events: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of events that were successfully processed',
    }),
    failed_events: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of events that failed to be processed',
    }),
    errors: t.Array(
      t.Object({
        eventIndex: t.Optional(
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            description: 'Index positions (0-based) of the events that caused the error',
          }),
        ),
        message: t.Optional(t.String({ description: 'Description of the error' })),
      }),
      { description: 'List of errors for the failed events' },
    ),
  },
  { description: 'Response returned when a batch of events is processed' },
)

export const BalanceDefinitionSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the balance definition.' }),
  ),
  name: t.Optional(t.String({ description: 'Name of the balance definition.' })),
  description: t.Optional(
    t.String({ description: 'Short description of the balance definition.' }),
  ),
  imageRef: t.Optional(t.String({ format: 'uri', description: 'Optional image reference URL.' })),
  meta: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description: 'Additional metadata for the balance definition.',
    }),
  ),
  unit: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Unit of balance measurement.', default: undefined },
    ),
  ),
  minAmount: t.Optional(t.Number({ description: 'Minimum allowable balance.' })),
  maxAmount: t.Optional(t.Number({ description: 'Maximum allowable balance.' })),
  maxCreditAmountLimit: t.Optional(
    t.Number({ description: 'Maximum credit allowed per operation.' }),
  ),
  maxDebitAmountLimit: t.Optional(
    t.Number({ description: 'Maximum debit allowed per operation.' }),
  ),
  balanceOptionAmountOvertakingStrategy: t.Optional(
    t.UnionEnum(['strict', 'partial'], {
      description:
        'Partial enables partial credit of balance if maximum balance limit is reached. Strict enables rejection of a transaction if it will breach the max balance limit.',
      default: undefined,
    }),
  ),
  balanceOptionCreditRounding: t.Optional(
    t.UnionEnum(['lower', 'upper', 'natural'], {
      description: 'Rounding strategy for credit transactions.',
      default: undefined,
    }),
  ),
  balanceOptionDebitRounding: t.Optional(
    t.UnionEnum(['lower', 'upper', 'natural'], {
      description: 'Rounding strategy for debit transactions.',
      default: undefined,
    }),
  ),
  balanceAvailabilityDurationValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of time units before the balance expires.',
    }),
  ),
  balanceAvailabilityDurationUnit: t.Optional(
    t.UnionEnum(['day', 'week', 'month', 'year'], {
      description: 'Unit of time for the balance availability duration.',
      default: undefined,
    }),
  ),
  balanceAvailabilityDurationModifier: t.Optional(
    t.UnionEnum(['noModification', 'startOfPeriod', 'endOfPeriod'], {
      description:
        'Modifier for balance availability duration. startOfPeriod causes expiry at the start of the period, endOfPeriod at the end. noModification uses the exact duration from the credit date.',
      default: undefined,
    }),
  ),
  balanceExpirationDate: t.Optional(
    t.String({
      description:
        'Fixed expiration date in dd/mm format. The balance expires when this date next appears in the calendar. Only one of balanceExpirationDate or balance availability duration fields can be used.',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Timestamp of balance definition creation.' })),
  updatedAt: t.Optional(t.Date({ description: 'Timestamp of the last update.' })),
  deletedAt: t.Optional(
    t.Date({ description: 'Timestamp of balance definition deletion (nullable).' }),
  ),
})

export const BalanceLimitSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the balance limit.' }),
  ),
  balanceDefinitionId: t.Optional(
    t.String({ format: 'uuid', description: 'Balance definition ID.' }),
  ),
  transactionType: t.Optional(
    t.UnionEnum(['credit', 'debit'], {
      description: 'Specifies whether the limit applies to credit or debit transactions.',
      default: undefined,
    }),
  ),
  constraintType: t.Optional(
    t.UnionEnum(['transaction', 'amount'], {
      description: 'Defines the type of constraint (transaction count or amount).',
      default: undefined,
    }),
  ),
  durationValue: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of time units the balance limit applies to.',
    }),
  ),
  durationUnit: t.Optional(
    t.UnionEnum(['hour', 'day', 'week', 'month', 'year'], {
      description: 'Time unit for the balance limit.',
      default: undefined,
    }),
  ),
  value: t.Optional(
    t.Number({ description: 'The maximum allowed value for the defined constraint.' }),
  ),
  slidingSchedule: t.Optional(
    t.Boolean({
      description: 'Indicates if the limit resets periodically based on a sliding schedule.',
    }),
  ),
  createdAt: t.Optional(
    t.Date({ description: 'Timestamp of when the balance limit was created.' }),
  ),
  updatedAt: t.Optional(
    t.Date({ description: 'Timestamp of the last update to the balance limit.' }),
  ),
})

export const TransactionSchema = t.Object(
  {
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier (UUID) of the transaction.' }),
    ),
    amount: t.Optional(t.Number({ format: 'float', description: 'The transaction amount.' })),
    balance: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The contact's total balance for this balance definition after the transaction was applied. Only returned when the transaction actually updated the balance (i.e. it was completed or auto-completed).",
      }),
    ),
    transactionType: t.Optional(
      t.UnionEnum(['credit', 'debit'], {
        description: 'The type of the transaction.',
        default: undefined,
      }),
    ),
    meta: t.Optional(
      t.Object({}, { description: 'Optional metadata associated with the transaction.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['draft', 'completed', 'rejected', 'cancelled', 'expired'], {
        description: 'The current status of the transaction.',
        default: undefined,
      }),
    ),
    loyaltyProgramId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier (UUID) of the associated loyalty program.',
      }),
    ),
    balanceDefinitionId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier (UUID) of the associated balance definition.',
      }),
    ),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the contact associated with the transaction.',
      }),
    ),
    eventTime: t.Optional(
      t.Date({
        description:
          'Optional timestamp indicating when the transaction event occurred (ISO 8601 format).',
      }),
    ),
    rejectReason: t.Optional(
      t.String({ description: 'Reason for rejection if the transaction was declined (nullable).' }),
    ),
    rejectedAt: t.Optional(
      t.Date({ description: 'Timestamp when the transaction was rejected (nullable).' }),
    ),
    expirationDate: t.Optional(
      t.Date({ description: 'Expiry date of the transaction (nullable).' }),
    ),
    completedAt: t.Optional(
      t.Date({ description: 'Timestamp when the transaction was completed (nullable).' }),
    ),
    cancelledAt: t.Optional(
      t.Date({ description: 'Timestamp when the transaction was canceled (nullable).' }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Timestamp when the transaction was created.' })),
    updatedAt: t.Optional(
      t.Date({ description: 'Timestamp when the transaction was last updated.' }),
    ),
  },
  { description: 'Represents a transaction involving a balance, including status and timestamps.' },
)

export const LoyaltyProgramSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Loyalty Program unique identifier.' })),
  name: t.Optional(t.String({ description: 'Loyalty Program name.' })),
  description: t.Optional(t.String({ description: 'Loyalty Program description.' })),
  meta: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'Loyalty Program metadata.' })),
  state: t.Optional(
    t.UnionEnum(['inactive', 'active', 'draft'], {
      description: 'Current state of the loyalty program.',
      default: undefined,
    }),
  ),
  subscriptionPoolId: t.Optional(
    t.String({ format: 'uuid', description: 'Loyalty Program subscription pool ID.' }),
  ),
  subscriptionGeneratorId: t.Optional(
    t.String({ format: 'uuid', description: 'Loyalty Program subscription generator ID.' }),
  ),
  pattern: t.Optional(t.String({ description: 'Subscription code pattern.' })),
  codeCount: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of available subscription codes.',
    }),
  ),
  documentId: t.Optional(
    t.String({ format: 'uuid', description: 'Associated document identifier.' }),
  ),
  birthdayAttribute: t.Optional(
    t.String({ description: 'Contact attribute name used for birthday tracking.' }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Timestamp when the loyalty program was created.' })),
  updatedAt: t.Optional(
    t.Date({ description: 'Timestamp when the loyalty program was last modified.' }),
  ),
})

export const RedeemSchema = t.Object({
  cancelledAt: t.Optional(t.Date({ description: 'Timestamp when the redemption was cancelled' })),
  completedAt: t.Optional(t.Date({ description: 'Timestamp when the redemption was completed' })),
  contactId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the contact',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Timestamp when the redemption was created' })),
  debitTransactionId: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the debit transaction' }),
  ),
  expiresAt: t.Optional(t.Date({ description: 'Timestamp when the redemption expires' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier for the redemption' })),
  loyaltyProgramId: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the loyalty program' }),
  ),
  meta: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description: 'Additional metadata associated with the redemption',
    }),
  ),
  rejectReason: t.Optional(
    t.String({ description: 'Reason for rejection if the redemption was rejected' }),
  ),
  rejectedAt: t.Optional(t.Date({ description: 'Timestamp when the redemption was rejected' })),
  rewardAttributionId: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the reward attribution' }),
  ),
  status: t.Optional(t.String({ description: 'Current status of the redemption' })),
  updatedAt: t.Optional(t.Date({ description: 'Timestamp when the redemption was last updated' })),
})

export const NodeResponseSchema = t.Recursive((Self) =>
  t.Object({
    args: t.Optional(t.Array(Self, { description: 'array[object]' })),
    array: t.Optional(t.Array(Self, { description: 'Array values for rule definition' })),
    boolean: t.Optional(t.Boolean({ description: 'Boolean values for rule definition' })),
    description: t.Optional(t.String({ description: 'Description for rule definition' })),
    float: t.Optional(
      t.Number({ format: 'float64', description: 'Float values for rule definition' }),
    ),
    int: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'int64' }),
    ),
    op: t.Optional(t.String({ description: 'Operator selected for rule definition' })),
    string: t.Optional(t.String({ description: 'Boolean values for rule definition' })),
  }),
)

export const ValueResponseSchema = t.Recursive((Self) =>
  t.Object({
    array: t.Optional(t.Array(Self, { description: 'Array values to define the rule' })),
    boolean: t.Optional(t.Boolean({ description: 'Boolean values for rule definition' })),
    contactProperty: t.Optional(t.String({ description: 'string' })),
    date: t.Optional(t.String({ description: 'Selected date for rule definition' })),
    eventProperty: t.Optional(
      t.String({ description: 'Selected event property for rule definition' }),
    ),
    expression: t.Optional(NodeResponseSchema),
    number: t.Optional(
      t.Number({ format: 'float64', description: 'Boolean values for rule definition' }),
    ),
    string: t.Optional(t.String({ description: 'String values for rule definition' })),
  }),
)

export const RuleConditionResponseSchema = t.Recursive((Self) =>
  t.Object({
    and: t.Optional(t.Array(Self, { description: 'Metric to indicate AND between rules' })),
    lhs: t.Optional(ValueResponseSchema),
    op: t.Optional(t.String({ description: 'Selected operator for the rule' })),
    or: t.Optional(t.Array(Self, { description: 'Metric to indicate OR between rules' })),
    rhs: t.Optional(ValueResponseSchema),
  }),
)

export const TierGroupSchema = t.Object({
  createdAt: t.Optional(t.Date({ description: 'Timestamp when the tier group was created' })),
  downgradeStrategy: t.Optional(
    t.UnionEnum(['real_time', 'membership_anniversary', 'tier_anniversary'], {
      description:
        'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
      default: 'real_time',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', description: 'Tier group unique identifier' })),
  loyaltyProgramId: t.Optional(
    t.String({ format: 'uuid', description: 'Associated loyalty program Id' }),
  ),
  name: t.Optional(t.String({ description: 'Tier group name' })),
  tierOrder: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      example: [],
      description: 'Order of the tiers in the group in ascending order',
    }),
  ),
  updatedAt: t.Optional(t.Date({ description: 'Timestamp when the tier group was last updated' })),
  upgradeStrategy: t.Optional(
    t.UnionEnum(['real_time', 'membership_anniversary', 'tier_anniversary'], {
      description:
        'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
      default: 'real_time',
    }),
  ),
  upgradeSchedule: t.Optional(
    t.Object(
      {
        strategy: t.Optional(t.String({ description: 'Schedule strategy type.' })),
        durationValue: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Duration value for the schedule.' }),
        ),
        durationUnit: t.Optional(
          t.UnionEnum(['day', 'week', 'month', 'year'], {
            description: 'Duration unit for the schedule.',
            default: undefined,
          }),
        ),
        durationModifier: t.Optional(
          t.UnionEnum(['start_of_period', 'end_of_period'], {
            description: 'Modifier for the duration.',
            default: undefined,
          }),
        ),
        scheduledDate: t.Optional(t.String({ description: 'Scheduled date in DD/MM format.' })),
      },
      { description: 'Schedule configuration for tier upgrades.' },
    ),
  ),
  downgradeSchedule: t.Optional(
    t.Object(
      {
        strategy: t.Optional(t.String({ description: 'Schedule strategy type.' })),
        durationValue: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Duration value for the schedule.' }),
        ),
        durationUnit: t.Optional(
          t.UnionEnum(['day', 'week', 'month', 'year'], {
            description: 'Duration unit for the schedule.',
            default: undefined,
          }),
        ),
        durationModifier: t.Optional(
          t.UnionEnum(['start_of_period', 'end_of_period'], {
            description: 'Modifier for the duration.',
            default: undefined,
          }),
        ),
        scheduledDate: t.Optional(t.String({ description: 'Scheduled date in DD/MM format.' })),
      },
      { description: 'Schedule configuration for tier downgrades.' },
    ),
  ),
})

export const TierSchema = t.Object({
  accessConditions: t.Optional(
    t.Array(
      t.Object({
        balanceDefinitionId: t.Optional(
          t.String({ format: 'uuid', description: 'Balance definition identifier' }),
        ),
        createdAt: t.Optional(t.Date()),
        minimumValue: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Minimum value required to access this tier',
          }),
        ),
        updatedAt: t.Optional(t.Date()),
      }),
      { description: 'Conditions required to access this tier' },
    ),
  ),
  createdAt: t.Optional(t.Date()),
  groupId: t.Optional(t.String({ format: 'uuid', description: 'Associated group Id' })),
  imageRef: t.Optional(t.String({ description: 'Tier image reference' })),
  loyaltyProgramId: t.Optional(
    t.String({ format: 'uuid', description: 'Associated loyalty program Id' }),
  ),
  name: t.Optional(t.String({ description: 'Tier name' })),
  tierId: t.Optional(t.String({ format: 'uuid', description: 'Tier id' })),
  tierRewards: t.Optional(
    t.Array(
      t.Object({
        createdAt: t.Optional(t.Date()),
        rewardId: t.Optional(
          t.String({ format: 'uuid', description: 'Reward to be attributed on tier assignment' }),
        ),
        updatedAt: t.Optional(t.Date()),
      }),
      { description: 'Rewards associated with this tier' },
    ),
  ),
  updatedAt: t.Optional(t.Date()),
})

export const WalletPassInstallUrlSchema = t.Object({
  url: t.String({
    format: 'uri',
    example: 'https://wallet.brevo.com/pass/eyJhbGciOiJ...',
    description:
      'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
  }),
})

export const WalletPassRedeemRequestSchema = t.Object({
  amountSpent: t.Optional(
    t.Number({
      format: 'float',
      example: 45.99,
      description:
        'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
    }),
  ),
  customData: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      example: { register_id: 'POS-12', cashier: 'Alice' },
      description:
        "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
    }),
  ),
  eventTag: t.Optional(
    t.String({
      example: 'Summer2026',
      description:
        'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
    }),
  ),
  location: t.Optional(
    t.String({
      example: 'Mall of America, Minneapolis',
      description:
        'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
    }),
  ),
})

export const WalletPassRedeemResponseSchema = t.Object({
  message: t.String({
    example: 'Installation redeemed successfully',
    description: 'Human-readable confirmation message.',
  }),
  success: t.Boolean({
    example: true,
    description: 'Indicates whether the scan/redemption was recorded.',
  }),
})

export const AutomationWorkflowDefinitionSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'ID of the automation',
    }),
    name: t.String({ description: 'Name of the automation' }),
    description: t.Optional(
      t.String({ description: 'Internal description of the automation, when it has one' }),
    ),
    version: t.String({
      description:
        'Identifies the current content of the automation; `PUT /automation/workflows/{workflowId}` needs it',
    }),
    status: t.UnionEnum(['active', 'pause', 'inactive'], {
      description: 'active, pause, or inactive (a draft or a stopped automation)',
      default: undefined,
    }),
    editor: t.Optional(t.String({ description: 'Editor the automation was built with' })),
    editor_url: t.Optional(
      t.String({
        description:
          'Link that opens the automation in the Brevo automation editor; left out when not available',
      }),
    ),
    triggers: t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              "Trigger id. Send it back as the trigger's `id` in `PUT /automation/workflows/{workflowId}` to keep the trigger.",
          }),
        ),
        type: t.Optional(
          t.String({
            description: 'Trigger type; `custom_event` for a custom event, whatever editor made it',
          }),
        ),
        source: t.Optional(
          t.String({ description: 'Where the event comes from, for example custom' }),
        ),
        reentry: t.Optional(
          t.Object(
            {
              allowed: t.Optional(
                t.Boolean({
                  description: 'False: each contact runs the workflow at most once, ever',
                }),
              ),
              delay: t.Optional(
                t.String({
                  description:
                    'Minimum time before a contact can enter again, ISO 8601; left out when none',
                }),
              ),
            },
            {
              description:
                'Whether a contact can enter the automation again. The same for every trigger of the workflow.',
            },
          ),
        ),
        event_name: t.Optional(
          t.String({ description: "custom_event only. The custom event's name." }),
        ),
        lists: t.Optional(
          t.Array(t.Object({}), {
            description: 'Lists that start the automation, each `{"id", "name"}`',
          }),
        ),
        segment: t.Optional(t.Object({}, { description: 'The segment `{"id", "name"}`' })),
        schedule: t.Optional(
          t.Object(
            {},
            {
              description:
                'When the trigger runs, as written to `POST /automation/workflows` (day_of_week is ISO, 1=Monday ... 7=Sunday)',
            },
          ),
        ),
        attribute: t.Optional(t.String({ description: 'anniversary only. The date attribute.' })),
        when: t.Optional(
          t.String({
            description: 'anniversary only. same_day, before_the_date or after_the_date.',
          }),
        ),
        offset: t.Optional(
          t.Object({}, { description: 'anniversary only. `{"duration", "unit"}`.' }),
        ),
        incomplete: t.Optional(
          t.Boolean({
            description:
              'True when the trigger was saved in the editor without its required choice (a custom event with no event, a list trigger with no list). It starts nothing, and the workflow cannot be edited through the API until it is completed in the editor.',
          }),
        ),
      }),
      {
        description:
          'Entry triggers, each with `id`, `type`, `source` and `reentry` `{"allowed", "delay"}`, plus the trigger\'s settings with the same names as in `POST /automation/workflows`, when they are stored: `lists` [`{"id", "name"}`], `segment` `{"id", "name"}`, `schedule` `{"time", "timezone", "interval", "day_of_week", ...}`, `attribute`, `when` and `offset` `{"duration", "unit"}` for anniversary, `event_name` for a custom event. A custom event trigger has type `custom_event`, whatever editor made it. A setting that is not stored is left out.\n',
      },
    ),
    steps: t.Array(
      t.Object({
        id: t.Integer({ maximum: 9007199254740991, description: 'Step id assigned by Brevo' }),
        type: t.String({
          description:
            'Step type. Besides the types `POST /automation/workflows` accepts, the read view returns the types set in the Brevo editor: wait_until_event, conditional_split, smart_split, send_whatsapp, send_push, notify_by_email, send_one_to_one_email, assign_user, update_company_attribute, create_task, create_deal, duplicate_deal, update_deal_attribute, and `other` for any other type. More types may be added.',
        }),
        next: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Id of the step that runs after this one; null at the end of a path, and for a step that branches',
          }),
          t.Null(),
        ]),
      }),
      {
        description:
          'Steps in path order, each with `id`, `type` and `next` (the following step id, or null). A delay reads back as `wait` `{"mode", "duration"}`; an email, SMS, WhatsApp or push message as `message` `{"channel", "template_id"}`, and an email `message` also has `template_name` and `subject`, the name and subject of the template the step sends (its copy; left out when the template is missing), and `source_template_id` when known. Conditions and splits carry their branches, and their own `next` is null. A `percentage_split` reads back both as `split.variants` and as a `percentage_split` object, in the shape create and update take. The settings of a step are in the object named after its type, with the same names as in `POST /automation/workflows`, when they are stored: `add_to_list` and `remove_from_list` `{"lists"}`, `update_contact_attribute` `{"attribute", "action", "type", "value", "index", "date_mode", "operation"}`, `call_webhook` `{"url", "include_contact_attributes", "include_event_data"}`, `send_sms` `{"sender", "content" or "template_id", "sms_type", "send_window", "event_data", ...}`, `send_email` `{"tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` next to its `message`, `blocklist_contact` `{"scope", "senders"}`, `delete_contact` `{}`, `start_another_workflow` `{"workflow_id", "step_id", "workflow_name", "step_name"}` and `go_to_step` `{"step"}`. Webhook auth and headers are never returned, and a webhook `url` reads back as its origin only (`https://host`): its path and query can hold a secret. A setting that is not stored is left out.\n',
      },
    ),
  },
  { description: 'An automation workflow as `GET /automation/workflows/{workflowId}` returns it' },
)

export const AutomationWorkflowEditableSchema = t.Object(
  {
    version: t.String({ description: "The workflow's current version, also inside `request`" }),
    request: t.Object(
      {},
      {
        description:
          "The body of `PUT /automation/workflows/{workflowId}`, with `version`, ready to edit. It keeps each send_email step's source `template_id`, so sending it back unchanged keeps the step's copy of the template.",
      },
    ),
    templates: t.Record(
      t.String(),
      t.Object({
        template_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The template the step sends (its copy)',
          }),
        ),
        name: t.Optional(t.String({ description: 'Left out when the template is missing' })),
        subject: t.Optional(t.String({ description: 'Left out when the template is missing' })),
        source_template_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The template it was copied from, when known',
          }),
        ),
      }),
      { description: 'For each send_email step, keyed by its id in `request`: the email it sends' },
    ),
    unsupported: t.Array(
      t.Object({
        kind: t.Optional(t.String({ description: 'trigger, step, condition or workflow' })),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        type: t.Optional(t.String()),
        reason: t.Optional(t.String()),
      }),
      {
        description:
          'Parts of the workflow the API cannot express. When not empty, the workflow can only be edited in the Brevo automation editor.',
      },
    ),
    preserved: t.Object(
      {
        conditions: t.Optional(
          t.Array(
            t.Object({
              kind: t.Optional(t.UnionEnum(['exit', 'reset'], { default: undefined })),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              type: t.Optional(t.String({ description: "The condition's stored event name" })),
            }),
            { description: 'Exit and reset conditions of the workflow' },
          ),
        ),
        settings: t.Optional(
          t.Array(
            t.Object({
              path: t.Optional(
                t.String({
                  description: 'Path of the trigger or step in `request`, for example steps[2]',
                }),
              ),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              fields: t.Optional(t.Array(t.String())),
            }),
            {
              description:
                'For each trigger or step of `request`, the stored settings it does not show',
            },
          ),
        ),
      },
      { description: 'Stored settings that `request` does not show and that an update keeps' },
    ),
  },
  { description: 'An automation workflow as an editable body, returned with `format=request`' },
)

export const AutomationChannelMetricsSchema = t.Object(
  {
    sent: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1480 })),
    delivered: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1461 })),
    deliverability_rate: t.Optional(t.Union([t.Number({ example: 0.9872 }), t.Null()])),
    opens: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    unique_opens: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    open_rate: t.Optional(t.Union([t.Number({ example: 0.4127 }), t.Null()])),
    clicks: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    unique_clicks: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    click_through_rate: t.Optional(t.Union([t.Number(), t.Null()])),
    click_to_open_rate: t.Optional(t.Union([t.Number(), t.Null()])),
    soft_bounces: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hard_bounces: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    unsubscribes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    unsubscribe_rate: t.Optional(t.Union([t.Number(), t.Null()])),
    spam_complaints: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    spam_complaint_rate: t.Optional(t.Union([t.Number(), t.Null()])),
    untrackable_contacts: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Contacts whose opens cannot be tracked (email only)',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
  },
)

export const AutomationWorkflowMetricsSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1271,
      description: 'ID of the automation workflow',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Welcome series', description: 'Name of the automation workflow' }),
  ),
  status: t.Optional(
    t.UnionEnum(['active', 'pause', 'inactive'], {
      example: 'active',
      description: 'Current status of the workflow',
      default: undefined,
    }),
  ),
  date_range: t.Optional(
    t.Object(
      {
        period: t.Optional(
          t.String({
            example: 'last_30_days',
            description:
              'The `date_range` preset used, `custom` for `from_date` and `to_date`, or `all_time` when neither was given',
          }),
        ),
        from: t.Optional(
          t.Date({
            description:
              'Start of the range, UTC (`YYYY-MM-DDThh:mm:ssZ`). For `all_time`, 15 minutes before the workflow was created.',
          }),
        ),
        to: t.Optional(
          t.Date({
            description:
              'End of the range, UTC. For a preset or `all_time`, when the request was served; for a `to_date` given as a date, 23:59:59 that day.',
          }),
        ),
      },
      { description: 'The date range the metrics cover' },
    ),
  ),
  throughput: t.Optional(
    t.Object(
      {
        started: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1520,
            description: 'Contacts that started the workflow',
          }),
        ),
        finished: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1302,
            description: 'Contacts that reached the end of the workflow',
          }),
        ),
        suspended: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 12,
            description: 'Contacts that left the workflow before its end',
          }),
        ),
        active_now: t.Optional(
          t.Object(
            {
              count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 206 })),
              as_of: t.Optional(t.String({ description: 'When the count was taken' })),
            },
            { description: 'Contacts in the workflow when the request was served' },
          ),
        ),
        entry_breakdown: t.Optional(
          t.Object(
            {
              through_displayed_triggers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              through_deleted_triggers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            },
            {
              description:
                'Contacts that started the workflow through the triggers it has now, and through triggers that were deleted since',
            },
          ),
        ),
      },
      { description: 'Contacts over the date range, except `active_now`, which is a snapshot' },
    ),
  ),
  conversions: t.Optional(
    t.Union([
      t.Object(
        {
          currency: t.Optional(t.String({ example: 'EUR', description: 'Currency of `revenue`' })),
          events: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'ID of the conversion event',
                  }),
                ),
                name: t.Optional(
                  t.String({
                    example: 'Order completed',
                    description: 'Name of the conversion event',
                  }),
                ),
                count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of conversions' }),
                ),
                revenue: t.Optional(t.Number({ description: 'Revenue of the conversions' })),
              }),
            ),
          ),
        },
        {
          description:
            "Conversion events attributed to the workflow's message steps, each summed over the steps. `null` when the workflow has no conversion data, or conversion tracking is not enabled for the account.",
        },
      ),
      t.Null(),
    ]),
  ),
  channels: t.Optional(
    t.Record(t.String(), AutomationChannelMetricsSchema, {
      description:
        'Message metrics summed per channel, keyed by channel (`email`, `sms`, `whatsapp`, `push`). Only the channels the workflow sends through are present.',
    }),
  ),
  steps: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the step' })),
        type: t.Optional(t.String({ example: 'send_email', description: 'Type of the step' })),
        channel: t.Optional(
          t.Union([
            t.String({
              description:
                'Channel of a message step (`email`, `sms`, `whatsapp` or `push`), `null` otherwise',
            }),
            t.Null(),
          ]),
        ),
        contacts: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Contacts that went through the step over the date range',
          }),
        ),
        metrics: t.Optional(t.Union([AutomationChannelMetricsSchema, t.Null()])),
      }),
      { description: 'Only with `include=steps`. Every step of the workflow, in order.' },
    ),
  ),
})

export const GetExtendedCampaignOverviewSchema = t.Intersect([
  t.Object({
    attachmentFile: t.Optional(
      t.String({
        example: 'http://mydomain.com/campaign/attachment/file.pdf',
        description:
          'Url of the attachment file. Only available if the campaign has an attachment.',
      }),
    ),
    abTesting: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of A/B Test for the campaign. abTesting = false means it is disabled, & abTesting = true means it is enabled.',
      }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 12,
      description: 'ID of the campaign',
    }),
    name: t.String({ example: 'EN - Sales Summer 2017', description: 'Name of the campaign' }),
    previewText: t.Optional(
      t.String({
        example: 'Thanks for your order!',
        description: 'Preview text or preheader of the email campaign',
      }),
    ),
    scheduledAt: t.Optional(
      t.String({
        example: '2017-06-01T12:30:00Z',
        description: 'UTC date-time on which campaign is scheduled (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      }),
    ),
    sendAtBestTime: t.Optional(
      t.Boolean({
        example: true,
        description:
          'It is true if you have chosen to send your campaign at best time, otherwise it is false',
      }),
    ),
    splitRule: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 25,
        description:
          'The size of your ab-test groups. Only available if `abTesting` flag of the campaign is `true`',
      }),
    ),
    status: t.UnionEnum(
      [
        'draft',
        'sent',
        'archive',
        'queued',
        'suspended',
        'in_process',
        'in_review',
        'cancelling',
        'cancelled',
      ],
      { example: 'sent', description: 'Status of the campaign', default: undefined },
    ),
    subject: t.Optional(
      t.String({
        example: '20% OFF for 2017 Summer Sales',
        description:
          'Subject of the campaign. Only available if `abTesting` flag of the campaign is `false`',
      }),
    ),
    subjectA: t.Optional(
      t.String({
        example: 'Discover the New Collection!',
        description:
          'Subject A of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
      }),
    ),
    subjectB: t.Optional(
      t.String({
        example: 'Want to discover the New Collection?',
        description:
          'Subject B of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
      }),
    ),
    type: t.UnionEnum(['classic', 'trigger'], {
      example: 'classic',
      description: 'Type of campaign',
      default: undefined,
    }),
    winnerCriteria: t.Optional(
      t.String({
        example: 'open',
        description:
          'Criteria for the winning version. Only available if `abTesting` flag of the campaign is `true`',
      }),
    ),
    winnerDelay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description:
          'The duration of the test in hours at the end of which the winning version will be sent. Only available if `abTesting` flag of the campaign is `true`',
      }),
    ),
  }),
  t.Object({
    attachmentUrl: t.Optional(
      t.String({
        example: 'https://attachment.domain.com/file.pdf',
        description:
          'URL of the attachment file associated with the campaign. Empty string if no attachment is present.',
      }),
    ),
    createdAt: t.String({
      example: '2017-05-01T12:30:00Z',
      description: 'Creation UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    }),
    emailExpirationDate: t.Optional(
      t.Object(
        {
          duration: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 30,
              description: 'Duration of the email expiry',
            }),
          ),
          unit: t.Optional(
            t.UnionEnum(['days', 'weeks', 'months'], {
              example: 'weeks',
              description: 'Unit of the duration',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'Expiration date configuration for the email campaign, if set. Contains the duration and unit of the email expiry.',
        },
      ),
    ),
    footer: t.String({ example: '[DEFAULT_FOOTER]', description: 'Footer of the campaign' }),
    header: t.String({ example: '[DEFAULT_HEADER]', description: 'Header of the campaign' }),
    htmlContent: t.String({
      example: 'This is my HTML Content',
      description: 'HTML content of the campaign',
    }),
    inlineImageActivation: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email.',
      }),
    ),
    mirrorActive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
      }),
    ),
    modifiedAt: t.String({
      example: '2017-05-01T12:30:00Z',
      description: 'UTC date-time of last modification of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
    }),
    recurring: t.Optional(
      t.Boolean({
        example: true,
        description:
          'FOR TRIGGER ONLY ! Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times',
      }),
    ),
    replyTo: t.String({
      format: 'email',
      example: 'replyto@domain.com',
      description: 'Email defined as the "Reply to" of the campaign',
    }),
    returnBounce: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5,
        description: 'Total number of non-delivered campaigns for a particular campaign id.',
      }),
    ),
    sender: t.Object({
      email: t.Optional(
        t.String({
          format: 'email',
          example: 'marketing@mycompany.com',
          description: 'Sender email of the campaign',
        }),
      ),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 43,
          description: 'Sender id of the campaign',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Marketing', description: 'Sender name of the campaign' }),
      ),
    }),
    sentDate: t.Optional(
      t.String({
        example: '2018-12-01T16:30:00Z',
        description:
          "Sent UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if 'status' of the campaign is 'sent'",
      }),
    ),
    shareLink: t.Optional(
      t.String({
        example: 'http://dhh.brevo.com/fhsgccc.html?t=9865448900',
        description:
          'Link to share the campaign on social media. For trigger campaigns, this returns a descriptive message instead of a URL. For classic campaigns that have not been sent, this also returns a descriptive message.',
      }),
    ),
    tag: t.Optional(t.String({ example: 'Newsletter', description: 'Tag of the campaign' })),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag1', 'tag2'],
        description: 'List of tags of the campaign',
      }),
    ),
    testSent: t.Boolean({
      example: true,
      description:
        'Retrieved the status of test email sending. (true=Test email has been sent  false=Test email has not been sent)',
    }),
    toField: t.Optional(
      t.String({
        example: '{FNAME} {LNAME}',
        description: 'Customisation of the "to" field of the campaign',
      }),
    ),
    utmCampaignValue: t.Optional(
      t.String({
        example: 'NL_05_2017',
        description:
          "The utm_campaign value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the campaign name if neither is configured. Only returned when UTM tracking is enabled on the campaign.",
      }),
    ),
    utmContent: t.Optional(
      t.String({
        example: 'hero_button',
        description:
          "The utm_content value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
      }),
    ),
    utmID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description:
          "Legacy numeric utm_id value applied to the campaign's tracking links. Present only when UTM tracking is enabled on the campaign and the resolved utm_id is numeric (typically the campaign's ID). For customer-supplied non-numeric values (for example `promo_042`), read `utmId` (string) instead. Kept for backward compatibility.",
      }),
    ),
    utmId: t.Optional(
      t.String({
        example: 'promo_042',
        description:
          "The utm_id value applied to the campaign's tracking links, returned verbatim as a string. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels. Preferred field for new consumers — covers both numeric IDs and customer-supplied non-numeric strings.",
      }),
    ),
    utmMedium: t.Optional(
      t.String({
        example: 'email',
        description:
          "The utm_medium value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the default `email` if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
      }),
    ),
    utmSource: t.Optional(
      t.String({
        example: 'brevo',
        description:
          "The utm_source value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the account default (`brevo` or `sendinblue`) if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
      }),
    ),
    utmTerm: t.Optional(
      t.String({
        example: 'summer_sale',
        description:
          "The utm_term value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
      }),
    ),
  }),
])

export const GetCampaignRecipientsSchema = t.Object({
  excludedSegments: t.Optional(
    t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 14,
        description: 'Segment ID excluded from the campaign',
      }),
      { description: 'Segment IDs excluded from the campaign' },
    ),
  ),
  exclusionLists: t.Array(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 13,
      description: 'List IDs excluded of the campaign',
    }),
  ),
  lists: t.Array(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 21,
      description: 'List IDs included in the campaign',
    }),
  ),
  segments: t.Optional(
    t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 23,
        description: 'Segment ID included in the campaign',
      }),
      { description: 'Segment IDs included in the campaign' },
    ),
  ),
})

export const GetDeviceBrowserStatsSchema = t.Object({
  clickers: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2665,
    description: 'Number of total clicks for the campaign using the particular browser',
  }),
  uniqueClicks: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2300,
    description: 'Number of unique clicks for the campaign using the particular browser',
  }),
  uniqueViews: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 7779,
    description: 'Number of unique openings for the campaign using the particular browser',
  }),
  viewed: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 8999,
    description: 'Number of openings for the campaign using the particular browser',
  }),
})

export const GetExtendedCampaignStatsSchema = t.Object({
  campaignStats: t.Array(GetCampaignStatsSchema, {
    description: 'List-wise statistics of the campaign.',
  }),
  globalStats: GetCampaignStatsSchema,
  linksStats: t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
    example: { 'http://example.abc.com': 7, 'http://example.domain.com': 10 },
    description:
      'Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`.',
  }),
  mirrorClick: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 120,
    description: 'Number of clicks on mirror link',
  }),
  remaining: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1000,
    description: 'Number of remaining emails to send',
  }),
  statsByBrowser: t.Optional(
    t.Record(t.String(), GetDeviceBrowserStatsSchema, {
      description:
        'Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`.',
    }),
  ),
  statsByDevice: t.Optional(
    t.Object({
      desktop: t.Optional(
        t.Record(t.String(), GetDeviceBrowserStatsSchema, {
          description: 'Statistics of the campaign on the basis of desktop devices',
        }),
      ),
      mobile: t.Optional(
        t.Record(t.String(), GetDeviceBrowserStatsSchema, {
          description: 'Statistics of the campaign on the basis of mobile devices',
        }),
      ),
      tablet: t.Optional(
        t.Record(t.String(), GetDeviceBrowserStatsSchema, {
          description: 'Statistics of the campaign on the basis of tablet devices',
        }),
      ),
      unknown: t.Optional(
        t.Record(t.String(), GetDeviceBrowserStatsSchema, {
          description: 'Statistics of the campaign on the basis of unknown devices',
        }),
      ),
    }),
  ),
  statsByDomain: t.Optional(
    t.Record(t.String(), GetCampaignStatsSchema, {
      description:
        'Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`.',
    }),
  ),
})

export const AbTestVersionClicksSchema = t.Array(
  t.Object({
    clickRate: t.String({
      example: '40%',
      description: 'Percentage of clicks of link with respect to total clicks',
    }),
    clicksCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 3,
      description: 'Number of times a link is clicked',
    }),
    link: t.String({ example: 'https://facbook.com/versionA', description: 'URL of the link' }),
  }),
  { description: 'Information on clicked links for a particular version' },
)

export const AbTestVersionStatsSchema = t.Object(
  {
    'Version A': t.String({ example: '50%', description: 'percentage of an event for version A' }),
    'Version B': t.String({ example: '50%', description: 'percentage of an event for version B' }),
  },
  { description: 'Percentage of a particular event for both versions' },
)

export const SendReportSchema = t.Object({
  email: t.Object(
    {
      body: t.String({
        example: 'Please find attached the report of our last email campaign.',
        description: 'Custom text message to be presented in the report email.',
      }),
      to: t.Array(
        t.String({
          format: 'email',
          example: 'jim.suehan@example.com',
          description: 'Email address of the recipient',
        }),
        { description: 'Email addresses of the recipients' },
      ),
    },
    { description: 'Custom attributes for the report email.' },
  ),
  language: t.Optional(
    t.UnionEnum(['fr', 'es', 'pt', 'it', 'de', 'en'], {
      example: 'en',
      description: 'Language of email content for campaign report sending.',
      default: 'fr',
    }),
  ),
})

export const SendTestEmailSchema = t.Object({
  emailTo: t.Optional(
    t.Array(
      t.String({
        format: 'email',
        example: 'helen.jurger@example.com',
        description: 'Email addres of the recipient',
      }),
      {
        description:
          'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
      },
    ),
  ),
})

export const PostSendFailedSchema = t.Object({
  blackListedEmails: t.Optional(
    t.Array(
      t.String({
        format: 'email',
        example: 'jeff.dean@example.com, jim.sue@example.com',
        description:
          "Email addresses which are blacklisted. ONLY FOR email-campign's sendTest OR smtp-template's sendTest api's.",
      }),
    ),
  ),
  code: t.String({ example: 'invalid_parameter', description: 'Response code' }),
  message: t.String({
    example: 'The email could not be sent to all recipients',
    description: 'Response message',
  }),
  unexistingEmails: t.Optional(
    t.Array(
      t.String({
        format: 'email',
        example: 'matthew.dow@example.com, elisa.carrely@example.com',
        description:
          'Email addresses you tried to sent an email to, but not existing in your contacts',
      }),
    ),
  ),
  withoutListEmails: t.Optional(
    t.Array(
      t.String({
        format: 'email',
        example: 'jeff.dean@example.com, jim.sue@example.com',
        description: 'Email addresses you sent an email to, without a contact list',
      }),
    ),
  ),
})

export const UpdateCampaignStatusSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(
        [
          'suspended',
          'archive',
          'darchive',
          'sent',
          'queued',
          'replicate',
          'replicateTemplate',
          'cancel',
          'draft',
        ],
        {
          description:
            'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
          default: undefined,
        },
      ),
    ),
  },
  { example: 'sent', description: 'Status of the campaign' },
)

export const GetSmsCampaignOverviewSchema = t.Object({
  content: t.String({
    example: 'Visit our Store and get some discount !',
    description: 'Content of the SMS Campaign',
  }),
  createdAt: t.String({
    example: '2017-06-01T12:30:00Z',
    description: 'Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2,
    description: 'ID of the SMS Campaign',
  }),
  modifiedAt: t.String({
    example: '2017-05-01T12:30:00Z',
    description:
      'UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  name: t.String({ example: 'PROMO CODE', description: 'Name of the SMS Campaign' }),
  organisationPrefix: t.Optional(
    t.String({
      example: 'MyCompany',
      description:
        'A recognizable prefix added as the Brand Name before the message content. Empty string if not set.',
    }),
  ),
  scheduledAt: t.Optional(
    t.String({
      example: '2017-06-01T12:30:00Z',
      description:
        'UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled.',
    }),
  ),
  sender: t.String({ example: 'MyCompany', description: 'Sender of the SMS Campaign' }),
  sentDate: t.Optional(
    t.String({
      example: '2017-06-01T12:30:00Z',
      description:
        "UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'.",
    }),
  ),
  status: t.UnionEnum(['draft', 'sent', 'archive', 'queued', 'suspended', 'inProcess'], {
    example: 'draft',
    description: 'Status of the SMS Campaign',
    default: undefined,
  }),
  unsubscribeInstruction: t.Optional(
    t.String({
      example: 'send Stop if you want to unsubscribe.',
      description:
        'Instructions to unsubscribe from future communications. Empty string if not set.',
    }),
  ),
})

export const GetSmsCampaignStatsSchema = t.Object({
  answered: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2,
    description: 'Number of replies to the SMS',
  }),
  delivered: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 2987,
    description: 'Number of delivered SMS',
  }),
  hardBounces: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Number of hardbounced SMS',
  }),
  processing: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Number of processing SMS',
  }),
  sent: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3000,
    description: 'Number of sent SMS',
  }),
  softBounces: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3,
    description: 'Number of softbounced SMS',
  }),
  unsubscriptions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3,
    description: 'Number of unsubscription SMS',
  }),
})

export const WhatsappCampStatsSchema = t.Object({
  delivered: t.Integer({ maximum: 9007199254740991, example: 3 }),
  notSent: t.Integer({ maximum: 9007199254740991, example: 4 }),
  read: t.Integer({ maximum: 9007199254740991, example: 2 }),
  sent: t.Integer({ maximum: 9007199254740991, example: 3 }),
  unsubscribe: t.Integer({ maximum: 9007199254740991, example: 0 }),
})

export const VariablesItemsSchema = t.Object({
  datatype: t.Optional(t.String({ example: 'text' })),
  default: t.Optional(t.String({ example: 'INVALID_HEADER' })),
  name: t.Optional(t.String({ example: 'FIRSTNAME' })),
})

export const CompanySchema = t.Object(
  {
    attributes: t.Optional(
      t.Object(
        {},
        {
          example: {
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
          description: 'Company attributes with values',
        },
      ),
    ),
    id: t.Optional(
      t.String({ example: '629475917295261d9b1f4403', description: 'Unique company id' }),
    ),
    linkedContactsIds: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [1, 2, 3],
        description: 'Contact ids for contacts linked to this company',
      }),
    ),
    linkedDealsIds: t.Optional(
      t.Array(t.String(), {
        example: [
          '61a5ce58c5d4795761045990',
          '61a5ce58c5d4795761045991',
          '61a5ce58c5d4795761045992',
        ],
        description: 'Deal ids for deals linked to this company',
      }),
    ),
  },
  { description: 'Company Details' },
)

export const DealSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '629475917295261d9b1f4403', description: 'Unique deal id' }),
    ),
    attributes: t.Optional(
      t.Object(
        {},
        {
          example: {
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
          description: 'Deal attributes with values',
        },
      ),
    ),
    linkedContactsIds: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [1, 2, 3],
        description: 'Contact ids for contacts linked to this deal',
      }),
    ),
    linkedCompaniesIds: t.Optional(
      t.Array(t.String(), {
        example: [
          '61a5ce58c5d4795761045990',
          '61a5ce58c5d4795761045991',
          '61a5ce58c5d4795761045992',
        ],
        description: 'Companies ids for companies linked to this deal',
      }),
    ),
  },
  { description: 'Deal Details' },
)

export const FileDataSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '61a5ce58c5d4795761045991', description: 'Unique file id' }),
    ),
    name: t.Optional(t.String({ example: 'example.png', description: 'Name of uploaded file' })),
    authorId: t.Optional(
      t.String({
        example: '61a5ce58c5d4795761045991',
        description: 'Account id of user which created the file',
      }),
    ),
    contactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Contact id of contact on which file is uploaded',
      }),
    ),
    dealId: t.Optional(
      t.String({ example: '61a5ce58c5d4795761045991', description: 'Deal id linked to a file' }),
    ),
    companyId: t.Optional(
      t.String({ example: '61a5ce58c5d4795761045991', description: 'Company id linked to a file' }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description: 'Size of file in bytes',
      }),
    ),
    createdAt: t.Optional(
      t.Date({ example: '2017-05-01T17:05:03.000Z', description: 'File created date/time' }),
    ),
  },
  { description: 'File data that is uploaded' },
)

export const NoteSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '61a5cd07ca1347c82306ad09', description: 'Unique note Id' }),
    ),
    text: t.String({
      minLength: 1,
      maxLength: 10000,
      example:
        '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
      description:
        'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
    }),
    contactIds: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [247, 1, 2],
        description: 'Contact ids linked to a note',
      }),
    ),
    companyIds: t.Optional(
      t.Array(t.String(), {
        example: ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991'],
        description: 'Company ids linked to a note',
      }),
    ),
    dealIds: t.Optional(
      t.Array(t.String(), {
        example: ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991'],
        description: 'Deal ids linked to a note',
      }),
    ),
    authorId: t.Optional(
      t.Object(
        {},
        {
          example: {
            email: 'johndoe@example.com',
            id: '61a5ce58y5d4795761045991',
            locale: 'en_GB',
            name: { fullName: 'John Doe' },
            timezone: 'Asia/Kolkata',
          },
          description: 'Account details of user which created the note',
        },
      ),
    ),
    createdAt: t.Optional(
      t.Date({ example: '2017-05-01T17:05:03.000Z', description: 'Note created date/time' }),
    ),
    updatedAt: t.Optional(
      t.Date({ example: '2017-05-01T17:05:03.000Z', description: 'Note updated date/time' }),
    ),
  },
  { description: 'Note Details' },
)

export const NoteDataSchema = t.Object(
  {
    companyIds: t.Optional(
      t.Array(t.String(), {
        example: ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991'],
        description: 'Company Ids linked to a note',
      }),
    ),
    contactIds: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [247, 1, 2],
        description: 'Contact Ids linked to a note',
      }),
    ),
    dealIds: t.Optional(
      t.Array(t.String(), {
        example: ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991'],
        description: 'Deal Ids linked to a note',
      }),
    ),
    text: t.String({
      minLength: 1,
      maxLength: 10000,
      example:
        '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
      description:
        'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
    }),
  },
  { description: 'Note data to be saved' },
)

export const PipelineSchema = t.Object(
  {
    pipeline: t.Optional(
      t.String({ example: '5ea675e3da0dd085acaea610', description: 'Pipeline id' }),
    ),
    pipeline_name: t.Optional(
      t.String({ example: 'Sales Pipeline', description: 'Pipeline Name' }),
    ),
    stages: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '9e577ff7-8e42-4ab3-be26-2b5e01b42518',
                description: 'Stage id',
              }),
            ),
            name: t.Optional(t.String({ example: 'New', description: 'Stage name' })),
          },
          { description: 'Stage details' },
        ),
        { description: 'List of pipeline stages' },
      ),
    ),
  },
  { description: 'Pipeline details with stages' },
)

export const PipelinesSchema = t.Array(PipelineSchema, { description: 'List of pipeline' })

export const TaskSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '61a5cd07ca1347c82306ad06', description: 'Unique task id' }),
    ),
    taskTypeId: t.String({
      example: '61a5cd07ca1347c82306ad09',
      description: 'Id for type of task e.g Call / Email / Meeting etc.',
    }),
    name: t.String({ example: 'Task: Connect with client', description: 'Name of task' }),
    companiesIds: t.Optional(
      t.Array(t.String(), {
        example: [
          '61a5ce58c5d4795761045990',
          '61a5ce58c5d4795761045991',
          '61a5ce58c5d4795761045992',
        ],
        description: 'Companies ids for companies a task is linked to',
      }),
    ),
    dealsIds: t.Optional(
      t.Array(t.String(), {
        example: [
          '61a5ce58c5d4795761045990',
          '61a5ce58c5d4795761045991',
          '61a5ce58c5d4795761045992',
        ],
        description: 'Deal ids for deals a task is linked to',
      }),
    ),
    contactsIds: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [1, 2, 3],
        description: 'Contact ids for contacts linked to this task',
      }),
    ),
    assignToId: t.Optional(
      t.String({
        example: '5faab4b7f195bb3c4c31e62a',
        description: 'Account id of the user assigned to this task',
      }),
    ),
    date: t.Date({ example: '2021-11-01T17:44:54.668Z', description: 'Task due date and time' }),
    notes: t.Optional(
      t.String({
        example: 'In communication with client for resolution of queries.',
        description: 'Notes added to a task',
      }),
    ),
    done: t.Optional(
      t.Boolean({ example: false, description: 'Whether the task is marked as done' }),
    ),
    createdAt: t.Optional(
      t.Date({ example: '2021-11-01T17:44:54.668Z', description: 'Task creation date/time' }),
    ),
    updatedAt: t.Optional(
      t.Date({ example: '2021-11-01T17:44:54.668Z', description: 'Task last update date/time' }),
    ),
  },
  { description: 'Task Details' },
)

export const TaskReminderSchema = t.Object(
  {
    types: t.Array(t.UnionEnum(['email', 'push'], { default: undefined }), {
      example: ['email'],
      description: 'Type of task reminder e.g email, push',
    }),
    unit: t.UnionEnum(['minutes', 'hours', 'weeks', 'days'], {
      description: 'Unit of time before reminder is to be sent',
      default: undefined,
    }),
    value: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Value of time unit before reminder is to be sent',
    }),
  },
  { description: 'Task reminder date/time for a task' },
)

export const GetSmtpTemplateOverviewSchema = t.Object({
  createdAt: t.String({
    example: '2017-05-01T12:30:00Z',
    description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  doiTemplate: t.Optional(
    t.Boolean({
      example: false,
      description:
        'It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call.',
    }),
  ),
  htmlContent: t.String({
    example: 'Your order n°xxxxx has been confirmed. Thanks for your purchase.',
    description: 'HTML content of the template',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 4,
    description: 'ID of the template',
  }),
  isActive: t.Boolean({
    example: true,
    description: 'Status of template (true=active, false=inactive)',
  }),
  modifiedAt: t.String({
    example: '2017-05-12T12:30:00Z',
    description: 'Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
  }),
  name: t.String({ example: 'Order Confirmation - EN', description: 'Name of the template' }),
  replyTo: t.String({
    format: 'email',
    example: 'replyto@domain.com',
    description: 'Email defined as the "Reply to" for the template',
  }),
  sender: t.Object({
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'contact@myshop.fr',
        description: 'From email for the template',
      }),
    ),
    id: t.Optional(t.String({ example: 43, description: 'Sender id of the template' })),
    name: t.Optional(
      t.String({ example: 'Mary from MyShop', description: 'Sender name for the template' }),
    ),
  }),
  subject: t.String({ example: 'Thanks for your order !', description: 'Subject of the template' }),
  tag: t.String({ example: 'sports', description: 'Tag of the template' }),
  testSent: t.Boolean({
    example: true,
    description:
      'Status of test sending for the template (true=test email has been sent, false=test email has not been sent)',
  }),
  toField: t.String({
    example: '{FIRSTNAME} {LASTNAME}',
    description: 'Customisation of the "to" field for the template',
  }),
  customTemplateId: t.Optional(
    t.String({
      example: 'my-custom-template-001',
      description:
        'Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID.',
    }),
  ),
})

export const SendTransacSmsSchema = t.Intersect([
  t.Object({
    organisationPrefix: t.Optional(
      t.String({
        example: 'MyCompany',
        description:
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
      }),
    ),
    recipient: t.String({
      example: '33689965433',
      description:
        "Mobile number to send SMS with the country code. Must contain between 6 and 15 digits, optionally prefixed with '+'.\n",
    }),
    sender: t.String({
      maxLength: 15,
      example: 'MyShop',
      description:
        'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters.** Alphanumeric sender names (up to 11 characters) must contain only letters and digits. Numeric sender names (12-15 characters) must contain only digits.\n',
    }),
    tag: t.Optional(
      t.Union([t.String(), t.Array(t.String(), { maxItems: 10 })], {
        example: 'accountValidation',
        description:
          'Tag of the message. Can be a single string or an array of strings (maximum 10 tags). Each tag must be a non-empty string.\n',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['transactional', 'marketing'], {
        example: 'marketing',
        description:
          'Type of the SMS. Marketing SMS messages are those sent typically with marketing content. Transactional SMS messages are sent to individuals and are triggered in response to some action, such as a sign-up, purchase, etc.',
        default: 'transactional',
      }),
    ),
    unicodeEnabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        default: false,
      }),
    ),
    webUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'http://requestb.in/173lyyx1',
        description: 'Webhook to call for each event triggered by the message (delivered etc.)',
      }),
    ),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { FNAME: 'Joe', LNAME: 'Doe' },
        description:
          'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}. These are the placeholder variables in the template that will be replaced with the corresponding values passed in the params object. Applicable only if `templateId` is used.',
      }),
    ),
  }),
  t.Union([
    t.Object(
      {
        templateId: t.Integer({
          maximum: 9007199254740991,
          example: 123,
          description:
            "Template ID to send SMS with the template. When provided, overrides the content parameter. Mandatory if 'content' is not passed.",
        }),
        content: t.Optional(t.Not(t.Unknown())),
      },
      { description: 'Send SMS using a template ID.' },
    ),
    t.Object(
      {
        content: t.String({
          example: 'Enter this code:CCJJG8 to validate your account',
          description:
            "Content of the message. If more than **160 characters** long, will be sent as multiple text messages. Mandatory if 'templateId' is not passed, ignored if 'templateId' is passed.\n",
        }),
        templateId: t.Optional(t.Not(t.Unknown())),
      },
      { description: 'Send SMS using direct content.' },
    ),
  ]),
])
